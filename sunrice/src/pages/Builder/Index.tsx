import { useOpeningSummary } from '@chatflow/builder/purpose';
import { PurposeSettings } from '@/components/builder/PurposeSettings';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Head } from '@inertiajs/react';
import {
  Badge, Button, Card, CardContent, CollapsibleCardGroup, Skeleton, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
  formatTime, Input, Label, PageHeader, SortableHandle, SortableList, Tabs, TabsContent, TabsList, TabsTrigger, toast, useBreadcrumbs, useConfirm,
} from '@imajiner/admin-sdk/ui';
import { ArrowRight, ChevronDown, Copy, ExternalLink, Plus, Redo2, Trash2, Undo2 } from 'lucide-react';
import type { FormSchema, Step } from '@chatflow/builder/api';
import { duplicateStep, makeStep, publishChanges, removeField, renameOptionValue, renameStepKey } from '@chatflow/builder/model';
import { publishChecks } from '@chatflow/builder/publishChecks';
import { BuilderState, Editable, focusProblem, Marked, ProblemMark } from '@/components/builder/fields';
import { Endings } from '@/components/builder/Endings';
import { Inspector } from '@/components/builder/Inspector';
import { ChatPreview } from '@/components/builder/ChatPreview';
import { LogicPanel } from '@/components/builder/LogicPanel';
import { Notifications } from '@/components/builder/Notifications';
import { PalettePicker } from '@/components/builder/PalettePicker';
import { SettingSections } from '@/components/builder/SettingSections';
import { SharePanel } from '@/components/builder/SharePanel';
import { Wording } from '@/components/builder/Wording';
import { errorMessage, useAdminApi, type AdminConfig, type FormDTO } from '@/lib/api';
import { useDraft } from '@/lib/draft';
import { fieldTypeLabel, paletteGroups } from '@/lib/fieldTypes';
import { __, sprintf } from '@/lib/i18n';
import { failureText, tabLabel, type Problem, type Tab } from '@/lib/problems';
import { urls, usePageTab } from '@/lib/urls';

const MAX_STEPS = 500;

interface Props {
  formId: number;
  title: string;
  config: AdminConfig;
  /** Address of Settings → Email notifications, for who may open it. */
  siteEmails: string | null;
}

/** Loads the draft, then opens the editor on it. */
export default function Builder({ formId, title, config, siteEmails }: Props) {
  const api = useAdminApi(config);
  const [initial, setInitial] = useState<FormDTO | null>(null);
  const [error, setError] = useState('');
  useBreadcrumbs([{ label: __('Forms'), href: urls.forms() }, { label: (initial?.title ?? title) || __('Untitled form') }]);

  useEffect(() => {
    api.request<FormDTO>(`admin/forms/${formId}`).then(setInitial).catch((failure) => setError(errorMessage(failure)));
  }, [api, formId]);

  if (!initial) {
    return (
      <div className="chatflow-page cf:flex cf:flex-col cf:gap-6">
        <Head title={title || __('Untitled form')} />
        <PageHeader title={title || __('Untitled form')} back={{ href: urls.forms(), label: __('Forms') }} />
        {error ? <p role="alert" className="cf:rounded-lg cf:border cf:border-destructive cf:p-3 cf:text-sm cf:text-destructive">{error}</p> : (
          <div role="status" aria-label={__('Loading…')} className="cf:grid cf:gap-6">
            <Skeleton className="cf:h-10 cf:w-full cf:max-w-md" />
            <Skeleton className="cf:h-10 cf:w-full cf:max-w-2xl" />
            <Skeleton className="cf:h-64 cf:w-full" />
          </div>
        )}
      </div>
    );
  }
  return <Editor api={api} initial={initial} siteEmails={siteEmails} />;
}

