import { useEffect, useId, useState } from 'react';
import { Checkbox, DatePicker, Input, Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch, Textarea } from '@imajiner/admin-sdk/ui';
import { CommitInput } from '@/components/builder/CommitInput';
import { useProblem } from '@/components/builder/fields';
import { readPages } from '@chatflow/builder/showOn';
import { fromSiteInput, toSiteInput } from '@chatflow/builder/siteTime';
import { getPath, setPath, type SettingDescriptor } from '@/lib/fieldTypes';
import { __, sprintf } from '@/lib/i18n';

const INHERIT = '__inherit';

/**
 * One setting, rendered from its descriptor (lib/fieldTypes.ts, lib/formSettings.ts):
 * reads the value at the descriptor's path in `target` (a step or a whole form) and
 * hands back a copy with the new value. Emptied values are removed, so they fall back
 * to their default, or to the site default for settings that inherit one. `at` is where
 * `target` stands in the form, when it isn't the form itself.
 */
export function SettingField<T>({ target, setting, at, onChange }: { target: T; setting: SettingDescriptor; at?: string; onChange: (target: T) => void }) {
  const id = useId();
  const path = at ? `${at}.${setting.path}` : setting.path;
  const { field, error } = useProblem(path);
  const raw = getPath(target, setting.path);
  const value = raw ?? setting.fallback;
  const set = (next: unknown) => onChange(setPath(target, setting.path, next));
  const help = setting.help?.();
  const inherited = setting.inherited?.();
  const inheritedText = inherited === undefined ? '' : typeof inherited === 'boolean' ? (inherited ? __('Yes') : __('No'))
    : setting.options?.().find((option) => option.value === inherited)?.label ?? String(inherited);
  const siteDefault = sprintf(__('Site default (%s)'), inheritedText || __('empty'));

  // A toggle that can also follow the site default is a three-way choice.
  if (setting.kind === 'toggle' && setting.inherited) {
    return (
      <Field id={id} label={setting.label} help={help} error={error}>
        <Select value={raw === undefined ? INHERIT : raw ? 'on' : 'off'} onValueChange={(next: string) => set(next === INHERIT ? undefined : next === 'on')}>
          <SelectTrigger id={id} {...field}><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value={INHERIT}>{siteDefault}</SelectItem>
            <SelectItem value="on">{__('Yes')}</SelectItem>
            <SelectItem value="off">{__('No')}</SelectItem>
          </SelectContent>
        </Select>
      </Field>
    );
  }

  if (setting.kind === 'toggle') {
    const checked = setting.invert ? value === false : Boolean(value);
    return (
      <div className="cf:flex cf:items-start cf:gap-3">
        <Switch id={id} {...field} checked={checked} onCheckedChange={(on: boolean) => set(setting.invert ? !on : on)} />
        <div className="cf:flex cf:flex-col cf:gap-1">
          <Label htmlFor={id}>{setting.label}</Label>
          {help && <p id={`${id}-help`} className="cf:text-[0.8125rem] cf:text-muted-foreground">{help}</p>}
          {error}
        </div>
      </div>
    );
  }

  if (setting.kind === 'checklist') {
    const chosen = Array.isArray(value) ? (value as string[]) : [];
    return (
      <fieldset className="cf:flex cf:flex-col cf:gap-2">
        <legend className="cf:mb-1 cf:text-sm cf:font-medium">{setting.label}</legend>
        {setting.options?.().map((option) => (
          <label key={option.value} className="cf:flex cf:items-center cf:gap-2 cf:text-sm">
            <Checkbox checked={chosen.includes(option.value)}
              onCheckedChange={(on: boolean) => set(on ? [...chosen.filter((item) => item !== option.value), option.value] : chosen.filter((item) => item !== option.value))} />
            {option.label}
          </label>
        ))}
        {error}
      </fieldset>
    );
  }

  if (setting.kind === 'link') {
    return <CommitInput label={setting.label} path={path} value={String(raw ?? '')} validate={(next) => setting.validate?.(next.trim()) ?? ''} onCommit={(next) => set(next.trim())} {...(help ? { help } : {})} />;
  }

  const placeholder = setting.inherited ? siteDefault
    : setting.fallback !== undefined && typeof setting.fallback !== 'object' ? String(setting.fallback) : undefined;

  return (
    <Field id={id} label={setting.label} help={help} error={error}>
      {setting.kind === 'select' ? (
        <Select value={raw === undefined && setting.inherited ? INHERIT : String(value ?? '')} onValueChange={(next: string) => set(next === INHERIT ? undefined : next)}>
          <SelectTrigger id={id} {...field}><SelectValue /></SelectTrigger>
          <SelectContent>
            {setting.inherited && <SelectItem value={INHERIT}>{siteDefault}</SelectItem>}
            {setting.options?.().map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}
          </SelectContent>
        </Select>
      ) : setting.kind === 'textarea' ? (
        <Textarea id={id} {...field} rows={3} value={String(raw ?? '')} placeholder={placeholder} onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => set(event.target.value)} />
      ) : setting.kind === 'pages' ? (
        <PagesInput id={id} field={field} pages={Array.isArray(raw) ? raw : []} onChange={set} />
      ) : setting.kind === 'number' ? (
        <NumberInput id={id} field={field} value={typeof raw === 'number' ? raw : undefined} placeholder={placeholder} min={setting.min} max={setting.max} onChange={set} />
      ) : setting.kind === 'date' || setting.kind === 'datetime' ? (
        <DatePicker id={id} withTime={setting.kind === 'datetime'} invalid={field['aria-invalid']}
          aria-describedby={[help && `${id}-help`, field['aria-describedby']].filter(Boolean).join(' ') || undefined}
          value={typeof raw !== 'string' ? null : setting.kind === 'date' ? raw : toSiteInput(raw, setting.timezone)}
          onChange={(next) => set(next && setting.kind === 'datetime' ? fromSiteInput(next, setting.timezone) ?? undefined : next ?? undefined)} />
      ) : setting.kind === 'list' ? (
        <Input id={id} {...field} value={Array.isArray(raw) ? raw.join(', ') : ''}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => set(event.target.value.split(',').map((item) => item.trim()).filter(Boolean))} />
      ) : setting.kind === 'color' ? (
        <div className="cf:flex cf:gap-2">
          <input type="color" aria-label={sprintf(__('%s colour picker'), setting.label)} className="cf:h-9 cf:w-12 cf:shrink-0 cf:cursor-pointer cf:rounded-md cf:border cf:bg-transparent cf:disabled:cursor-not-allowed cf:disabled:opacity-50"
            // Unset colours show a faded white swatch, not a black one that looks chosen.
            style={/^#[0-9a-f]{6}$/i.test(String(raw ?? '')) ? undefined : { opacity: 0.35 }}
            value={/^#[0-9a-f]{6}$/i.test(String(raw ?? '')) ? String(raw) : '#ffffff'} onChange={(event) => set(event.target.value)} />
          <Input id={id} {...field} value={String(raw ?? '')} placeholder={placeholder ?? __('Default')} onChange={(event: React.ChangeEvent<HTMLInputElement>) => set(event.target.value)} />
        </div>
      ) : (
        <Input id={id} {...field} value={String(raw ?? '')} placeholder={placeholder} maxLength={setting.max}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => set(setting.upper ? event.target.value.toUpperCase() : event.target.value)} />
      )}
    </Field>
  );
}

