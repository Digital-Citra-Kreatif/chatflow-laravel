import { router, usePage } from '@inertiajs/react';
import { adminUrl } from '@imajiner/admin-sdk';

/** Panel addresses of ChatFlow's pages. */
export const urls = {
  forms: (query: Record<string, string | number | undefined> = {}) => withQuery(adminUrl('chatflow/forms'), query),
  createForm: () => adminUrl('chatflow/forms/create'),
  form: (id: number) => adminUrl(`chatflow/forms/${id}`),
  formAction: (id: number, action: 'duplicate' | 'trash' | 'restore') => adminUrl(`chatflow/forms/${id}/${action}`),
  submissions: (query: Record<string, string | number | undefined> = {}) => withQuery(adminUrl('chatflow/submissions'), query),
  submission: (id: number) => adminUrl(`chatflow/submissions/${id}`),
};

export function withQuery(base: string, query: Record<string, string | number | undefined>): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== '') params.set(key, String(value));
  }
  const search = params.toString();
  return search ? `${base}?${search}` : base;
}

/** Replace just this view, keeping the draft, scroll position and inbox return address. */
export function usePageTab(first: string, others: string[]) {
  const url = new URL(usePage().url, window.location.origin);
  const value = url.searchParams.get('tab') ?? '';
  const onValueChange = (tab: string) => {
    if (tab === first) url.searchParams.delete('tab');
    else url.searchParams.set('tab', tab);
    router.replace({ url: url.pathname + url.search + url.hash, preserveState: true, preserveScroll: true });
  };
  return { value: others.includes(value) ? value : first, onValueChange };
}