function Editor({ api, initial, siteEmails }: { api: ReturnType<typeof useAdminApi>; initial: FormDTO; siteEmails: string | null }) {
  const draft = useDraft(api, initial);
  const { controller, state, form, dirty, edit, locked, problems } = draft;
  const schema = form.schema;
  // The title as it is being edited: a rename shows in the breadcrumb at once.
  useBreadcrumbs([{ label: __('Forms'), href: urls.forms() }, { label: form.title || __('Untitled form') }]);
  const [confirm, confirmDialog] = useConfirm();
  const [selected, setSelected] = useState(schema.steps[0]?.id ?? '');
  const [revealOpening, setRevealOpening] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const tabs = usePageTab('build', ['endings', 'logic', 'design', 'settings', 'emails', 'share', 'preview']);
  const opening = useOpeningSummary(form, api, tabs.value === 'build');
  useEffect(() => {
    if (revealOpening && tabs.value === 'settings') {
      document.getElementById('purpose-question')?.focus();
      setRevealOpening(false);
    }
  }, [revealOpening, tabs.value]);
  const [target, setTarget] = useState<Problem | null>(null);
  const [live, setLive] = useState<FormDTO | null>(null);
  const step = schema.steps.find((item) => item.id === selected);

  const showProblem = (problem: Problem) => {
    if (problem.tab && problem.tab !== tabs.value) tabs.onValueChange(problem.tab);
    if (problem.tab === 'build') opening.setExpanded(true);
    if (problem.stepId) setSelected(problem.stepId);
    setTarget(problem);
  };

  // Once the tab with the field is on the page.
  useEffect(() => {
    if (!target || (target.tab && target.tab !== tabs.value)) return;
    const frame = requestAnimationFrame(() => {
      focusProblem(target.path);
      setTarget(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [target, tabs.value]);

  // Keep a step selected when the selected one goes away (deleted, undone).
  useEffect(() => {
    if (!step && schema.steps[0]) setSelected(schema.steps[0].id);
  }, [step, schema.steps]);

  // The live version, to show what publishing would change.
  useEffect(() => {
    if (!form.version) return;
    let active = true;
    api.request<FormDTO>(`admin/forms/${form.id}/published`).then((result) => active && setLive(result)).catch(() => active && setLive(null));
    return () => { active = false; };
  }, [api, form.id, form.version]);

  const changes = useMemo(() => publishChanges(live, form), [live, form]);
  const checks = useMemo(() => publishChecks(form, api.config.siteUrl, api.config.features.turnstile, api.config.defaults?.spam?.captcha), [form, api.config]);
  const unpublished = form.version > 0 && live !== null && changes.length > 0;
  const setSchema = (next: FormSchema) => edit((value) => ({ ...value, schema: next }));
  const setStep = (next: Step) => setSchema({ ...schema, steps: schema.steps.map((item) => (item.id === next.id ? next : item)) as FormSchema['steps'] });

  const inspector = useRef<HTMLDivElement>(null);
  const selectQuestion = (id: string) => {
    setSelected(id);
    // In the single-column layout the editor follows the entire question list.
    if (window.matchMedia?.('(width < 64rem)').matches) {
      requestAnimationFrame(() => {
        inspector.current?.focus({ preventScroll: true });
        inspector.current?.scrollIntoView({ block: 'start' });
      });
    }
  };

  const insertAfterSelected = (next: Step) => {
    const at = schema.steps.findIndex((item) => item.id === selected);
    const steps = at >= 0 ? [...schema.steps.slice(0, at + 1), next, ...schema.steps.slice(at + 1)] : [...schema.steps, next];
    setSchema({ ...schema, steps: steps as FormSchema['steps'] });
    selectQuestion(next.id);
  };

  const add = (type: string) => insertAfterSelected(makeStep(type as Step['type'], schema.steps, controller.reservedKeys()));

  const remove = (target: Step) => {
    if (schema.steps.length <= 1) return;
    confirm(sprintf(__('Delete “%s”? Rules that use it are removed, and emails that depend on it are switched off. You can undo this.'), target.label || target.key),
      () => edit((value) => removeField(value, target.id)), { label: __('Delete field'), destructive: true });
  };

  const publish = async () => {
    try {
      await controller.publish();
      setPublishing(false);
      toast.success(__('Published. Visitors now get this version.'));
    } catch (failure) {
      // The fields to fix are on the page behind the dialog.
      if (controller.state.issues.length) setPublishing(false);
      toast.error(failureText(failure));
    }
  };

  const saveState = state.saving ? __('Saving…')
    : dirty && (state.error || problems.length) ? __('Not saved')
      : dirty ? __('Unsaved changes')
        : draft.savedAt ? sprintf(__('Saved %s'), formatTime(draft.savedAt))
          : __('Saved');

  return (
    <BuilderState value={{ problems, readOnly: locked }}>
    <div className="chatflow-page cf:flex cf:flex-col cf:gap-6">
      <Head title={form.title || __('Untitled form')} />
      {confirmDialog}

      <PageHeader
        title={form.title || __('Untitled form')}
        back={{ href: urls.forms(), label: __('Forms') }}
        menu={[
          ...(form.slug && form.version > 0 && api.config.fullpageBase
            ? [{ label: __('Open live form'), icon: <ExternalLink />, href: `${api.config.siteUrl ?? '/'}${api.config.fullpageBase}/${form.slug}/`, external: true }]
            : []),
          { label: __('Submissions'), href: urls.submissions({ formId: form.id }) },
        ]}
        actions={(
          <>
            <Button variant="ghost" size="icon" aria-label={__('Undo')} disabled={!state.history.length || state.saving || locked} onClick={() => controller.undo()}><Undo2 /></Button>
            <Button variant="ghost" size="icon" aria-label={__('Redo')} disabled={!state.future.length || state.saving || locked} onClick={() => controller.redo()}><Redo2 /></Button>
          </>
        )}
        primary={<Button onClick={() => setPublishing(true)} disabled={Boolean(state.conflict) || locked}>{__('Publish')}</Button>}
      >
        <Badge variant="outline" role="status">{saveState}</Badge>
        {form.version > 0 ? <Badge variant="success">{__('Live')}</Badge> : <Badge variant="secondary">{__('Not published')}</Badge>}
        {unpublished && <Badge variant="warning">{__('Unpublished changes')}</Badge>}
      </PageHeader>

      <Notices draft={draft} onShow={showProblem} />

      <div className="cf:grid cf:max-w-xl cf:grid-cols-[auto_minmax(0,1fr)] cf:items-center cf:gap-3">
        <Label htmlFor="cf-form-title">{__('Form name')} <span aria-hidden="true" className="cf:text-destructive">*</span></Label>
        <Marked path="title">
          {(field) => (
            <Input id="cf-form-title" value={form.title} maxLength={500} aria-required="true" disabled={locked} {...field}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => edit((value) => ({ ...value, title: event.target.value }))} />
          )}
        </Marked>
      </div>

      <Tabs {...tabs}>
        <TabsList className="cf:h-auto! cf:flex-wrap cf:justify-start! cf:gap-y-1 cf:*:min-h-8">
          {(['build', 'endings', 'logic', 'design', 'settings', 'emails'] as Tab[]).map((name) => (
            <TabsTrigger key={name} value={name}>{tabLabel(name)}<ProblemMark on={(problem) => problem.tab === name} /></TabsTrigger>
          ))}
          <TabsTrigger value="share">{__('Share')}</TabsTrigger>
          <TabsTrigger value="preview">{__('Preview')}</TabsTrigger>
        </TabsList>

        <TabsContent value="build" className="cf:mt-4">
          {form.settings.purpose && <>
            <Card>
              <CardContent className="cf:space-y-3 cf:wrap-anywhere">
                <div className="cf:flex cf:flex-wrap cf:items-center cf:justify-between cf:gap-2">
                  <span className="cf:text-sm cf:text-muted-foreground">{opening.title}</span>
                  <Button variant="outline" size="sm" onClick={() => { setRevealOpening(true); tabs.onValueChange('settings'); }}>{opening.edit}</Button>
                </div>
                <h2 className="cf:text-base cf:font-medium">{form.settings.purpose.question}</h2>
                <div className="cf:grid cf:grid-cols-2 cf:gap-3 cf:text-sm cf:text-muted-foreground">
                  <span>{opening.answer}</span><span>{opening.destination}</span>
                </div>
                {opening.warning ? <div role="alert">{opening.warning} <Button variant="outline" size="sm" onClick={opening.retry}>{__('Try again')}</Button></div> :
                  <dl className="cf:divide-y cf:border-t cf:text-sm">
                    {opening.routes?.map(({ answer, destination }, i) => (
                      <div key={i} className="cf:grid cf:grid-cols-2 cf:items-center cf:gap-3 cf:py-2">
                        <dt>{answer}</dt>
                        <dd className="cf:flex cf:items-center cf:gap-2 cf:font-medium"><ArrowRight aria-hidden="true" className="cf:size-4 cf:shrink-0 cf:text-muted-foreground" />{destination}</dd>
                      </div>
                    ))}
                  </dl>}
              </CardContent>
            </Card>
            <div className="cf:my-4 cf:space-y-1">
              <Button variant="ghost" aria-expanded={opening.expanded} onClick={() => opening.setExpanded(!opening.expanded)}>
                <ChevronDown className={opening.expanded ? 'cf:rotate-180' : ''} />{opening.toggle}
                <ProblemMark on={problem => problem.tab === 'build'} />
              </Button>
              <p className="cf:text-sm cf:text-muted-foreground">{opening.help}</p>
            </div>
          </>}
          <div className={form.settings.purpose && !opening.expanded ? 'cf:hidden' : 'cf:grid cf:grid-cols-1 cf:gap-6 cf:lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]'}>
            <div className="cf:flex cf:flex-col cf:gap-3">
              <div className="cf:flex cf:items-center cf:justify-between">
                <h2 className="cf:text-sm cf:font-medium">{sprintf(__('Conversation · %d fields'), schema.steps.length)}</h2>
                <AddField available={api.config.features.fieldTypes} disabled={locked || schema.steps.length >= MAX_STEPS} onAdd={add} />
              </div>
              <SortableList items={schema.steps} disabled={locked} getId={(item: Step) => item.id} getLabel={(item: Step) => item.label || item.key}
                onReorder={(steps: Step[]) => setSchema({ ...schema, steps: steps as FormSchema['steps'] })}>
                {(item: Step, { handle, index }) => (
                  <div className={`cf:flex cf:items-center cf:gap-2 cf:border-l-2 cf:p-2 ${item.id === selected ? 'cf:border-primary cf:bg-muted' : 'cf:border-transparent cf:hover:bg-muted/60'}`}>
                    <SortableHandle {...handle} label={sprintf(__('Move %s'), item.label || item.key)} />
                    <button type="button" data-step-id={item.id} aria-pressed={item.id === selected} onClick={() => selectQuestion(item.id)}
                      className="cf:flex cf:min-w-0 cf:flex-1 cf:flex-col cf:items-start cf:text-left">
                      <span className="cf:flex cf:w-full cf:items-center cf:gap-2">
                        <span className="cf:text-xs cf:text-muted-foreground cf:tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                        <span className="cf:truncate cf:font-medium">{item.label || item.key}</span>
                        <ProblemMark on={(problem) => problem.stepId === item.id} />
                      </span>
                      <span className="cf:text-xs cf:text-muted-foreground">
                        {fieldTypeLabel(item.type)}{item.required ? ` · ${__('Required')}` : ''}{item.hiddenByDefault ? ` · ${__('Hidden')}` : ''}{item.showIf ? ` · ${__('Only if…')}` : ''}
                      </span>
                    </button>
                  </div>
                )}
              </SortableList>
            </div>

            <div ref={inspector} tabIndex={-1} className="cf:min-w-0 cf:scroll-mt-20 cf:space-y-2">
              {step && <Button className="cf:lg:hidden" variant="outline" size="sm"
                onClick={() => document.querySelector<HTMLButtonElement>('[data-step-id][aria-pressed="true"]')?.focus()}>
                {__('Back to questions')}
              </Button>}
              {step ? (
                <Inspector
                  key={step.id}
                  step={step}
                  schema={schema}
                  reservedValues={controller.reservedOptionValues(step.id)}
                  onChange={setStep}
                  onRenameKey={(key) => edit((value) => renameStepKey(value, step.id, key))}
                  onRenameOption={(optionId, value) => edit((current) => renameOptionValue(current, step.id, optionId, value))}
                  actions={(
                    <div className="cf:flex cf:gap-1">
                      <Button variant="ghost" size="icon" className="cf:size-8" aria-label={sprintf(__('Duplicate “%s”'), step.label || step.key)} disabled={schema.steps.length >= MAX_STEPS}
                        onClick={() => insertAfterSelected(duplicateStep(step, schema.steps, controller.reservedKeys()))}><Copy /></Button>
                      <Button variant="ghost" size="icon" className="cf:size-8 cf:text-destructive" aria-label={sprintf(__('Delete “%s”'), step.label || step.key)} disabled={schema.steps.length <= 1}
                        onClick={() => remove(step)}><Trash2 /></Button>
                    </div>
                  )}
                />
              ) : <Card><CardContent className="cf:text-muted-foreground">{__('Add a field to start.')}</CardContent></Card>}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="endings" className="cf:mt-4">
          <Editable><Endings form={form} siteUrl={api.config.siteUrl} onChange={(next) => edit(() => next)} /></Editable>
        </TabsContent>

        <TabsContent value="design" className="cf:mt-4">
          <div className="cf:grid cf:grid-cols-[minmax(0,1fr)] cf:gap-6 cf:xl:grid-cols-[minmax(0,1fr)_26rem]">
            <CollapsibleCardGroup className="cf:gap-6">
              <Editable><PalettePicker form={form} onChange={(next) => edit(() => next)} /></Editable>
              <SettingSections form={form} group="design" defaults={api.config.defaults} languages={api.config.languages} locale={api.config.locale} onChange={(next) => edit(() => next)} />
            </CollapsibleCardGroup>
            <div className="cf:xl:sticky cf:xl:top-4 cf:xl:self-start"><ChatPreview form={form} config={api.config} /></div>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="cf:mt-4">
          <CollapsibleCardGroup className="cf:gap-6">
            <Editable><PurposeSettings reveal={revealOpening} form={form} api={api} onChange={(next) => edit(() => next)} /></Editable>
            {(['general', 'privacy', 'spam'] as const).map((group) => (
              <SettingSections key={group} form={form} group={group} defaults={api.config.defaults} languages={api.config.languages} locale={api.config.locale} timezone={api.config.timezone} onChange={(next) => edit(() => next)} />
            ))}
            <Wording form={form} locale={api.config.locale} onChange={(next) => edit(() => next)} />
          </CollapsibleCardGroup>
        </TabsContent>

        <TabsContent value="emails" className="cf:mt-4">
          <Editable><Notifications api={api} form={form} siteEmails={siteEmails} onChange={(next) => edit(() => next)} save={() => controller.save()} /></Editable>
        </TabsContent>

        <TabsContent value="share" className="cf:mt-4">
          <SharePanel form={form} config={api.config} />
        </TabsContent>

        <TabsContent value="preview" className="cf:mt-4">
          <div className="cf:mx-auto cf:w-full cf:max-w-3xl"><ChatPreview form={form} config={api.config} height={680} /></div>
        </TabsContent>

        <TabsContent value="logic" className="cf:mt-4">
          <LogicPanel form={form} onChange={(next) => edit(() => next)} onOpenStep={(id) => { opening.setExpanded(true); setSelected(id); tabs.onValueChange('build'); }} />
        </TabsContent>
      </Tabs>

      <Dialog open={publishing} onOpenChange={setPublishing}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{form.version > 0 ? __('Publish a new version?') : __('Publish this form?')}</DialogTitle>
            <DialogDescription>
              {form.version > 0
                ? __('Visitors who start the form from now on get the new version. Conversations in progress keep the one they started with.')
                : __('The form becomes available to visitors. Later edits stay in the draft until you publish again.')}
            </DialogDescription>
          </DialogHeader>
          {form.version > 0 && (
            changes.length ? (
              <ul className="cf:list-disc cf:pl-5 cf:text-sm">{changes.map((change) => <li key={change}>{change}</li>)}</ul>
            ) : <p className="cf:text-sm cf:text-muted-foreground">{__('Nothing changed since the live version.')}</p>
          )}
          {checks.length > 0 && (
            <div role="status" className="cf:rounded-lg cf:border cf:border-amber-500/40 cf:bg-amber-500/10 cf:p-3 cf:text-sm">
              <p className="cf:font-medium">{__('Check before you publish')}</p>
              <ul className="cf:mt-1 cf:list-disc cf:pl-5">{checks.map((check) => <li key={check.text}>{check.text}</li>)}</ul>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setPublishing(false)}>{__('Cancel')}</Button>
            <Button onClick={() => void publish()} disabled={state.saving || locked}>{state.saving ? __('Publishing…') : form.version > 0 ? __('Publish new version') : __('Publish')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
    </BuilderState>
  );
}

/** Field types to add, grouped as in the palette; the new field goes after the selected one. */
function AddField({ available, disabled, onAdd }: { available: string[]; disabled: boolean; onAdd: (type: string) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" disabled={disabled}><Plus /> {__('Add a field')}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="cf:max-h-96 cf:overflow-y-auto">
        {paletteGroups(available).map((group, index) => (
          <div key={group.label}>
            {index > 0 && <DropdownMenuSeparator />}
            <DropdownMenuLabel>{group.label}</DropdownMenuLabel>
            {group.types.map((type) => <DropdownMenuItem key={type} onSelect={() => onAdd(type)}>{fieldTypeLabel(type)}</DropdownMenuItem>)}
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** The edit lock, a revision conflict, the fields a save was refused for, and other save problems, each with its way out. */
function Notices({ draft, onShow }: { draft: ReturnType<typeof useDraft>; onShow: (problem: Problem) => void }) {
  const { controller, state, problems } = draft;
  // First: while someone else has the form, nothing else can be solved.
  if (draft.locked) {
    return (
      <Banner tone="warning" title={__('Another admin is editing this form')}
        text={__('You can look around, but not change anything yet. What you typed before is kept. Once they close the form, you can edit it here, usually within seconds.')} />
    );
  }
  if (state.conflict) {
    return (
      <Banner tone="error" title={__('Someone else saved this form')}
        text={__('Your edits are kept here but not saved. Load their version (your edits are lost), or keep yours and save over it.')}>
        <Button variant="outline" size="sm" onClick={() => void controller.reload()}>{__('Load their version')}</Button>
        <Button size="sm" onClick={() => void controller.rebaseLocal().then(() => draft.saveNow())}>{__('Keep mine')}</Button>
      </Banner>
    );
  }
  if (problems.length) {
    return (
      <Banner tone="error" title={draft.dirty ? __('The draft was not saved') : __('The form was not published')} text={__('Check the marked fields. What you typed is kept.')}>
        <ul className="cf:w-full cf:list-disc cf:pl-5 cf:text-sm">
          {problems.slice(0, 10).map((problem, index) => (
            <li key={index}>
              <button type="button" className="cf:text-left cf:font-medium cf:underline cf:underline-offset-4" onClick={() => onShow(problem)}>{problem.where || __('Form')}</button>: {problem.text}
            </li>
          ))}
        </ul>
      </Banner>
    );
  }
  // Refused values that were changed meanwhile need nothing: the draft is saved again.
  if (state.error && !state.issues.length) {
    return (
      <Banner tone="error" title={__('The draft was not saved')} text={state.error}>
        <Button variant="outline" size="sm" onClick={() => draft.saveNow()}>{__('Try again')}</Button>
      </Banner>
    );
  }
  return null;
}

function Banner({ tone, title, text, children }: { tone: 'error' | 'warning'; title: string; text: string; children?: React.ReactNode }) {
  return (
    <div role="alert" className={`cf:flex cf:flex-wrap cf:items-center cf:gap-3 cf:rounded-lg cf:border cf:p-3 cf:text-sm ${tone === 'error' ? 'cf:border-destructive cf:text-destructive' : 'cf:border-amber-500/40 cf:bg-amber-500/10'}`}>
      <div className="cf:min-w-0 cf:flex-1">
        <p className="cf:font-medium">{title}</p>
        <p className="cf:text-sm">{text}</p>
      </div>
      {children}
    </div>
  );
}
