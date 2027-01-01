/** @jsxImportSource preact */
import { useState } from 'preact/hooks';
import type { FieldProps, PublicForm } from './types';
import { safeLink } from './content';

export function AddressInput({ step, value, onAnswer, disabled, phrase, error }: FieldProps) {
  const fields = step.settings?.addressFields ?? ['street', 'city', 'postcode', 'country'];
  const initial = value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
  const [draft, setDraft] = useState<Record<string, string>>(Object.fromEntries(fields.map(key => [key, typeof initial[key] === 'string' ? initial[key] : ''])));
  const autocomplete: Record<string, string> = { street: 'street-address', city: 'address-level2', postcode: 'postal-code', country: 'country-name' };
  return <form onSubmit={event => { event.preventDefault(); onAnswer(draft); }}><fieldset disabled={disabled}><legend>{step.label}</legend>{fields.map(key => <label key={key} for={`input-${step.id}-${key}`}>{phrase(`address_${key}`)}<input id={`input-${step.id}-${key}`} value={draft[key] ?? ''} required={step.required} maxLength={500} autoComplete={autocomplete[key]} onInput={event => setDraft({ ...draft, [key]: event.currentTarget.value })} /></label>)}</fieldset>{error && <p role="alert">{error}</p>}<button disabled={disabled}>{phrase('continue')}</button></form>;
}
export function UploadInput({ step, upload, onAnswer, disabled, phrase, value, error, conversation }: FieldProps & { conversation?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [filename, setFilename] = useState('');
  const [retry, setRetry] = useState<File | null>(null);
  const max = Math.min(5242880, step.validation?.maxBytes ?? 5242880);
  const types = step.validation?.mimeTypes?.length ? step.validation.mimeTypes : ['image/png', 'image/jpeg', 'application/pdf'];
  const saved = typeof value === 'string';
  const locked = disabled || busy || !upload;
  async function send(file: File) {
    if (!upload || locked) return;
    setFailed(false); setRetry(null);
    if (conversation) setFilename(file.name);
    if (file.size > max || file.size < 1) { setFailed(true); return; }
    setBusy(true);
    try { const result = await upload(file); onAnswer(result.uploadId); }
    catch { setFailed(true); setRetry(file); }
    finally { setBusy(false); }
  }
  return <div className="attachment">
    <label for={`input-${step.id}`}>
      {conversation && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M21 11l-9 9a6 6 0 0 1-8.5-8.5L13 2a4 4 0 0 1 5.7 5.7L9.2 17.2a2 2 0 0 1-2.8-2.8L15 5.8"/></svg>}
      {conversation ? phrase('chooseFile') : step.label}
    </label>
    <input id={`input-${step.id}`} type="file" disabled={locked} accept={types.join(',')} aria-describedby={`limits-${step.id}`} aria-invalid={failed || !!error}
      onChange={event => { const input = event.currentTarget; const file = input.files?.[0]; input.value = ''; if (file) void send(file); }} />
    <div id={`limits-${step.id}`}>{types.map(type => type.split('/')[1]?.toUpperCase()).join(', ')} · <small>{phrase('uploadLimit')} {max < 1024 ? `${max} B` : max < 1048576 ? `${Math.round(max / 1024 * 10) / 10} KB` : `${Math.round(max / 1048576 * 10) / 10} MiB`}</small></div>
    {filename && <bdi>{filename}</bdi>}
    {busy && <p role="status">{phrase('uploading')}</p>}
    {failed && <p role="alert">{phrase('uploadFailed')}</p>}
    {retry && <button disabled={locked} onClick={() => void send(retry)}>{phrase('retry')}</button>}
    {!upload && <p role="alert">{phrase('unsupported')}</p>}
    {saved && <button disabled={locked} onClick={() => onAnswer(value)}>{phrase('keepFile')}</button>}
    {!step.required && <button className="link-button" disabled={disabled || busy} onClick={() => onAnswer(null)}>{phrase(saved ? 'removeFile' : 'skip')}</button>}
  </div>;
}
export function MediaInput({ step, media, disabled, onAnswer, phrase }: FieldProps & { media?: PublicForm['form']['media'] }) {
  const config = step.settings?.media;
  const url = safeLink((config?.attachmentId ? media?.[config.attachmentId]?.url : config?.url) ?? '');
  const valid = url && /^https?:/.test(url);
  return <div>{valid && (config?.type === 'video' ? <video controls preload="metadata" src={url} aria-label={config.alt ?? step.label} /> : <img src={url} alt={config?.alt ?? step.label} loading="lazy" />)}<button disabled={disabled} onClick={() => onAnswer(null)}>{step.settings?.buttonLabel ?? phrase('continue')}</button></div>;
}
