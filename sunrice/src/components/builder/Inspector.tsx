import { useState, type ReactNode } from 'react';
import {
  Button, Card, CardContent, CardHeader, CardTitle, Checkbox, Input, Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
  SortableHandle, SortableList, Switch, Tabs, TabsContent, TabsList, TabsTrigger, Textarea,
} from '@imajiner/admin-sdk/ui';
import { Plus, Trash2 } from 'lucide-react';
import type { FormSchema, Option, Step } from '@chatflow/builder/api';
import { withStepMessages } from '@chatflow/builder/labels';
import { conditionReferences, makeOption, uniqueOptionValue, withShowIf } from '@chatflow/builder/model';
import { CommitInput } from '@/components/builder/CommitInput';
import { Editable, Marked, ProblemMark } from '@/components/builder/fields';
import { ConditionGroup, RuleEditor } from '@/components/builder/RuleEditor';
import { SettingField } from '@/components/builder/SettingField';
import { acceptsInput, fieldTypeLabel, settingsFor } from '@/lib/fieldTypes';
import { __, sprintf } from '@/lib/i18n';
import { answerSteps, isPredicate, newPredicate } from '@/lib/logic';

const KEY = /^[a-z][a-z0-9_]{0,63}$/;
const MAX_OPTIONS = 200;

