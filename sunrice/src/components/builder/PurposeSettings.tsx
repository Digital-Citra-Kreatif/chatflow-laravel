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
  return <CollapsibleCard title={editor.title} titleClassName="cf:text-base" hasErrors={!!error} storageKey={reveal ? undefined : "chatflow:purpose"} defaultOpen contentClassName="cf:grid cf:gap-4">
    <div className="cf:flex cf:items-center cf:justify-between cf:gap-3">
      <Label htmlFor="purpose-enabled">{editor.toggle}</Label>
      <Switch {...field} id="purpose-enabled" checked={editor.enabled} onCheckedChange={editor.enable} />
    </div>
    {error}
    {purpose && <>
      <p className="cf:text-sm cf:text-muted-foreground">{editor.help}</p>
      <div className="cf:grid cf:gap-1.5">
        <Label htmlFor="purpose-question">{__('Question')}</Label>
        <Input id="purpose-question" maxLength={300} value={purpose.question} onChange={(event: React.ChangeEvent<HTMLInputElement>) => editor.question(event.target.value)} />
      </div>
      {editor.warning && <div role="alert">{editor.warning} <Button variant="outline" size="sm" onClick={editor.retry}>{__('Try again')}</Button></div>}
      {rows.map((row, i) => <div key={i} className="cf:flex cf:items-end cf:gap-2 cf:rounded-lg cf:border cf:p-3">
        <div className="cf:grid cf:min-w-0 cf:flex-1 cf:gap-2 cf:md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div className="cf:grid cf:gap-1.5">
            <Label htmlFor={`purpose-label-${i}`}>{row.name}</Label>
            <Input id={`purpose-label-${i}`} maxLength={100} value={row.label} onChange={(event: React.ChangeEvent<HTMLInputElement>) => row.change({ label: event.target.value })} />
          </div>
          <ArrowRight aria-hidden="true" className="cf:size-4 cf:rotate-90 cf:text-muted-foreground cf:md:mb-3 cf:md:self-end cf:md:rotate-0" />
          <div className="cf:grid cf:min-w-0 cf:gap-1.5">
            <Label htmlFor={`purpose-form-${i}`}>{row.destination}</Label>
            <Select disabled={editor.loading || !!editor.warning} value={row.options.some(option => Number(option.value) === row.formId) ? String(row.formId) : ''} onValueChange={(value: string) => row.change({ formId: Number(value) })}>
              <SelectTrigger id={`purpose-form-${i}`} className="cf:w-full"><SelectValue placeholder={row.placeholder} /></SelectTrigger>
              <SelectContent>{row.options.map(option => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        </div>
        {rows.length > 2 && <Button variant="ghost" size="icon" aria-label={sprintf(__('Remove %s'), row.name)} onClick={row.remove}><Trash2 /></Button>}
      </div>)}
      {rows.length < 10 && <Button className="cf:justify-self-start" variant="outline" onClick={editor.add}><Plus />{__('Add choice')}</Button>}
    </>}
  </CollapsibleCard>;
}
