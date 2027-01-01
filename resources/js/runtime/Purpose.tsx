/** @jsxImportSource preact */
import { useEffect, useRef, useState } from 'preact/hooks';
import { ApiClient } from './api';
import { FieldInput } from './inputs';
import type { PublicForm } from './types';

export interface PurposeRoute {
  source: PublicForm;
  selected?: string;
  change: (form: PublicForm, label?: string) => void;
  api: ApiClient;
  preview: boolean;
}

export function Purpose({ pencil, route, locked, phrase }: {
  pencil?: import("preact").ComponentChildren; route: PurposeRoute; locked: boolean; phrase: (key: string) => string;
}) {
  const { source, selected, change, api, preview } = route;
  const { question, choices, previewIds } = source.form.purpose!;
  const [failed, setFailed] = useState(false);
  const [pending, setPending] = useState(false);
  const active = useRef<HTMLDivElement>(null);
  const loading = useRef(false);
  useEffect(() => {
    const root = active.current?.getRootNode();
    if (root instanceof ShadowRoot && root.host === document.activeElement && !pending) {
      active.current?.querySelector('button')?.focus({ preventScroll: true });
    }
  }, [pending]);
  const choose = async (value: unknown) => {
    const index = Number(value);
    if (loading.current || !choices[index]) return;
    if (preview && !previewIds?.[index]) { setFailed(true); return; }
    loading.current = true;
    setPending(true);
    setFailed(false);
    try {
      // Draft previews have no published mapping yet. They only read public schemas.
      const target = preview
        ? await api.form(previewIds?.[index] ?? 0)
        : await api.request<PublicForm>(`forms/${source.form.id}/purpose/${index}`, 'GET', undefined, {}, 'no-store', source.form.version);
      if (target.form.purpose || (!preview && target.form.id === source.form.id)) throw new Error();
      change(target, choices[index]);
    } catch {
      loading.current = false;
      setPending(false);
      setFailed(true);
    }
  };
  return <>
    <section className="step" aria-label={question}>
      <div className="bubble bot">{question}</div>
      {selected && <button className="bubble user" disabled={locked} onPointerDown={event => event.stopPropagation()}
        onClick={() => change(source)}>{selected}{pencil}<small className={pencil ? 'sr-only' : undefined}>{phrase('edit')}<span className="sr-only">: {question}</span></small></button>}
    </section>
    {!selected && <div className="active has-prompt" ref={active}>
      <FieldInput step={{ id: 'purpose', key: 'purpose', type: 'single_choice', required: true, label: question, messages: [question],
        options: choices.map((label, i) => ({ id: 'choice' + i, value: String(i), label })) }}
        value={null} disabled={pending} phrase={phrase} onAnswer={choose} />
      {pending && <p role="status">{phrase('loading')}</p>}
      {failed && <p className="notice is-error" role="alert">{phrase('choiceUnavailable')}</p>}
    </div>}
  </>;
}