/** Edits one step: what the bot says, the question's settings, its validation and advanced options. */
export function Inspector({ step, tab, onTab, schema, reservedValues, onChange, onRenameKey, onRenameOption, actions }: {
  step: Step;
  tab: string;
  onTab: (tab: string) => void;
  schema: FormSchema;
  /** Stored values this step's options have used before (kept unique across renames). */
  reservedValues: string[];
  onChange: (step: Step) => void;
  /** Renames the key and rewrites rules, merge tags, formulas and settings that use it. */
  onRenameKey: (key: string) => void;
  /** Renames a choice's stored value and the conditions that compare against it. */
  onRenameOption: (optionId: string, value: string) => void;
  actions?: ReactNode;
}) {
  const input = acceptsInput(step.type);
  const validation = settingsFor(step.type, 'validation');
  const at = `schema.steps.${step.id}`;
  const mark = (part: string) => <ProblemMark on={(problem) => problem.stepId === step.id && problem.part === part} />;

  return (
    <Card className="cf:gap-4">
      <CardHeader className="cf:flex cf:flex-row cf:items-start cf:justify-between cf:gap-2">
        <div className="cf:min-w-0">
          <CardTitle className="cf:truncate">{step.label || step.key}</CardTitle>
          <p className="cf:text-xs cf:text-muted-foreground">{fieldTypeLabel(step.type)}</p>
          <Marked path={`${at}.type`} />
        </div>
        <Editable>{actions}</Editable>
      </CardHeader>
      <CardContent>
        <Tabs value={tab} onValueChange={onTab}>
          <TabsList className="cf:justify-start!">
            <TabsTrigger value="content">{__('Content')}{mark('content')}</TabsTrigger>
            {validation.length > 0 && <TabsTrigger value="validation">{__('Validation')}{mark('validation')}</TabsTrigger>}
            <TabsTrigger value="logic">{__('Rules')}{(step.logic?.length ?? 0) + (step.showIf ? 1 : 0) ? ` · ${(step.logic?.length ?? 0) + (step.showIf ? 1 : 0)}` : ''}{mark('logic')}</TabsTrigger>
            <TabsTrigger value="advanced">{__('Advanced')}{mark('advanced')}</TabsTrigger>
          </TabsList>

          <TabsContent value="logic" className="cf:mt-4 cf:flex cf:flex-col cf:gap-3">
            <Editable>
            <ShowIf step={step} schema={schema} onChange={onChange} />
            <h3 className="cf:mt-2 cf:text-sm cf:font-medium">{__('After the answer')}</h3>
            <p className="cf:text-xs cf:text-muted-foreground">{__('Rules run after this question is answered, in order. A choice can also lead somewhere on its own (Content → option → More).')}</p>
            <RuleEditor at={`${at}.logic`} schema={schema} rules={step.logic ?? []} after={step.id} onChange={(logic) => onChange({ ...step, logic })} />
            </Editable>
          </TabsContent>

          <TabsContent value="content" className="cf:mt-4 cf:flex cf:flex-col cf:gap-4">
            <Editable>
            <Messages step={step} onChange={onChange} />
            {input && (
              <div className="cf:flex cf:items-center cf:justify-between">
                <Label htmlFor={`cf-required-${step.id}`}>{__('Required')}</Label>
                <Switch id={`cf-required-${step.id}`} checked={step.required || step.type === 'consent'} disabled={step.type === 'consent'}
                  onCheckedChange={(required: boolean) => onChange({ ...step, required })} />
              </div>
            )}
            {settingsFor(step.type, 'content').map((setting) => <SettingField key={setting.path} at={at} target={step} setting={setting} onChange={onChange} />)}
            {(step.type === 'single_choice' || step.type === 'multi_choice') && (
              <Options step={step} schema={schema} reservedValues={reservedValues} onChange={onChange} onRenameOption={onRenameOption} />
            )}
            {['rating', 'scale', 'nps'].includes(step.type) && (
              <p className="cf:text-xs cf:text-muted-foreground">{__('Rating: 1–5, scale: 1–10, NPS: 0–10. Answers are stored as numbers.')}</p>
            )}
            </Editable>
          </TabsContent>

          {validation.length > 0 && (
            <TabsContent value="validation" className="cf:mt-4 cf:flex cf:flex-col cf:gap-4">
              <Editable>{validation.map((setting) => <SettingField key={`${setting.path}-${setting.label}`} at={at} target={step} setting={setting} onChange={onChange} />)}</Editable>
            </TabsContent>
          )}

          <TabsContent value="advanced" className="cf:mt-4 cf:flex cf:flex-col cf:gap-4">
            <Editable>
            <div className="cf:flex cf:flex-col cf:gap-1.5">
              <Label htmlFor={`cf-label-${step.id}`}>{__('Label')}</Label>
              <Marked path={`${at}.label`}>
                {(field) => (
                  <>
                    <Input id={`cf-label-${step.id}`} {...field} value={step.label} onChange={(event: React.ChangeEvent<HTMLInputElement>) => onChange({ ...step, label: event.target.value })} />
                    <p className="cf:text-xs cf:text-muted-foreground">{__('How the question is named in the inbox, exports and emails. Follows the first message until you change it.')}</p>
                  </>
                )}
              </Marked>
            </div>
            <CommitInput
              label={__('Field key')}
              path={`${at}.key`}
              value={step.key}
              onCommit={onRenameKey}
              validate={(key) => !KEY.test(key)
                ? __('Start with a lowercase letter; use only lowercase letters, numbers and underscores (64 max).')
                : schema.steps.some((item) => item.id !== step.id && item.key === key) ? __('Another field already uses this key.') : ''}
              help={__('Applied when you leave the field. Rules, merge tags, formulas and notifications that use the old key are updated.')}
            />
            {settingsFor(step.type, 'advanced').map((setting) => <SettingField key={setting.path} at={at} target={step} setting={setting} onChange={onChange} />)}
            </Editable>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

/** "Show this question only if …", on the answers given before it. */
function ShowIf({ step, schema, onChange }: { step: Step; schema: FormSchema; onChange: (step: Step) => void }) {
  const at = schema.steps.findIndex((item) => item.id === step.id);
  // A question the condition already names stays in the list after a move, so it can be seen and changed.
  const steps = schema.steps.filter((item, index) => index < at || conditionReferences(step.showIf, item.key));
  const earlier = { ...schema, steps: steps as FormSchema['steps'] };
  const near = answerSteps(earlier).at(-1)?.id;
  const set = (showIf: Step['showIf'] | null) => onChange(withShowIf(step, showIf));
  return (
    <div className="cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-3">
      <div className="cf:flex cf:items-center cf:justify-between cf:gap-3">
        <Label htmlFor={`cf-show-if-${step.id}`}>{__('Show this question only if…')}</Label>
        <Switch id={`cf-show-if-${step.id}`} checked={Boolean(step.showIf)} disabled={!step.showIf && !near}
          onCheckedChange={(on: boolean) => set(on ? { all: [newPredicate(earlier, near)] } : null)} />
      </div>
      {step.showIf
        ? <ConditionGroup at={`schema.steps.${step.id}.showIf`} schema={earlier} value={step.showIf} near={near} onChange={(next) => set(isPredicate(next) || ('any' in next ? next.any : next.all).length ? next : null)} />
        : <p className="cf:text-xs cf:text-muted-foreground">{near ? __('Off: every visitor who gets here is asked.') : __('Add a question before this one to use its answer here.')}</p>}
    </div>
  );
}

/** The bot's messages before the question; the first one also names the question until it is renamed. */
function Messages({ step, onChange }: { step: Step; onChange: (step: Step) => void }) {
  const set = (messages: string[]) => onChange(withStepMessages(step, messages));
  return (
    <div className="cf:flex cf:flex-col cf:gap-3">
      {step.messages.map((message, index) => (
        <div key={index} className="cf:flex cf:flex-col cf:gap-1.5">
          <div className="cf:flex cf:items-center cf:justify-between">
            <Label htmlFor={`cf-message-${step.id}-${index}`}>{step.messages.length > 1 ? sprintf(__('Message %d'), index + 1) : __('Bot message')}</Label>
            {step.messages.length > 1 && (
              <Button variant="ghost" size="sm" className="cf:h-7 cf:text-destructive" aria-label={sprintf(__('Remove message %d'), index + 1)} onClick={() => set(step.messages.filter((_, at) => at !== index))}>
                {__('Remove')}
              </Button>
            )}
          </div>
          <Marked path={`schema.steps.${step.id}.messages.${index}`}>
            {(field) => (
              <Textarea id={`cf-message-${step.id}-${index}`} {...field} rows={2} value={message}
                onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => set(step.messages.map((item, at) => (at === index ? event.target.value : item)))} />
            )}
          </Marked>
        </div>
      ))}
      <div className="cf:flex cf:items-center cf:justify-between cf:gap-2">
        <p className="cf:text-xs cf:text-muted-foreground">{__('Use {{field_key}} to repeat an earlier answer.')}</p>
        <Button variant="outline" size="sm" disabled={step.messages.length >= 20} onClick={() => set([...step.messages, ''])}><Plus /> {__('Add message')}</Button>
      </div>
    </div>
  );
}

/** A choice question's options: drag to reorder, edit labels, rename stored values, add one or many. */
function Options({ step, schema, reservedValues, onChange, onRenameOption }: {
  step: Step;
  schema: FormSchema;
  reservedValues: string[];
  onChange: (step: Step) => void;
  onRenameOption: (optionId: string, value: string) => void;
}) {
  const options = step.options ?? [];
  const [bulk, setBulk] = useState('');
  const setOptions = (next: Option[]) => onChange({ ...step, options: next });
  const used = () => [...reservedValues, ...options.map((option) => option.value)];

  const addOne = () => {
    const label = sprintf(__('Option %d'), options.length + 1);
    setOptions([...options, makeOption(uniqueOptionValue(label, used()), label)]);
  };

  const addMany = () => {
    const taken = used();
    const added = bulk.split('\n').map((line) => line.trim()).filter(Boolean).slice(0, MAX_OPTIONS - options.length).map((label) => {
      const value = uniqueOptionValue(label, taken);
      taken.push(value);
      return makeOption(value, label);
    });
    setOptions([...options, ...added]);
    setBulk('');
  };

  return (
    <fieldset className="cf:flex cf:flex-col cf:gap-3">
      <legend className="cf:mb-1 cf:text-sm cf:font-medium">{__('Options')}</legend>
      <Marked path={`schema.steps.${step.id}.options`} exact />
      <SortableList items={options} getId={(option: Option) => option.id} getLabel={(option: Option) => option.label} onReorder={(next: Option[]) => setOptions(next)}>
        {(option: Option, { handle, index }) => {
          const at = `schema.steps.${step.id}.options.${option.id}`;
          const change = (changes: Partial<Option>) => setOptions(options.map((item) => (item.id === option.id ? { ...item, ...changes } : item)));
          return (
          <div className="cf:flex cf:flex-col cf:gap-2 cf:rounded-md cf:border cf:p-3">
            <div className="cf:flex cf:items-center cf:gap-2">
              <SortableHandle {...handle} label={sprintf(__('Move %s'), option.label)} />
              <div className="cf:min-w-0 cf:flex-1">
                <Marked path={`${at}.label`}>
                  {(field) => <Input aria-label={sprintf(__('Option %d'), index + 1)} {...field} value={option.label} onChange={(event: React.ChangeEvent<HTMLInputElement>) => change({ label: event.target.value })} />}
                </Marked>
              </div>
              <Button variant="ghost" size="icon" className="cf:size-8 cf:shrink-0" aria-label={sprintf(__('Remove %s'), option.label || sprintf(__('Option %d'), index + 1))}
                disabled={options.length <= 1} onClick={() => setOptions(options.filter((item) => item.id !== option.id))}><Trash2 /></Button>
            </div>
            <details className="cf:text-sm">
              <summary className="cf:cursor-pointer cf:text-muted-foreground">{__('More')}</summary>
              <div className="cf:mt-2 cf:flex cf:flex-col cf:gap-3">
                <CommitInput
                  label={__('Stored value')}
                  path={`${at}.value`}
                  value={option.value}
                  onCommit={(value) => onRenameOption(option.id, value)}
                  validate={(value) => !value.trim() ? __('Enter a stored value.')
                    : value.length > 255 ? __('Use 255 characters or fewer.')
                      : options.some((item) => item.id !== option.id && item.value === value) || reservedValues.includes(value) ? __('Another option already uses this value.') : ''}
                  help={__('What exports and rules see. Rules that compare against it are updated.')}
                />
                <div className="cf:grid cf:grid-cols-2 cf:gap-2">
                  <div className="cf:flex cf:flex-col cf:gap-1.5">
                    <Label htmlFor={`cf-emoji-${option.id}`}>{__('Emoji')}</Label>
                    <Marked path={`${at}.emoji`}>
                      {(field) => <Input id={`cf-emoji-${option.id}`} {...field} value={option.emoji ?? ''} onChange={(event: React.ChangeEvent<HTMLInputElement>) => change({ emoji: event.target.value })} />}
                    </Marked>
                  </div>
                  <div className="cf:flex cf:flex-col cf:gap-1.5">
                    <Label htmlFor={`cf-reaction-${option.id}`}>{__('Reaction text')}</Label>
                    <Marked path={`${at}.reaction`}>
                      {(field) => <Input id={`cf-reaction-${option.id}`} {...field} value={option.reaction ?? ''} onChange={(event: React.ChangeEvent<HTMLInputElement>) => change({ reaction: event.target.value })} />}
                    </Marked>
                  </div>
                </div>
                <label className="cf:flex cf:items-center cf:gap-2">
                  <Checkbox checked={Boolean(option.isExclusive)} onCheckedChange={(on: boolean) => change({ isExclusive: on })} />
                  {__('Exclusive (none of the above)')}
                </label>
                <OptionPath option={option} step={step} schema={schema}
                  onChange={(logic) => change({ logic })} />
                {step.type === 'single_choice' && (
                  <label className="cf:flex cf:items-center cf:gap-2">
                    <Checkbox checked={Boolean(option.isOther)} onCheckedChange={(on: boolean) => change({ isOther: on })} />
                    {__('“Other”: lets the visitor type an answer')}
                  </label>
                )}
              </div>
            </details>
          </div>
          );
        }}
      </SortableList>
      <Button variant="outline" size="sm" className="cf:self-start" disabled={options.length >= MAX_OPTIONS} onClick={addOne}><Plus /> {__('Add option')}</Button>
      <div className="cf:flex cf:flex-col cf:gap-1.5">
        <Label htmlFor={`cf-bulk-${step.id}`}>{__('Add several (one per line)')}</Label>
        <Textarea id={`cf-bulk-${step.id}`} rows={3} value={bulk} onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => setBulk(event.target.value)} />
        <Button variant="outline" size="sm" className="cf:self-start" disabled={!bulk.trim() || options.length >= MAX_OPTIONS} onClick={addMany}>{__('Add these options')}</Button>
      </div>
    </fieldset>
  );
}