type FieldState = ReturnType<typeof useProblem>['field'];

function Field({ id, label, help, error, children }: { id: string; label: string; help?: string; error?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="cf:flex cf:flex-col cf:gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {help && <p id={`${id}-help`} className="cf:text-[0.8125rem] cf:text-muted-foreground">{help}</p>}
      {error}
    </div>
  );
}

/** Page addresses, one per line: applied when the box is left, so a half-typed one is never saved. */
function PagesInput({ id, field, pages, onChange }: { id: string; field: FieldState; pages: string[]; onChange: (pages: string[] | undefined) => void }) {
  const saved = pages.join('\n');
  const [text, setText] = useState(saved);
  const [problem, setProblem] = useState('');
  useEffect(() => { setText(saved); setProblem(''); }, [saved]);
  const commit = () => {
    const next = readPages(text);
    setProblem(next.problem);
    if (next.problem) return;
    setText(next.pages.join('\n'));
    if (next.pages.join('\n') !== saved) onChange(next.pages.length ? next.pages : undefined);
  };
  return (
    <>
      <Textarea id={id} rows={4} value={text} placeholder={'/\n/pricing\n/blog/*'} spellCheck={false} autoCapitalize="none"
        {...field} {...(problem ? { 'aria-invalid': true, 'aria-describedby': `${id}-problem` } : {})}
        onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => setText(event.target.value)} onBlur={commit} />
      {problem && <p id={`${id}-problem`} role="alert" className="cf:text-sm cf:text-destructive">{problem}</p>}
    </>
  );
}

/** A number box that allows an empty value (no limit, or the default) and only stores numbers. */
function NumberInput({ id, field, value, placeholder, min, max, onChange }: {
  id: string; field: FieldState; value: number | undefined; placeholder?: string; min?: number; max?: number; onChange: (value: number | undefined) => void;
}) {
  const [text, setText] = useState(value === undefined ? '' : String(value));
  useEffect(() => setText(value === undefined ? '' : String(value)), [value]);
  return (
    <Input id={id} {...field} type="number" inputMode="decimal" value={text} placeholder={placeholder} min={min} max={max}
      onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
        setText(event.target.value);
        if (event.target.value === '') onChange(undefined);
        else if (Number.isFinite(Number(event.target.value))) onChange(Number(event.target.value));
      }} />
  );
}
