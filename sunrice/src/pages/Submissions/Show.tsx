import { useCallback, useEffect, useRef, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import {
  Badge, Button, Card, CardContent, CardHeader, CardTitle, CollapsibleCard, Label, PageHeader, Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
  Skeleton, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Tabs, TabsContent, TabsList, TabsTrigger, Textarea, toast,
  useBreadcrumbs, useConfirm,
} from '@imajiner/admin-sdk/ui';
import { Copy, Mail, Printer, RefreshCw, Star, Trash2 } from 'lucide-react';
import type { AnswerMap } from '@chatflow/shared/contracts';
import { interpolate } from '@chatflow/shared/logic/index';
import { statusWarning, displayValue, retryable, statuses, statusLabel, type Status, type SubmissionDetail } from '@chatflow/submissions/model';
import { can, errorMessage, useAdminApi, type AdminConfig } from '@/lib/api';
import { deliveryName, deliveryProblem, deliveryStatus, historyText, type Delivery } from '@/lib/deliveries';
import { answerText, formatDateTime, formatDuration, formatPercent, optionLabels, responseLabel } from '@/lib/format';
import { __, sprintf } from '@/lib/i18n';
import { statusTone } from '@/lib/status';
import { urls, usePageTab } from '@/lib/urls';
import { downloadUpload, uploadIds } from '@chatflow/submissions/downloads';
import { visitorDetails } from '@/lib/visitorDetails';

interface Activity {
  deliveries: Delivery[];
  items: { id: number; type: string; body: string; created_at: string }[];
  page: number;
  perPage: number;
}

type Changes = { isRead?: boolean; isStarred?: boolean; status?: Status; note?: string };

export default function SubmissionShow({ submissionId, config }: { submissionId: number; config: AdminConfig }) {
  const tabs = usePageTab('answers', ['conversation', 'details', 'activity']);
  const api = useAdminApi(config);
  const [confirm, confirmDialog] = useConfirm();
  const [detail, setDetail] = useState<SubmissionDetail | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const canEdit = can(config, 'edit_submissions');
  const back = new URLSearchParams(window.location.search).get('back') ?? '';
  const inbox = urls.submissions() + (back ? `?${back}` : '');
  const title = detail ? `${detail.form?.title.trim() || __('Submission')} · ${responseLabel(detail.id)}` : responseLabel(submissionId);
  useBreadcrumbs([{ label: __('Submissions'), href: inbox }, { label: responseLabel(submissionId) }]);

  const load = useCallback(() => api.request<SubmissionDetail>(`admin/submissions/${submissionId}`)
    .then((result) => { setDetail(result); setError(''); })
    .catch((failure) => setError(errorMessage(failure))), [api, submissionId]);
  useEffect(() => { void load(); }, [load]);

  const update = async (changes: Changes, done?: string): Promise<boolean> => {
    setBusy(true);
    try {
      await api.request(`admin/submissions/${submissionId}`, 'PATCH', changes);
      await load();
      if (done) toast.success(done);
      return true;
    } catch (failure) {
      toast.error(errorMessage(failure));
      return false;
    } finally {
      setBusy(false);
    }
  };

  const changeStatus = (status: Status) => {
    if (!detail || status === detail.status) return;
    if (status === 'trash') return trash();
    const warning = statusWarning(status);
    confirm(warning ?? sprintf(__('Change the status to “%s”? You can change it back.'), statusLabel(status)),
      () => update({ status }, __('Status changed.')), { label: __('Change status'), destructive: !!warning });
  };

  const resend = () => confirm(__('Send this submission’s emails again? Your team and the visitor get them once more.'), async () => {
    try {
      await api.request(`admin/submissions/${submissionId}/resend`, 'POST', { requestId: crypto.randomUUID() });
      toast.success(__('The emails are on their way.'));
    } catch (failure) {
      toast.error(errorMessage(failure));
    }
    return true;
  }, { label: __('Send again') });

  const trash = () => confirm(sprintf(__('Move %s to the trash? You can restore it.'), responseLabel(submissionId)), async () => {
    try {
      await api.request(`admin/submissions/${submissionId}`, 'DELETE');
      toast.success(__('Moved to the trash.'));
      router.visit(inbox);
    } catch (failure) {
      toast.error(errorMessage(failure));
    }
    return true;
  }, { label: __('Move to trash'), destructive: true });

  const copy = async (text: string, done: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(done);
    } catch {
      toast.error(__('Could not copy to the clipboard.'));
    }
  };

  if (!detail) {
    return (
      <div className="chatflow-page cf:flex cf:flex-col cf:gap-6">
        <Head title={title} />
        <PageHeader title={title} back={{ href: inbox, label: __('Submissions') }} />
        {error ? <p className="cf:text-sm cf:text-destructive" role="alert">{error}</p> : <Skeleton className="cf:h-64 cf:w-full" />}
      </div>
    );
  }

  const steps = detail.form?.schema.steps ?? [];
  const answered = steps.filter((step) => detail.visited.includes(step.id) && Object.prototype.hasOwnProperty.call(detail.answers, step.key));
  const visitor = visitorDetails(detail.meta as Record<string, unknown>);
  const notes = detail.notes.filter((item) => item.kind === 'note');

  return (
    <div className="chatflow-page cf:flex cf:flex-col cf:gap-6">
      <Head title={title} />
      {confirmDialog}
      <PageHeader
        title={title}
        description={[
          formatDateTime(detail.createdAt),
          detail.durationMs > 0 && sprintf(__('Took %s'), formatDuration(detail.durationMs)),
          detail.progress < 100 && sprintf(__('%s answered'), formatPercent(detail.progress)),
        ].filter(Boolean).join(' · ')}
        back={{ href: inbox, label: __('Submissions') }}
        menu={[
          { label: __('Print'), icon: <Printer />, onSelect: () => window.print() },
          { label: __('Copy response ID'), icon: <Copy />, onSelect: () => void copy(detail.uuid, __('Response ID copied.')) },
          ...(canEdit && detail.status === 'completed' ? [{ label: __('Resend emails'), icon: <Mail />, onSelect: resend }] : []),
          ...(can(config, 'delete_submissions') && detail.status !== 'trash' ? [{ label: __('Move to trash'), icon: <Trash2 />, destructive: true, onSelect: trash }] : []),
        ]}
        actions={canEdit && (
          <>
            <Button variant="outline" disabled={busy} onClick={() => void update({ isRead: !detail.isRead })}>
              {detail.isRead ? __('Mark unread') : __('Mark read')}
            </Button>
            <Button variant="outline" disabled={busy} aria-pressed={detail.isStarred} onClick={() => void update({ isStarred: !detail.isStarred })}>
              <Star className={detail.isStarred ? 'cf:fill-current cf:text-amber-500' : undefined} /> {detail.isStarred ? __('Starred') : __('Star')}
            </Button>
          </>
        )}
      >
        <Badge variant={statusTone(detail.status)}>{statusLabel(detail.status)}</Badge>
      </PageHeader>

      {!detail.form && <p className="cf:text-sm cf:text-muted-foreground">{__('The form as it was when this was answered is no longer available; the answers have no questions beside them.')}</p>}

      <div className="cf:grid cf:grid-cols-1 cf:gap-6 cf:xl:grid-cols-[minmax(0,1fr)_20rem]">
        <Tabs {...tabs} className="cf:min-w-0">
          <TabsList className="cf:h-auto! cf:flex-wrap cf:justify-start! cf:gap-y-1 cf:*:min-h-8">
            <TabsTrigger value="answers">{__('Answers')}</TabsTrigger>
            <TabsTrigger value="conversation">{__('Conversation')}</TabsTrigger>
            <TabsTrigger value="details">{__('Details')}</TabsTrigger>
            <TabsTrigger value="activity">{__('Emails')}</TabsTrigger>
          </TabsList>

          <TabsContent value="answers">
            <Card>
              <CardContent>
                <dl className="cf:divide-y cf:divide-border">
                  {(detail.form ? answered.map((step) => [step.id, step.label || step.key, detail.answers[step.key], optionLabels(step)] as const)
                    : Object.entries(detail.answers).map(([key, value]) => [key, key, value, undefined] as const)).map(([key, question, answer, options]) => (
                    <div key={key} className="cf:grid cf:gap-1 cf:py-3 cf:sm:grid-cols-[minmax(0,14rem)_1fr] cf:sm:gap-4">
                      <dt className="cf:text-sm cf:text-muted-foreground">{question}</dt>
                      <dd className="cf:whitespace-pre-wrap cf:break-words">{steps.some(step => step.id === key && step.type === 'file_upload')
                        ? uploadIds(answer).map(id => <Button key={id} variant="outline" disabled={busy} onClick={async () => {
                          setBusy(true);
                          try { await downloadUpload(api, id); } catch (error) { toast.error(errorMessage(error)); } finally { setBusy(false); }
                        }}>{__('Download attached file')}</Button>)
                        : answerText(answer, displayValue, options) || '—'}</dd>
                    </div>
                  ))}
                  {!Object.keys(detail.answers).length && <p className="cf:py-3 cf:text-muted-foreground">{__('No answers yet.')}</p>}
                </dl>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="conversation">
            <Card>
              <CardContent>
                <ol className="cf:flex cf:flex-col cf:gap-3">
                  {detail.visited.map((stepId) => {
                    const step = steps.find((item) => item.id === stepId);
                    if (!step) return null;
                    return (
                      <li key={stepId} className="cf:flex cf:flex-col cf:gap-2">
                        {step.messages.map((message, index) => (
                          <p key={index} className="cf:max-w-[80%] cf:self-start cf:rounded-lg cf:bg-muted cf:px-3 cf:py-2 cf:text-sm">
                            {interpolate(message, detail.answers as AnswerMap, detail.meta as AnswerMap)}
                          </p>
                        ))}
                        {Object.prototype.hasOwnProperty.call(detail.answers, step.key) && (
                          <p className="cf:max-w-[80%] cf:self-end cf:rounded-lg cf:bg-primary cf:px-3 cf:py-2 cf:text-sm cf:text-primary-foreground">
                            {step.type === 'file_upload' ? __('File upload') : answerText(detail.answers[step.key], displayValue, optionLabels(step)) || __('Skipped')}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="details" className="cf:flex cf:flex-col cf:gap-6">
            <Card>
              <CardContent className="cf:flex cf:flex-col cf:gap-4">
                <Section title={__('Visitor')}>
                  {visitor.length ? (
                    <dl className="cf:divide-y cf:divide-border cf:text-sm">
                      {visitor.map(({ label, value }) => (
                        <div key={label} className="cf:grid cf:gap-1 cf:py-2 cf:sm:grid-cols-[minmax(0,12rem)_1fr] cf:sm:gap-4">
                          <dt className="cf:text-muted-foreground">{label}</dt>
                          <dd className="cf:whitespace-pre-wrap cf:break-words cf:min-w-0">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : <p className="cf:text-sm cf:text-muted-foreground">{__('Nothing was stored: tracking details are off for this form, or the visitor’s browser asks not to be tracked or they did not consent.')}</p>}
                </Section>
                <Section title={__('Consent')}><Consent entries={detail.consent} /></Section>
              </CardContent>
            </Card>
            <CollapsibleCard title={__('For developers')} defaultOpen={false}>
              <dl className="cf:grid cf:grid-cols-[auto_1fr] cf:gap-x-4 cf:gap-y-1 cf:overflow-x-auto cf:text-sm">
                <DeveloperRow label={__('Response ID')} value={detail.uuid} />
                <DeveloperRow label={__('Form version')} value={String(detail.formVersion)} />
                {steps.filter((step) => step.key).map((step) => <DeveloperRow key={step.id} label={sprintf(__('Key of “%s”'), step.label || step.key)} value={step.key} />)}
              </dl>
            </CollapsibleCard>
          </TabsContent>

          <TabsContent value="activity" className="cf:flex cf:flex-col cf:gap-6">
            <EmailActivity api={api} id={submissionId} subjects={detail.form?.emailSubjects} canRetry={canEdit} />
          </TabsContent>
        </Tabs>

        <aside className="cf:flex cf:flex-col cf:gap-6">
          {canEdit && (
            <Card>
              <CardHeader><CardTitle>{__('Status')}</CardTitle></CardHeader>
              <CardContent>
                <Select value={detail.status} onValueChange={(value: string) => changeStatus(value as Status)} disabled={busy}>
                  <SelectTrigger aria-label={__('Status')}><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {statuses.filter((status) => status !== 'trash' || status === detail.status || can(config, 'delete_submissions'))
                      .map((status) => <SelectItem key={status} value={status}>{statusLabel(status)}</SelectItem>)}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          )}
          <Card>
            <CardHeader><CardTitle>{__('Notes')}</CardTitle></CardHeader>
            <CardContent className="cf:flex cf:flex-col cf:gap-3">
              {notes.length ? (
                <ul className="cf:flex cf:flex-col cf:gap-3">
                  {notes.map((item) => (
                    <li key={item.id} className="cf:text-sm">
                      <p className="cf:whitespace-pre-wrap">{item.message}</p>
                      <time className="cf:text-xs cf:text-muted-foreground" dateTime={item.createdAt}>{formatDateTime(item.createdAt)}</time>
                    </li>
                  ))}
                </ul>
              ) : <p className="cf:text-sm cf:text-muted-foreground">{__('No notes yet.')}</p>}
              {canEdit && (
                <>
                  <div className="cf:flex cf:flex-col cf:gap-1.5">
                    <Label htmlFor="cf-note">{__('Add a private note')}</Label>
                    <Textarea id="cf-note" value={note} rows={3} onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => setNote(event.target.value)} />
                  </div>
                  <Button variant="outline" disabled={busy || !note.trim()} onClick={async () => { if (await update({ note }, __('Note added.'))) setNote(''); }}>
                    {__('Add note')}
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="cf:flex cf:flex-col cf:gap-2">
      <h3 className="cf:text-sm cf:font-medium">{title}</h3>
      {children}
    </section>
  );
}

function DeveloperRow({ label, value }: { label: string; value: string }) {
  return <div className="cf:contents"><dt className="cf:text-muted-foreground">{label}</dt><dd className="cf:font-mono">{value}</dd></div>;
}

/** What the visitor agreed to, in the words they saw, and when. */
function Consent({ entries }: { entries: unknown }) {
  const given = (Array.isArray(entries) ? entries : []) as { text?: string; acceptedAt?: string }[];
  if (!given.length) return <p className="cf:text-sm cf:text-muted-foreground">{__('The visitor was not asked for consent, or did not give it.')}</p>;
  return (
    <ul className="cf:flex cf:flex-col cf:gap-3 cf:text-sm">
      {given.map((entry, index) => (
        <li key={index}>
          <p className="cf:whitespace-pre-wrap">{entry.text}</p>
          <p className="cf:text-xs cf:text-muted-foreground">{sprintf(__('Agreed on %s'), formatDateTime(entry.acceptedAt))}</p>
        </li>
      ))}
    </ul>
  );
}

/** The submission's email deliveries (with Retry) and their history, newest first. */
function EmailActivity({ api, id, subjects, canRetry }: { api: ReturnType<typeof useAdminApi>; id: number; subjects?: Record<string, string>; canRetry: boolean }) {
  const [activity, setActivity] = useState<Activity | null>(null);
  const [page, setPage] = useState(1);
  const [busy, setBusy] = useState(false);
  const latest = useRef(0);

  const load = useCallback((wanted: number) => {
    const request = ++latest.current;
    setBusy(true);
    return api.request<Activity>(`admin/submissions/${id}/activity?page=${wanted}&perPage=50`)
      .then((result) => { if (request === latest.current) { setActivity(result); setPage(result.page); } })
      .catch((failure) => request === latest.current && toast.error(errorMessage(failure)))
      .finally(() => request === latest.current && setBusy(false));
  }, [api, id]);
  useEffect(() => { void load(1); }, [load]);

  const retry = async (deliveryId: number) => {
    try {
      await api.request(`admin/submissions/${id}/retry`, 'POST', { deliveryId });
      toast.success(__('The email is on its way.'));
      await load(page);
    } catch (failure) {
      toast.error(errorMessage(failure));
    }
  };

  const more = Boolean(activity && (activity.items.length >= activity.perPage || activity.deliveries.length >= activity.perPage));

  return (
    <>
    <Card>
      <CardHeader className="cf:flex cf:flex-row cf:items-center cf:justify-between">
        <CardTitle>{__('Email deliveries')}</CardTitle>
        <Button variant="ghost" size="sm" disabled={busy} onClick={() => void load(page)}><RefreshCw /> {__('Refresh')}</Button>
      </CardHeader>
      <CardContent className="cf:flex cf:flex-col cf:gap-4">
        {activity && !activity.deliveries.length && <p className="cf:text-sm cf:text-muted-foreground">{__('No emails for this submission.')}</p>}
        {activity && activity.deliveries.length > 0 && (
          <Table className="sunrice-resource-table" role="table">
            <TableHeader role="rowgroup">
              <TableRow role="row">
                <TableHead role="columnheader">{__('Email')}</TableHead>
                <TableHead role="columnheader">{__('Status')}</TableHead>
                <TableHead role="columnheader">{__('Attempts')}</TableHead>
                <TableHead role="columnheader">{__('Date')}</TableHead>
                {canRetry && <TableHead role="columnheader" className="cf:w-px"><span className="cf:sr-only">{__('Actions')}</span></TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody role="rowgroup">
              {activity.deliveries.map((delivery) => {
                const status = deliveryStatus(delivery);
                const problem = deliveryProblem(delivery.last_error);
                return (
                  <TableRow key={delivery.id} role="row">
                    <TableCell role="cell" data-col="title"><div className="cf:max-w-80 cf:whitespace-normal">{deliveryName(delivery, subjects)}</div></TableCell>
                    <TableCell role="cell" data-col="field" data-label={__('Status')}>
                      <div>
                        <Badge variant={status.tone}>{status.label}</Badge>
                        {problem && <p className="cf:mt-1 cf:text-xs cf:whitespace-normal cf:text-muted-foreground">{problem}</p>}
                      </div>
                    </TableCell>
                    <TableCell role="cell" data-col="field" data-label={__('Attempts')} className="cf:tabular-nums">{delivery.attempts}</TableCell>
                    <TableCell role="cell" data-col="field" data-label={__('Date')} className="cf:whitespace-nowrap">{formatDateTime(delivery.created_at)}</TableCell>
                    {canRetry && (
                      <TableCell role="cell" data-col="trash-actions">
                        <Button variant="outline" size="sm" disabled={busy || !retryable(delivery)} onClick={() => void retry(delivery.id)}>
                          {delivery.status === 'sent' ? __('Send again') : __('Try again')}
                        </Button>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
        {activity && activity.items.length > 0 && (
          <ul className="cf:flex cf:flex-col cf:gap-2 cf:text-sm">
            {activity.items.map((item) => (
              <li key={item.id}>
                <time className="cf:text-muted-foreground" dateTime={item.created_at}>{formatDateTime(item.created_at)}</time> · {historyText(item.body, activity.deliveries, subjects)}
              </li>
            ))}
          </ul>
        )}
        {(page > 1 || more) && (
          <div className="cf:flex cf:gap-2">
            <Button variant="outline" size="sm" disabled={busy || page <= 1} onClick={() => void load(page - 1)}>{__('Previous page')}</Button>
            <Button variant="outline" size="sm" disabled={busy || !more} onClick={() => void load(page + 1)}>{__('Next page')}</Button>
          </div>
        )}
      </CardContent>
    </Card>
    {activity && activity.deliveries.length > 0 && (
      <CollapsibleCard title={__('For developers')} defaultOpen={false}>
        <ul className="cf:flex cf:flex-col cf:gap-1 cf:overflow-x-auto cf:font-mono cf:text-sm cf:whitespace-nowrap">
          {activity.deliveries.map((delivery) => (
            <li key={delivery.id}>{['#' + delivery.id, delivery.channel, delivery.destination_id, delivery.status, delivery.last_error].filter(Boolean).join(' · ')}</li>
          ))}
        </ul>
      </CollapsibleCard>
    )}
    </>
  );
}