/**
 * "When chosen, continue to": a choice's single unconditional jump. Options with richer
 * logic (several rules or conditions, from imports) are listed but not changed here.
 */
function OptionPath({ option, step, schema, onChange }: { option: Option; step: Step; schema: FormSchema; onChange: (logic: Option['logic']) => void }) {
  const logic = option.logic ?? [];
  const only = logic.length === 1 ? logic[0]! : null;
  const simple = only && 'all' in only.if && only.if.all.length === 0 && only.then.action === 'jump' ? only.then.to : '';
  const at = `schema.steps.${step.id}.options.${option.id}.logic`;
  if (logic.length && !simple) {
    return <><p className="cf:text-xs cf:text-muted-foreground">{sprintf(__('This choice has %d rules of its own.'), logic.length)}</p><Marked path={at} /></>;
  }
  const later = schema.steps.slice(schema.steps.findIndex((item) => item.id === step.id) + 1);
  return (
    <div className="cf:flex cf:flex-col cf:gap-1.5">
      <Label htmlFor={`cf-path-${option.id}`}>{__('When chosen, continue to')}</Label>
      <Select value={simple || 'next'} onValueChange={(to: string) => onChange(to === 'next' ? [] : [{ if: { all: [] }, then: { action: 'jump', to } }])}>
        <Marked path={at}>{(field) => <SelectTrigger id={`cf-path-${option.id}`} {...field}><SelectValue /></SelectTrigger>}</Marked>
        <SelectContent>
          <SelectItem value="next">{__('The next question')}</SelectItem>
          {later.map((item) => <SelectItem key={item.id} value={item.id}>{item.label || item.key}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
  );
}
