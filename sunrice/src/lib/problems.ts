import type { FormDTO, Step } from '@chatflow/builder/api';
import { endingTitle } from '@chatflow/builder/labels';
import { english, indonesian } from '@chatflow/runtime/phrase-catalog';
import { ApiError, errorMessage } from '@/lib/api';
import { settingsFor } from '@/lib/fieldTypes';
import { formSettingDescriptors } from '@/lib/formSettings';
import { __, sprintf } from '@/lib/i18n';

/**
 * A refused save, field by field. The server names a wrong value by its place in the form
 * (a JSON pointer, "/steps/2/validation/min") and by rule; here that becomes the field's path as
 * the builder's controls know it (list items by id, so it survives reordering), the tab it is on
 * and what to do about it, in the panel's language.
 */
export type Tab = 'build' | 'endings' | 'logic' | 'design' | 'settings' | 'emails';

export interface Issue {
  path: string;
  code: string;
  message: string;
  /** For what the JSON schema refuses: its keyword, the number it allows, and the properties left out. */
  rule?: string;
  limit?: number;
  missing?: string[];
}

export interface Problem {
  /** The field: "settings.appearance.radius", "schema.steps.{id}.key", "title". */
  path: string;
  /** What has to change for the problem to be gone: the field, or what it is compared with. */
  watch: string;
  text: string;
  /** Null for the form's name, above the tabs, and for what the panel has no field for. */
  tab: Tab | null;
  /** The card inside the tab (Settings, a question), or ''. */
  part: string;
  stepId: string;
  /** Where it is, for the list of problems: "Design · Corner radius (px)". */
  where: string;
}

// Labels follow the panel. The placeholder still shows what the visitor will see.
export function phraseLabels() {
  return /^id(?:[-_]|$)/i.test(document.documentElement.lang) ? indonesian : english;
}

export function tabLabel(tab: Tab): string {
  return { build: __('Questions'), endings: __('Endings'), logic: __('Logic'), design: __('Design'), settings: __('Settings'), emails: __('Emails') }[tab];
}

const TABS: (Tab | null)[] = [null, 'build', 'endings', 'logic', 'design', 'settings', 'emails'];
const SCHEMA = ['bot', 'steps', 'groups', 'endings', 'outcomes', 'variables', 'flowPositions', 'experiments', 'schemaVersion'];

/** The value at a field's path; items of a list are found by id, or by position when they have none. */
export function valueAt(form: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((value, key) => {
    if (Array.isArray(value)) return value.find((item) => (item as { id?: string } | null)?.id === key) ?? value[Number(key)];
    return value && typeof value === 'object' ? (value as Record<string, unknown>)[key] : undefined;
  }, form);
}

/** The server's pointer as a field's path. */
function fieldPath(form: FormDTO, pointer: string): string {
  const keys = pointer.split('/').filter(Boolean);
  if (keys[0] === 'title' || !keys.length) return keys.join('.');
  const root = SCHEMA.includes(keys[0]!) ? 'schema' : 'settings';
  let value: unknown = form[root];
  return [root, ...keys.map((key) => {
    const item = (value as Record<string, unknown> | undefined)?.[key];
    const id = Array.isArray(value) ? (item as { id?: string } | undefined)?.id : undefined;
    value = item;
    return id ?? key;
  })].join('.');
}

/** Problems with two values, or with one that isn't there, are shown at the one to change. */
function shownAt(form: FormDTO, issue: Issue, path: string): string {
  if (issue.missing?.length) return [path, issue.missing[0]].filter(Boolean).join('.');
  if (issue.code === 'incomplete_button') return `${path}.${valueAt(form, `${path}.label`) ? 'url' : 'label'}`;
  if (issue.code !== 'invalid_range') return path;
  const limits = (valueAt(form, path) ?? {}) as Record<string, number | undefined>;
  if ((limits.minLength ?? 0) > (limits.maxLength ?? Infinity)) return `${path}.maxLength`;
  if ((limits.minSelections ?? 0) > (limits.maxSelections ?? Infinity)) return `${path}.maxSelections`;
  const step = valueAt(form, path.replace(/\.validation$/, '')) as Step | undefined;
  const [min, max] = [limits.min ?? 0, limits.max ?? 100];
  return step?.type === 'slider' && min < max && Math.abs(min) <= 10000 && Math.abs(max) <= 10000 ? `${path}.step` : `${path}.max`;
}

