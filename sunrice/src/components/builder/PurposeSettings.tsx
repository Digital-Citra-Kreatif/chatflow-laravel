import { useProblem } from './fields';
import { Button, CollapsibleCard, Input, Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch } from '@imajiner/admin-sdk/ui';
import { ArrowRight, Plus, Trash2 } from 'lucide-react';
import { usePurpose } from '@chatflow/builder/purpose';
import type { AdminApi, FormDTO } from '@/lib/api';
import { __, sprintf } from '@/lib/i18n';

export function PurposeSettings({ form, api, onChange, reveal }: { reveal: boolean; form: FormDTO; api: AdminApi; onChange: (form: FormDTO) => void }) {
  const editor = usePurpose(form, api, settings => onChange({ ...form, settings }));
  const { purpose, rows } = editor;
  const { field, error } = useProblem('settings.purpose');
  return <CollapsibleCard title={editor.title} titleClassName="cf:text-lg" hasErrors={!!error}
    storageKey={reveal ? undefined : 'chatflow:purpose'} defaultOpen contentClassName="cf:grid cf:gap-4"
    headerAction={<Switch {...field} id="purpose-enabled" aria-label={editor.toggle} checked={editor.enabled} onCheckedChange={editor.enable} />}>
    {!purpose && <Label htmlFor="purpose-enabled">{editor.toggle}</Label>}
    {error}
    {purpose && <>
      <p className="cf:text-sm cf:text-muted-foreground">{editor.help}</p>
      <div className="cf:grid cf:gap-1.5">
        <Label htmlFor="purpose-question">{__('Question')}</Label>
        <Input id="purpose-question" className="cf:h-11" maxLength={300} value={purpose.question} onChange={(event: React.ChangeEvent<HTMLInputElement>) => editor.question(event.target.value)} />
      </div>
      {editor.warning && <div role="alert">{editor.warning} <Button variant="outline" size="sm" onClick={editor.retry}>{__('Try again')}</Button></div>}
      <div className="cf:grid cf:grid-cols-1 cf:gap-y-1 cf:md:grid-cols-[minmax(0,1fr)_1.25rem_minmax(0,1fr)_auto] cf:md:gap-x-3">
        <div aria-hidden="true" className="cf:hidden cf:md:contents cf:text-sm cf:font-medium">
          <span>{editor.answerLabel}</span><span /><span>{editor.formLabel}</span><span />
        </div>
        {rows.map((row, i) => (
          <div key={i} className="cf:col-span-full cf:grid cf:grid-cols-subgrid cf:items-center cf:gap-y-2 cf:py-3 cf:[&+div]:border-t cf:md:py-2">
            <span className="cf:text-xs cf:font-medium cf:text-muted-foreground cf:md:hidden">{row.name}</span>
            <div className="cf:grid cf:min-w-0 cf:gap-1.5">
              <Label className="cf:md:sr-only" htmlFor={`purpose-label-${i}`}>{editor.answerLabel}</Label>
              <Input id={`purpose-label-${i}`} aria-label={row.name} className="cf:h-11" maxLength={100} value={row.label}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => row.change({ label: event.target.value })} />
            </div>
            <ArrowRight aria-hidden="true" className="cf:hidden cf:size-4 cf:text-muted-foreground cf:md:block" />
            <div className="cf:grid cf:min-w-0 cf:gap-1.5">
              <Label className="cf:md:sr-only" htmlFor={`purpose-form-${i}`}>{editor.formLabel}</Label>
              <Select disabled={editor.loading || !!editor.warning} value={row.options.some(option => Number(option.value) === row.formId) ? String(row.formId) : ''} onValueChange={(value: string) => row.change({ formId: Number(value) })}>
                <SelectTrigger id={`purpose-form-${i}`} aria-label={row.destination} className="cf:h-11! cf:w-full"><SelectValue placeholder={row.placeholder} /></SelectTrigger>
                <SelectContent>{row.options.map(option => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            {rows.length > 2 && <Button className="cf:justify-self-end" variant="ghost" size="icon" aria-label={sprintf(__('Remove %s'), row.name)} onClick={row.remove}><Trash2 /></Button>}
          </div>
        ))}
      </div>
      {rows.length < 10 && <Button className="cf:justify-self-start" variant="outline" onClick={editor.add}><Plus />{__('Add choice')}</Button>}
    </>}
  </CollapsibleCard>;
}
