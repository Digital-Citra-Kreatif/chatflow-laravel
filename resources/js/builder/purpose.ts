import { useEffect, useState } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import type { AdminApi, FormDTO, FormSettings } from './api';

type Purpose = NonNullable<FormSettings['purpose']>;
type Choice = Purpose['choices'][number];

export function usePurpose(form: FormDTO, api: AdminApi, update: (settings: FormSettings) => void) {
  const purpose = form.settings.purpose;
  const enabled = !!purpose;
  const { forms, loading, warning, retry } = useDestinations(form, api, enabled);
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
    loading, warning, retry,
    title: __('Opening question', 'chatflow-forms'),
    answerLabel: __('Visitor answer', 'chatflow-forms'),
    formLabel: __('Opens form', 'chatflow-forms'),
    toggle: __('Let visitors choose a form', 'chatflow-forms'),
    help: __('Each choice opens a published form in this chat. Visitors skip the questions on this form.', 'chatflow-forms'),
    enable: (checked: boolean) => set(checked ? {
      question: __('How can we help?', 'chatflow-forms'),
      choices: [{ label: __('Request a quote', 'chatflow-forms'), formId: 0 }, { label: __('Get support', 'chatflow-forms'), formId: 0 }],
    } : undefined),
    question: (question: string) => purpose && set({ ...purpose, question }),
    add: () => replace([...choices, { label: '', formId: 0 }]),
    rows: choices.map(({ label, formId }, index) => ({
      label, formId,
      placeholder: loading ? __('Loading…', 'chatflow-forms')
        : formId && forms && !forms.some(form => form.id === formId) ? __('Form unavailable', 'chatflow-forms')
          : __('Choose a form', 'chatflow-forms'),
      name: sprintf(__('Choice %d', 'chatflow-forms'), index + 1),
      destination: sprintf(__('Form for choice %d', 'chatflow-forms'), index + 1),
      options: (forms ?? []).filter(form => form.id === formId || !choices.some(choice => choice.formId === form.id))
        .map(form => ({ value: String(form.id), label: `${form.title} (#${form.id})` })),
      change: (patch: Partial<Choice>) => replace(choices.map((choice, i) => i === index ? { ...choice, ...patch } : choice)),
      remove: () => replace(choices.filter((_, i) => i !== index)),
    })),
  };
}

function useDestinations(form: FormDTO, api: AdminApi, enabled: boolean) {
  const [forms, setForms] = useState<{ id: number; title: string }[] | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    const abort = new AbortController();
    setError(false);
    setForms(null);
    api.request<NonNullable<typeof forms>>(`admin/purpose-options?source=${form.id}`, 'GET', undefined, abort.signal)
      .then(result => { if (!abort.signal.aborted) setForms(result); }).catch(() => { if (!abort.signal.aborted) setError(true); });
    return () => abort.abort();
  }, [api, enabled, form.id, attempt]);
  return {
    forms,
    retry: () => setAttempt(value => value + 1),
    loading: forms === null && !error,
    warning: error ? __('Could not load published forms.', 'chatflow-forms') : '',
  };
}

export function useOpeningSummary(form: FormDTO, api: AdminApi, visible: boolean) {
  const purpose = form.settings.purpose;
  const { forms, loading, warning, retry } = useDestinations(form, api, visible && !!purpose);
  const [expanded, setExpanded] = useState(false);
  return {
    expanded, setExpanded, warning, retry,
    title: __('Opening question', 'chatflow-forms'),
    answer: __('Answer', 'chatflow-forms'),
    destination: __('Destination form', 'chatflow-forms'),
    edit: __('Edit opening question', 'chatflow-forms'),
    toggle: sprintf(__('Regular questions (%d) · Inactive', 'chatflow-forms'), form.schema.steps.length),
    help: __('These questions are kept in your draft. Visitors skip them while the opening question is on.', 'chatflow-forms'),
    routes: purpose?.choices.map(({ label, formId }, index) => ({
      answer: label || sprintf(__('Choice %d', 'chatflow-forms'), index + 1),
      destination: loading ? __('Loading…', 'chatflow-forms') : forms?.find(item => item.id === formId)?.title
        || (formId ? __('Form unavailable', 'chatflow-forms') : __('Choose a form', 'chatflow-forms')),
    })),
  };
}
