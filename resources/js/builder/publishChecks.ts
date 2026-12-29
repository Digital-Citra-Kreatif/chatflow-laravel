import { __, sprintf } from '@wordpress/i18n';
import { diagnoseSchema } from '../shared/logic/diagnostics';
import { isDisplay } from '../shared/logic/fields';
import type { Condition, FormDTO, FormSchema } from './api';
import { endingTitle } from './labels';

/** Something an admin should know before publishing; it never stops them. */
export interface PublishCheck { text: string }

/** Why visitors can't be sent to an address typed in an ending or a link button; '' when they can. */
export function addressProblem(url: string, siteUrl = '', allowedHosts: readonly string[] = []): string {
  if (/[\x00-\x1f\x7f\\]|%(?:0[ad]|5c)/i.test(url)) return __('The address has a line break or a backslash in it.', 'chatflow-forms');
  if (!url || /^\/(?!\/)/.test(url)) return '';
  const host = /^https?:\/\/([^/?#]*)/i.exec(url)?.[1];
  if (host === '') return __('This is not a complete web address.', 'chatflow-forms');
  if (host === undefined) return __('Start the address with https://', 'chatflow-forms');
  if (host.includes('@')) return __('The address must not contain a user name or password.', 'chatflow-forms');
  // Taken from an answer, the site is only known, and checked, when the visitor submits.
  if (/[{}]/.test(host)) return allowedHosts.length ? '' : __('Type the website’s address in full: an answer can only fill in what comes after it.', 'chatflow-forms');
  let target: URL;
  try { target = new URL(url.replace(/\{\{[^{}]*\}\}/g, 'x')); } catch { return __('This is not a complete web address.', 'chatflow-forms'); }
  if (target.protocol === 'http:' && !siteUrl.startsWith(`${target.origin}/`)) return __('Use an https:// address: visitors are not sent to an insecure one.', 'chatflow-forms');
  return '';
}

/** Tags an email can use beside the answers; admin_link only works in an email to the team. */
const EMAIL_TAGS = ['all_answers', 'meta_table', 'form_title', 'submission_id', 'site_name', 'date'];

/** Merge tags in these texts that name no question, so they come out empty. */
function unknownTags(texts: readonly (string | undefined)[], schema: FormSchema, extra: readonly string[] = []): string[] {
  const known = new Set([...schema.steps.filter((step) => !isDisplay(step.type)).map((step) => step.key), ...extra]);
  const tags = texts.flatMap((text) => [...(text ?? '').matchAll(/\{\{\s*([^{}]*?)\s*\}\}/g)].map((match) => match[1]!));
  return [...new Set(tags.filter((tag) => {
    const name = tag.split('|')[0]!.trim();
    return !/^meta:[a-z][a-z0-9_]*$/.test(name) && !known.has(name.replace(/^answer:/, ''));
  }))].map((tag) => `{{${tag}}}`);
}

/** A comparison whose value was never filled in, or can't be equal to a Yes/No answer. */
function incomplete(condition: Condition | undefined, schema: FormSchema): boolean {
  if (!condition) return false;
  if ('all' in condition) return condition.all.some((item) => incomplete(item, schema));
  if ('any' in condition) return condition.any.some((item) => incomplete(item, schema));
  if (condition.op === 'is_empty' || condition.op === 'is_not_empty') return false;
  const { value } = condition;
  const step = (condition.source ?? 'answer') === 'answer' ? schema.steps.find((item) => item.key === condition.field) : undefined;
  if ((step?.type === 'yes_no' || step?.type === 'consent') && (condition.op === 'eq' || condition.op === 'neq')) return typeof value !== 'boolean';
  if (condition.op === 'between') return !Array.isArray(value) || value.length < 2 || value.includes('');
  return value === undefined || value === null || value === '' || (Array.isArray(value) && !value.length);
}

/** Questions no visitor can get, and conditions that can't work as written. */
function questionChecks(schema: FormSchema): string[] {
  const issues = diagnoseSchema(schema);
  const showsOthers = (step: FormSchema['steps'][number], id: string) => step.id !== id &&
    [...(step.logic ?? []), ...(step.options ?? []).flatMap((option) => option.logic ?? [])].some((rule) => rule.then.action === 'show' && rule.then.to === id);
  return schema.steps.flatMap((step, index) => {
    const name = step.label || step.key, found: string[] = [];
    const has = (code: string, path: string) => issues.some((issue) => issue.code === code && issue.path?.startsWith(path));
    if (issues.some((issue) => issue.code === 'unreachable_step' && issue.path === `/steps/${index}`) || (step.hiddenByDefault && !schema.steps.some((other) => showsOthers(other, step.id))))
      found.push(sprintf(__('“%s” is never asked: no path leads to it.', 'chatflow-forms'), name));
    if (has('later_reference', `/steps/${index}/showIf`) || has('missing_reference', `/steps/${index}/showIf`))
      found.push(sprintf(__('“%s” is shown only if an answer matches, but that answer is not given before it.', 'chatflow-forms'), name));
    if ([step.showIf, ...(step.logic ?? []).map((rule) => rule.if), ...(step.options ?? []).flatMap((option) => (option.logic ?? []).map((rule) => rule.if))].some((condition) => incomplete(condition, schema)))
      found.push(sprintf(__('“%s” has a condition without a value to compare with.', 'chatflow-forms'), name));
    const tags = unknownTags([...step.messages, step.helpText], schema);
    if (tags.length) found.push(emptyTags(name, tags));
    return found;
  });
}

const emptyTags = (where: string, tags: string[]) => sprintf(__('“%1$s” uses %2$s, but no question has that key: it stays empty.', 'chatflow-forms'), where, tags.join(', '));

/** Emails that would be sent with gaps or not at all. */
function emailChecks({ schema, settings }: FormDTO): string[] {
  const { admin = [], autoresponders = [] } = settings.notifications ?? {};
  const found: string[] = [...admin, ...autoresponders].filter((email) => email.enabled).flatMap((email) => {
    const team = (admin as readonly unknown[]).includes(email);
    const tags = unknownTags([email.subject, email.body], schema, team ? [...EMAIL_TAGS, 'admin_link'] : EMAIL_TAGS);
    return [
      ...(tags.length ? [emptyTags(email.subject, tags)] : []),
      ...(incomplete(email.conditions, schema) ? [sprintf(__('“%s” has a condition without a value to compare with.', 'chatflow-forms'), email.subject)] : []),
    ];
  });
  if (!admin.some((email) => email.enabled && email.to?.length))
    found.push(__('No email goes to your team: new submissions only show in the inbox.', 'chatflow-forms'));
  return found;
}

/** Problems that would let a form go live and quietly not do what its author meant. */
export function publishChecks(form: FormDTO, siteUrl = '', turnstileReady = true, siteCaptcha = 'none'): PublishCheck[] {
  const checks: PublishCheck[] = questionChecks(form.schema).map((text) => ({ text }));
  if ((form.settings.spam?.captcha ?? siteCaptcha) === 'turnstile' && !turnstileReady)
    checks.push({ text: __('Cloudflare Turnstile is on for this form but does nothing yet: add the site’s keys in Settings → ChatFlow.', 'chatflow-forms') });
  const { showOn, pages, elsewhere } = form.settings.display?.launcher ?? {};
  if (showOn === 'only' && !pages?.length)
    checks.push({ text: __('Show on is set to “Only these pages”, but the list is empty. Add a page address first, or choose “All pages”.', 'chatflow-forms') });
  if ((showOn ?? 'all') !== 'all' && elsewhere?.show === 'button' && !(elsewhere.label?.trim() && elsewhere.url))
    checks.push({ text: __('The button for other pages needs a label and a link before you can publish.', 'chatflow-forms') });
  const hosts = form.settings.completion?.allowedRedirectHosts ?? [];
  form.schema.endings.forEach((ending, index) => {
    const redirect = ending.type === 'redirect' ? addressProblem(ending.url ?? '', siteUrl, hosts) : '';
    if (redirect) checks.push({ text: sprintf(__('%1$s: visitors will not be redirected. %2$s', 'chatflow-forms'), endingTitle(ending, index), redirect) });
    for (const button of ending.buttons ?? []) {
      const link = button.action === 'link' ? addressProblem(button.url ?? '', siteUrl, hosts) : '';
      if (link) checks.push({ text: sprintf(__('%1$s: the button “%2$s” will not show. %3$s', 'chatflow-forms'), endingTitle(ending, index), button.label, link) });
    }
    const tags = unknownTags([...(ending.messages ?? []), ending.url, ...(ending.buttons ?? []).flatMap((button) => [button.label, button.url])], form.schema);
    if (tags.length) checks.push({ text: emptyTags(endingTitle(ending, index), tags) });
  });
  return [...checks, ...emailChecks(form).map((text) => ({ text }))];
}
