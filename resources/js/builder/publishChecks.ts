import { __, sprintf } from '@wordpress/i18n';
import type { FormDTO } from './api';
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

/** Problems that would let a form go live and quietly not do what its author meant. */
export function publishChecks(form: FormDTO, siteUrl = ''): PublishCheck[] {
  const checks: PublishCheck[] = [];
  const hosts = form.settings.completion?.allowedRedirectHosts ?? [];
  form.schema.endings.forEach((ending, index) => {
    const redirect = ending.type === 'redirect' ? addressProblem(ending.url ?? '', siteUrl, hosts) : '';
    if (redirect) checks.push({ text: sprintf(__('%1$s: visitors will not be redirected. %2$s', 'chatflow-forms'), endingTitle(ending, index), redirect) });
    for (const button of ending.buttons ?? []) {
      const link = button.action === 'link' ? addressProblem(button.url ?? '', siteUrl, hosts) : '';
      if (link) checks.push({ text: sprintf(__('%1$s: the button “%2$s” will not show. %3$s', 'chatflow-forms'), endingTitle(ending, index), button.label, link) });
    }
  });
  return checks;
}
