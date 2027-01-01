import { useEffect, useState } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import type { AdminApi, FormDTO, FormSettings } from './api';

type Purpose = NonNullable<FormSettings['purpose']>;
type Choice = Purpose['choices'][number];

export function usePurpose(form: FormDTO, api: AdminApi, update: (settings: FormSettings) => void) {
  const purpose = form.settings.purpose;
  const enabled = !!purpose;
  const [forms, setForms] = useState<{ id: number; title: string }[]>([]);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    const abort = new AbortController();
    setError(false);
    api.request<typeof forms>(`admin/purpose-options?source=${form.id}`, 'GET', undefined, abort.signal)
      .then(setForms).catch(() => { if (!abort.signal.aborted) setError(true); });
    return () => abort.abort();
  }, [api, enabled, form.id]);
  const set = (next?: Purpose) => {
    const settings = { ...form.settings };
    if (next) settings.purpose = next;
    else delete settings.purpose;
    update(settings);
  };
  const choices = purpose?.choices ?? [];
  const replace = (next: Choice[]) => purpose && set({ ...purpose, choices: next });
  return {
    enabled, purpose,
    title: __('Opening question', 'chatflow-forms'),
    toggle: __('Let visitors choose a form', 'chatflow-forms'),
    help: __('Each choice opens a published form in this chat. Visitors skip the questions on this form.', 'chatflow-forms'),
    warning: error ? __('Could not load published forms.', 'chatflow-forms') : '',
    enable: (checked: boolean) => set(checked ? {
      question: __('How can we help?', 'chatflow-forms'),
      choices: [{ label: __('Request a quote', 'chatflow-forms'), formId: 0 }, { label: __('Get support', 'chatflow-forms'), formId: 0 }],
    } : undefined),
    question: (question: string) => purpose && set({ ...purpose, question }),
    add: () => replace([...choices, { label: '', formId: 0 }]),
    rows: choices.map(({ label, formId }, index) => ({
      label, formId,
      name: sprintf(__('Choice %d', 'chatflow-forms'), index + 1),
      destination: sprintf(__('Form for choice %d', 'chatflow-forms'), index + 1),
      options: forms.filter(form => form.id === formId || !choices.some(choice => choice.formId === form.id))
        .map(form => ({ value: String(form.id), label: `${form.title} (#${form.id})` })),
      change: (patch: Partial<Choice>) => replace(choices.map((choice, i) => i === index ? { ...choice, ...patch } : choice)),
      remove: () => replace(choices.filter((_, i) => i !== index)),
    })),
  };
}
