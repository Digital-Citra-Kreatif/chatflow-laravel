import { __, sprintf } from '@wordpress/i18n';

export const showOnChoices = () => [
  { value: 'all', label: __('All pages', 'chatflow-forms') },
  { value: 'only', label: __('Only these pages', 'chatflow-forms') },
  { value: 'except', label: __('All pages except these', 'chatflow-forms') },
];
export const pagesHelp = () => __('/ is the homepage, /pricing is one page, /blog/* is /blog and everything under it. Each language has its own address: add both /pricing and /en/pricing.', 'chatflow-forms');

export const elsewhereChoices = () => [
  { value: 'nothing', label: __('Nothing', 'chatflow-forms') },
  { value: 'button', label: __('Custom button', 'chatflow-forms') },
];
export const elsewhereIcons = () => [
  { value: 'whatsapp', label: __('WhatsApp', 'chatflow-forms') },
  { value: 'phone', label: __('Phone', 'chatflow-forms') },
  { value: 'email', label: __('Email', 'chatflow-forms') },
  { value: 'chat', label: __('Chat bubble', 'chatflow-forms') },
  { value: 'none', label: __('No icon, show the label', 'chatflow-forms') },
];
/** The longest button label the settings schema takes. */
export const MAX_LABEL = 80;
export const labelHelp = () => __('With an icon, visitors see the label when they point at the button, and screen readers read it out.', 'chatflow-forms');
export const linkHelp = () => __('For example https://wa.me/6281234567890, tel:+6281234567890, mailto:hello@example.com, or a page on this site such as /contact.', 'chatflow-forms');

/** Why the button on other pages can't link to an address; '' when it can (or when it is still empty). */
export function linkProblem(url: string): string {
  const safe = /^(?:\/(?!\/)[^\\\s\x00-\x1f]*|https:\/\/[^/?#\s@\\]+(?:[/?#][^\s\\\x00-\x1f]*)?|mailto:[^\s\\\x00-\x1f]+|tel:[+0-9().\s-]{3,40})$/i;
  return !url || safe.test(url) ? '' : __('This link can’t be used. Start it with https://, tel: or mailto:, or with / for a page on this site.', 'chatflow-forms');
}

/** The server's limits (src/Forms/ShowOn.php, which reads addresses the same way). */
const MAX_PAGES = 100, MAX_LENGTH = 500;

/** The path of a typed or pasted page address, "/blog/*" for a whole section; null when it isn't one. */
export function pagePath(address: string): string | null {
  const typed = address.trim();
  const local = typed.replace(/^https?:\/\/[^/?#]+/i, '');
  const path = local.replace(/[?#].*$/s, '') || (local === typed ? '' : '/');
  if (path.length > MAX_LENGTH || !/^\/(?!\/)[^*\\\x00-\x1f]*$/.test(path.replace(/\/\*\/*$/, '/'))) return null;
  return path.replace(/\/+$/, '') || '/';
}

/** The "Show on" list as typed, one address per line: the pages, or what is wrong with it. */
export function readPages(text: string): { pages: string[]; problem: string } {
  const pages = new Set<string>();
  for (const line of text.split('\n').filter((item) => item.trim())) {
    const path = pagePath(line);
    if (!path) return { pages: [], problem: sprintf(__('“%s” is not a page address. Write it like /pricing or /blog/*, or paste the full link.', 'chatflow-forms'), line.trim()) };
    pages.add(path);
  }
  if (pages.size > MAX_PAGES) return { pages: [], problem: sprintf(__('The list can hold up to %d pages.', 'chatflow-forms'), MAX_PAGES) };
  return { pages: [...pages], problem: '' };
}