function describe(form: FormDTO, issue: Issue, path: string, watch: string): string {
  const step = path.startsWith('schema.steps.') ? (valueAt(form, path.split('.').slice(0, 3).join('.')) as Step | undefined) : undefined;
  switch (issue.code) {
    case 'missing_title': return __('Give the form a name.');
    case 'duplicate': return __('This is already used in this form. Choose another.');
    case 'immutable': return __('This was used in this form before, and old submissions still refer to it. Choose another.');
    case 'missing_options': return __('Add at least one option.');
    case 'invalid_range': return step?.type === 'slider'
      ? __('A slider goes up from its minimum to its maximum, between -10000 and 10000, in steps that fit between them.')
      : __('This must not be lower than the minimum.');
    case 'missing_url': return __('Enter the address visitors go to.');
    case 'restricted_cookie': return __('This cookie can’t be read. Use one of the names listed under “Where the value comes from”.');
    case 'missing_value': return __('Enter a value to compare with.');
    case 'unknown_field': return __('Choose a question or variable that exists.');
    case 'unknown_target': return __('Choose where to go.');
    case 'unknown_variable': return __('Choose a variable. You add them in the Logic tab.');
    case 'unknown_ending': return __('Choose an ending.');
    case 'too_large': return __('The form is too large to save. Shorten its texts or remove questions.');
    // Already in the panel's language.
    case 'upload_limit': case 'invalid_purpose': case 'invalid_page': case 'too_many_pages': case 'no_pages': case 'invalid_button_link': case 'incomplete_button': return issue.message;
    case 'invalid_power': if (path.endsWith('.settings.expression')) return __('Use numbers, + - * / and brackets, with answer.key for an earlier question that gives a number, and variable.key for a number variable.');
  }
  const limit = String(issue.limit);
  switch (issue.rule) {
    case 'maximum': return sprintf(__('Enter %s or less.'), limit);
    case 'minimum': return sprintf(__('Enter %s or more.'), limit);
    case 'exclusiveMinimum': return sprintf(__('Enter more than %s.'), limit);
    case 'maxLength': return sprintf(__('Use %s characters or fewer.'), limit);
    case 'maxItems': return sprintf(__('Use %s at most.'), limit);
    case 'minItems': return __('Choose at least one.');
    case 'required': case 'minLength': return __('Fill this in.');
    case 'type': if (typeof valueAt(form, watch) === 'number') return __('Enter a whole number.'); break;
    case 'pattern':
      if (!valueAt(form, watch)) return __('Fill this in.');
      if (/\.(key|field|queryKeys\.\d+)$/.test(path)) return __('Start with a lowercase letter; use only lowercase letters, numbers and underscores (64 max).');
  }
  return __('This can’t be saved as it is. Check it and change it.');
}

/** The tab, the card inside it, and the names of the thing and of the field. */
function place(form: FormDTO, path: string): Pick<Problem, 'tab' | 'part' | 'stepId'> & { names: string[] } {
  const [root, area, id, ...rest] = path.split('.');
  const at = (tab: Tab | null, part: string, ...names: (string | undefined)[]) => ({ tab, part, stepId: '', names: names.filter((name): name is string => Boolean(name)) });
  if (path === 'title') return at(null, '', __('Form name'));
  if (root === 'schema' && area === 'steps') {
    const step = valueAt(form, `schema.steps.${id}`) as Step | undefined;
    if (!step) return at('build', '');
    const field = rest.join('.');
    const settings = (['content', 'validation', 'advanced'] as const).flatMap((section) => settingsFor(step.type, section));
    const setting = settings.find((item) => item.path === field || field.startsWith(`${item.path}.`));
    const own: Record<string, string> = { label: __('Label'), key: __('Field key'), messages: __('Bot message'), options: __('Options') };
    const part = ['logic', 'showIf'].includes(rest[0]!) ? 'logic' : ['label', 'key'].includes(rest[0]!) ? 'advanced' : setting?.section ?? 'content';
    return { ...at('build', part, step.label || step.key, setting?.label ?? (part === 'logic' ? __('Rules') : own[rest[0]!])), stepId: step.id };
  }
  if (root === 'schema' && area === 'endings') {
    const index = form.schema.endings.findIndex((ending) => ending.id === id);
    return at('endings', '', index < 0 ? '' : endingTitle(form.schema.endings[index]!, index));
  }
  if (area === 'completion') return at('endings', '', __('Finishing'));
  if (area === 'variables') return at('logic', '', __('Variables'), form.schema.variables?.[Number(id)]?.key);
  if (area === 'outcomes') return at('logic', '', sprintf(__('Outcome %d'), Number(id) + 1));
  if (area === 'purpose') return at('settings', 'general', __('Opening question'));
  if (area === 'phrases') return at('settings', 'wording', phraseLabels()[[id, ...rest].join('.')]);
  if (area === 'notifications') {
    const kind = id === 'admin' ? 'admin' : 'autoresponders';
    const emails = form.settings.notifications?.[kind] ?? [];
    const index = emails.findIndex((email) => email.id === rest[0]);
    return at('emails', '', kind === 'admin' ? __('Admin notifications') : __('Autoresponders'), index < 0 ? '' : emails[index]!.subject || sprintf(__('Email %d'), index + 1));
  }
  const setting = formSettingDescriptors().find((item) => item.path === path || path.startsWith(`${item.path}.`));
  if (setting) return at(setting.group === 'design' ? 'design' : 'settings', setting.group === 'design' ? '' : setting.group, setting.label);
  return at(null, '', path);
}

/** What a refused save says is wrong, in the order of the tabs. */
export function problemsIn(form: FormDTO, issues: Issue[]): Problem[] {
  return issues.map((issue): Problem => {
    const watch = fieldPath(form, issue.path);
    const path = shownAt(form, issue, watch);
    const { names, ...rest } = place(form, path);
    return { path, watch, text: describe(form, issue, path, watch), ...rest, where: [rest.tab ? tabLabel(rest.tab) : '', ...names].filter(Boolean).join(' · ') };
  }).sort((a, b) => TABS.indexOf(a.tab) - TABS.indexOf(b.tab));
}

/** The problems whose value is still what the server refused. */
export function stillWrong(problems: Problem[], refused: FormDTO, form: FormDTO): Problem[] {
  return problems.filter(({ watch }) => JSON.stringify(valueAt(form, watch)) === JSON.stringify(valueAt(refused, watch)));
}

/** A failed save or publish in one sentence; what is wrong with which field is shown at the field. */
export function failureText(error: unknown): string {
  return error instanceof ApiError && Array.isArray(error.data.errors) ? __('Check the marked fields.') : errorMessage(error);
}
