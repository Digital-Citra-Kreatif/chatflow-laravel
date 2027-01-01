import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import {
  Badge, Button, Card, Checkbox, DatePicker, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
  Input, Label, ListFooter, NothingMatches, PageHeader, Popover, PopoverContent, PopoverTrigger, SearchInput, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Skeleton,
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Tabs, TabsList, TabsTrigger,
  TrashBanner, TrashTitle, toast, useBreadcrumbs, useConfirm,
} from '@imajiner/admin-sdk/ui';
import { Download, ListFilter, RotateCcw, Star, Trash2, X } from 'lucide-react';
import { answerOperators, bulkSpamWarning, displayValue, operatorLabel, statusLabel, type SubmissionDTO } from '@chatflow/submissions/model';
import { ExportDialog } from '@/components/submissions/ExportDialog';
import { FormPicker } from '@/components/submissions/FormPicker';
import { can, errorMessage, useAdminApi, type AdminConfig } from '@/lib/api';
import { answerText, formatDateTime, formatPercent, responseLabel } from '@/lib/format';
import { __, sprintf } from '@/lib/i18n';
import { answerColumnKeys, inboxQueryString, isFiltered, parseInboxQuery, PER_PAGE_OPTIONS, type Filters, type InboxQuery, type Status } from '@/lib/inbox';
import { statusTone } from '@/lib/status';
import { urls } from '@/lib/urls';

interface SubmissionPage {
  items: SubmissionDTO[];
  total: number;
  page: number;
  perPage: number;
  /** Frozen form title and field labels by "formId:version". */
  forms: Record<string, { title: string; labels: Record<string, string>; options?: Record<string, Record<string, string>> }>;
}

type BulkChange = { isRead?: boolean; isStarred?: boolean; status?: Status | 'restore' };

/** The trash has a page of its own. */
const TABS: Status[] = ['completed', 'partial', 'abandoned', 'spam'];

export default function SubmissionsIndex({ config }: { config: AdminConfig }) {
  useBreadcrumbs([{ label: __('Submissions') }]);
  const api = useAdminApi(config);
  const [confirm, confirmDialog] = useConfirm();
  const [query, setQuery] = useState<InboxQuery>(() => parseInboxQuery(window.location.search));
  const [list, setList] = useState<SubmissionPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<number[]>([]);
  const [revision, setRevision] = useState(0);
  const [formTitle, setFormTitle] = useState<string | undefined>();
  const [exporting, setExporting] = useState(false);
  const { filters } = query;
  const canEdit = can(config, 'edit_submissions');
  const canDelete = can(config, 'delete_submissions');
  const canExport = can(config, 'export_submissions');
  // Ticked rows are there to be changed or exported.
  const selectable = canEdit || canExport;

  /** Changes the state (back to page 1 unless a page is given) and keeps it in the address. */
  const latest = useRef(query);
  latest.current = query;
  const update = useCallback((changes: Partial<Filters>, paging: Partial<Pick<InboxQuery, 'page' | 'perPage'>> = {}) => {
    const current = latest.current;
    const next: InboxQuery = { filters: { ...current.filters, ...changes }, page: paging.page ?? 1, perPage: paging.perPage ?? current.perPage };
    for (const key of Object.keys(next.filters) as (keyof Filters)[]) {
      if (next.filters[key] === undefined || next.filters[key] === '') delete next.filters[key];
    }
    if (!next.filters.status && !next.filters.delivery) next.filters.status = 'completed';
    router.replace({ url: address(next), preserveState: true, preserveScroll: true });
    latest.current = next;
    setQuery(next);
  }, []);

  useEffect(() => {
    const abort = new AbortController();
    setLoading(true);
    setError('');
    api.request<SubmissionPage>(`admin/submissions?${inboxQueryString(query, true)}`, 'GET', undefined, abort.signal)
      .then((result) => {
        // A bulk action can empty the last page: go to the new last one.
        if (!result.items.length && result.total > 0 && query.page > 1) {
          update({}, { page: Math.max(1, Math.ceil(result.total / query.perPage)) });
          return;
        }
        setList(result);
        setSelected([]);
        if (filters.formId) {
          const frozen = Object.entries(result.forms).find(([key]) => key.startsWith(`${filters.formId}:`));
          if (frozen) setFormTitle((title) => title ?? frozen[1].title);
        }
      })
      .catch((failure) => !abort.signal.aborted && setError(errorMessage(failure)))
      .finally(() => !abort.signal.aborted && setLoading(false));
    return () => abort.abort();
  }, [api, query, revision]); // eslint-disable-line react-hooks/exhaustive-deps

  const formLabels = useMemo(() => {
    if (!filters.formId || !list) return undefined;
    const versions = Object.entries(list.forms).filter(([key]) => key.startsWith(`${filters.formId}:`));
    return versions.length ? Object.assign({}, ...versions.map(([, form]) => form.labels)) as Record<string, string> : undefined;
  }, [filters.formId, list]);
  const columns = useMemo(() => answerColumnKeys(formLabels, list?.items ?? []), [formLabels, list]);
  const label = (key: string) => formLabels?.[key] ?? Object.values(list?.forms ?? {}).find((form) => form.labels[key])?.labels[key] ?? key;

  const bulk = async (ids: number[], changes: BulkChange | 'permanent', done?: string) => {
    try {
      // Deleting one takes only the permission to delete.
      if (changes === 'permanent' && ids.length === 1) await api.request(`admin/submissions/${ids[0]}`, 'DELETE', { permanent: true, confirmation: 'DELETE' });
      else await api.request('admin/submissions/bulk', 'POST', changes === 'permanent' ? { ids, permanent: true, confirmation: 'DELETE' } : { ids, changes });
      toast.success(done ?? sprintf(__('%d submissions updated.'), ids.length));
    } catch (failure) {
      toast.error(errorMessage(failure));
    } finally {
      setRevision((value) => value + 1);
    }
  };

  const markSpam = () => confirm(
    bulkSpamWarning(selected.length),
    () => void bulk(selected, { status: 'spam' }),
    { label: __('Mark as spam'), destructive: true },
  );

  const trashSelected = () => confirm(
    selected.length === 1 ? sprintf(__('Move %s to the trash? You can restore it.'), responseLabel(selected[0]!)) : sprintf(__('Move %d submissions to the trash? You can restore them.'), selected.length),
    () => void bulk(selected, { status: 'trash' }, __('Moved to the trash.')),
    { label: __('Move to trash'), destructive: true },
  );

  const restore = (ids: number[]) => void bulk(ids, { status: 'restore' }, ids.length === 1 ? __('Submission restored.') : sprintf(__('%d submissions restored.'), ids.length));

  const erase = (ids: number[]) => confirm(
    ids.length === 1 ? sprintf(__('Permanently delete %s? Its answers, notes and email history are erased. This can’t be undone.'), responseLabel(ids[0]!))
      : sprintf(__('Permanently delete %d submissions? Their answers, notes and email history are erased. This can’t be undone.'), ids.length),
    () => void bulk(ids, 'permanent', ids.length === 1 ? __('Submission permanently deleted.') : sprintf(__('%d submissions permanently deleted.'), ids.length)),
    { label: __('Permanently delete'), destructive: true },
  );

  const resend = () => confirm(
    sprintf(__('Send the emails of %d submissions again? Your team and the visitors get them once more.'), selected.length),
    async () => {
      const requestId = crypto.randomUUID();
      const results = await Promise.allSettled(selected.map((id) => api.request(`admin/submissions/${id}/resend`, 'POST', { requestId })));
      const failed = results.filter((result) => result.status === 'rejected').length;
      if (failed) toast.error(sprintf(__('Sent again for %1$d of %2$d submissions; %3$d failed.'), selected.length - failed, selected.length, failed));
      else toast.success(__('The emails are on their way.'));
      return true;
    },
    { label: __('Send again') },
  );

  const clearFilters = () => {
    setFormTitle(undefined);
    update({ formId: undefined, from: undefined, to: undefined, search: undefined, isRead: undefined, isStarred: undefined, delivery: undefined, fieldKey: undefined, operator: undefined, value: undefined });
  };

  const items = list?.items ?? [];
  const allSelected = items.length > 0 && selected.length === items.length;
  const pages = list ? Math.max(1, Math.ceil(list.total / list.perPage)) : 1;
  const backQuery = inboxQueryString(query);
  const trash = filters.status === 'trash';
  const rowActions = trash && (canEdit || canDelete);
  const columnCount = 3 + columns.length + (selectable ? 1 : 0) + (rowActions ? 1 : 0);
  const first = list && items.length ? (list.page - 1) * list.perPage + 1 : null;

  return (
    <div className="chatflow-page cf:flex cf:flex-col cf:gap-6">
      <Head title={__('Submissions')} />
      {confirmDialog}

      <PageHeader
        title={trash ? <TrashTitle>{__('Submissions')}</TrashTitle> : __('Submissions')}
        primary={canExport && !trash && (
          <Button variant="outline" onClick={() => setExporting(true)}><Download /> {__('Export CSV')}</Button>
        )}
      />

      {trash && <TrashBanner items={__('submissions')} onBack={() => update({ status: undefined })} />}

      {!trash && <UnsentEmails api={api} revision={revision} onShow={(delivery) => update({ delivery, status: undefined })} />}

      {!trash && (
        <Tabs value={filters.status ?? ''} onValueChange={(value: string) => update({ status: value as Status })}>
          <TabsList className="cf:h-auto! cf:flex-wrap cf:justify-start! cf:gap-y-1 cf:*:min-h-8">
            {TABS.map((status) => <TabsTrigger key={status} value={status} aria-controls={undefined}>{statusLabel(status)}</TabsTrigger>)}
          </TabsList>
        </Tabs>
      )}

      <div className="cf:flex cf:flex-wrap cf:items-center cf:gap-2">
        <SearchInput value={filters.search} onSearch={(search) => update({ search })} placeholder={__('Search answers…')} aria-label={__('Search answers')} />
        <FormPicker api={api} value={filters.formId} label={formTitle} allLabel={__('All forms')}
          onChange={(id, title) => { setFormTitle(title); update({ formId: id, fieldKey: undefined, operator: undefined, value: undefined }); }} />
        <MoreFilters filters={filters} labels={formLabels} onChange={update} />
        {isFiltered(filters) && <Button variant="ghost" size="sm" onClick={clearFilters}><X /> {__('Clear filters')}</Button>}
        {!trash && <Button variant="ghost" className="cf:ml-auto" onClick={() => update({ status: 'trash', delivery: undefined })}><Trash2 /> {__('Trash')}</Button>}

        {selected.length > 0 && (
          <div className="cf:flex cf:w-full cf:flex-wrap cf:items-center cf:gap-2" role="toolbar" aria-label={__('Bulk actions')}>
            <span className="cf:text-sm cf:text-muted-foreground">{sprintf(__('%d selected'), selected.length)}</span>
            {canEdit && !trash && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild><Button variant="outline">{__('Mark as…')}</Button></DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuItem onSelect={() => void bulk(selected, { isRead: true })}>{__('Read')}</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => void bulk(selected, { isRead: false })}>{__('Unread')}</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={() => void bulk(selected, { isStarred: true })}>{__('Starred')}</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => void bulk(selected, { isStarred: false })}>{__('Not starred')}</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  {filters.status === 'spam'
                    ? <DropdownMenuItem onSelect={() => void bulk(selected, { status: 'completed' })}>{__('Not spam')}</DropdownMenuItem>
                    : <DropdownMenuItem onSelect={markSpam}>{__('Spam')}</DropdownMenuItem>}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            {canEdit && items.every((item) => item.status === 'completed' || !selected.includes(item.id)) && <Button variant="outline" onClick={resend}>{__('Resend emails')}</Button>}
            {canEdit && trash && <Button variant="outline" onClick={() => restore(selected)}><RotateCcw /> {__('Restore')}</Button>}
            {canEdit && canDelete && (trash
              ? <Button variant="destructive" onClick={() => erase(selected)}><Trash2 /> {__('Permanently delete')}</Button>
              : <Button variant="destructive" onClick={trashSelected}><Trash2 /> {__('Move to trash')}</Button>)}
          </div>
        )}
      </div>

      {error && <p className="cf:text-sm cf:text-destructive" role="alert">{error}</p>}

      <Card className="cf:gap-0 cf:overflow-hidden cf:py-0">
        <Table className="sunrice-resource-table" role="table">
          <TableHeader className="cf:bg-muted/60" role="rowgroup">
            <TableRow className="cf:hover:bg-transparent" role="row">
              {selectable && (
                <TableHead role="columnheader" data-col="select" className="cf:w-8">
                  <Checkbox aria-label={__('Select all rows')} checked={allSelected} disabled={loading || !items.length}
                    onCheckedChange={(checked: boolean) => setSelected(checked ? items.map((item) => item.id) : [])} />
                </TableHead>
              )}
              <TableHead role="columnheader">{__('Submission')}</TableHead>
              <TableHead role="columnheader">{__('Date')}</TableHead>
              {columns.map((key) => <TableHead key={key} role="columnheader">{label(key)}</TableHead>)}
              <TableHead role="columnheader">{__('Status')}</TableHead>
              {rowActions && <TableHead role="columnheader" className="cf:w-px"><span className="cf:sr-only">{__('Actions')}</span></TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody role="rowgroup">
            {loading && !list && Array.from({ length: 3 }, (_, index) => (
              <TableRow key={`skeleton-${index}`} aria-hidden="true">
                {Array.from({ length: columnCount }, (_, cell) => <TableCell key={cell}><Skeleton className="cf:h-4 cf:w-24" /></TableCell>)}
              </TableRow>
            ))}
            {items.map((item) => {
              const form = list?.forms[`${item.formId}:${item.formVersion}`];
              return (
                <TableRow key={item.id} role="row" data-selectable={selectable ? '' : undefined} data-state={selected.includes(item.id) ? 'selected' : undefined} className={loading ? 'cf:opacity-60' : undefined}>
                  {selectable && (
                    <TableCell role="cell" data-col="select">
                      <Checkbox aria-label={sprintf(__('Select %s'), responseLabel(item.id))} checked={selected.includes(item.id)} disabled={loading}
                        onCheckedChange={(checked: boolean) => setSelected((current) => checked ? [...current, item.id] : current.filter((id) => id !== item.id))} />
                    </TableCell>
                  )}
                  <TableCell role="cell" data-col="title">
                    <div className="cf:flex cf:items-center cf:gap-2">
                      {!item.isRead && <span className="cf:size-2 cf:shrink-0 cf:rounded-full cf:bg-primary"><span className="cf:sr-only">{__('Unread')}</span></span>}
                      <Link href={urls.submission(item.id) + (backQuery ? `?back=${encodeURIComponent(backQuery)}` : '')}
                        className={`cf:underline-offset-4 cf:hover:underline ${item.isRead ? 'cf:font-medium' : 'cf:font-semibold'}`}>
                        {responseLabel(item.id)}
                      </Link>
                      {item.isStarred && <Star role="img" className="cf:size-3.5 cf:fill-current cf:text-amber-500" aria-label={__('Starred')} />}
                    </div>
                    <div className="cf:text-xs cf:text-muted-foreground">{form ? form.title.trim() || __('Untitled form') : __('Deleted form')}</div>
                  </TableCell>
                  <TableCell role="cell" data-col="field" data-label={__('Date')} className="cf:whitespace-nowrap">{formatDateTime(item.createdAt)}</TableCell>
                  {columns.map((key) => (
                    <TableCell key={key} role="cell" data-col="field" data-label={label(key)}>
                      <div className="cf:max-w-56 cf:truncate cf:max-lg:max-w-none cf:max-lg:whitespace-normal cf:max-lg:[overflow-wrap:anywhere]">{answerText(item.answers[key], displayValue, form?.options?.[key]) || '—'}</div>
                    </TableCell>
                  ))}
                  <TableCell role="cell" data-col="field" data-label={__('Status')} className="cf:whitespace-nowrap">
                    <div>
                      <Badge variant={statusTone(item.status)}>{statusLabel(item.status)}</Badge>
                      {item.progress < 100 && <span className="cf:ml-2 cf:text-xs cf:text-muted-foreground cf:tabular-nums">{sprintf(__('%s answered'), formatPercent(item.progress))}</span>}
                    </div>
                  </TableCell>
                  {rowActions && (
                    <TableCell role="cell" data-col="trash-actions" className="cf:w-px">
                      <div className="cf:flex cf:justify-end cf:gap-2">
                        {canEdit && <Button variant="outline" size="sm" aria-label={sprintf(__('Restore %s'), responseLabel(item.id))} onClick={() => restore([item.id])}><RotateCcw /> {__('Restore')}</Button>}
                        {canDelete && <Button variant="ghost" size="sm" className="cf:text-destructive cf:hover:text-destructive" aria-label={sprintf(__('Permanently delete %s'), responseLabel(item.id))} onClick={() => erase([item.id])}><Trash2 /> {__('Permanently delete')}</Button>}
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              );
            })}
            {!loading && list && !items.length && (
              <TableRow role="row">
                <TableCell role="cell" data-col="empty" colSpan={columnCount} className="cf:h-24 cf:text-center cf:text-muted-foreground">
                  {isFiltered(filters) ? <NothingMatches onClear={clearFilters} /> : trash ? __('The trash is empty.') : __('No submissions here yet.')}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        {list && (
          <ListFooter from={first} to={first === null ? null : first + items.length - 1} total={list.total} page={query.page} pages={pages}
            prevUrl={query.page > 1 ? address({ ...query, page: query.page - 1 }) : null} nextUrl={query.page < pages ? address({ ...query, page: query.page + 1 }) : null}
            perPage={{ value: query.perPage, options: [...PER_PAGE_OPTIONS], onChange: (perPage) => update({}, { perPage }) }} />
        )}
      </Card>

      <ExportDialog api={api} open={exporting} onOpenChange={setExporting} filters={filters} ids={selected} formTitle={formTitle} />
    </div>
  );
}

/** The page with this state: the pages of the list are links. */
function address(query: InboxQuery): string {
  const string = inboxQueryString(query);
  return urls.submissions() + (string ? `?${string}` : '');
}

/** Says so when emails about submissions were not sent, and lists those submissions. */
function UnsentEmails({ api, revision, onShow }: { api: ReturnType<typeof useAdminApi>; revision: number; onShow: (delivery: Filters['delivery']) => void }) {
  const [summary, setSummary] = useState({ failed: 0, retrying: 0, days: 0 });
  useEffect(() => {
    const abort = new AbortController();
    // Only a hint: without it the inbox works as usual.
    api.request<typeof summary>('admin/notifications/summary', 'GET', undefined, abort.signal).then(setSummary).catch(() => {});
    return () => abort.abort();
  }, [api, revision]);
  if (!summary.failed && !summary.retrying) return null;
  const row = 'cf:flex cf:flex-wrap cf:items-center cf:justify-between cf:gap-x-4 cf:gap-y-2';
  return (
    <div role="status" className={`cf:flex cf:flex-col cf:gap-2 cf:rounded-lg cf:border cf:p-3 cf:text-sm ${summary.failed ? 'cf:border-destructive cf:text-destructive' : 'cf:border-amber-500/40 cf:bg-amber-500/10'}`}>
      {summary.failed > 0 && (
        <div className={row}>
          <span>{sprintf(__('Submissions with an email that could not be sent in the last %1$d days: %2$d.'), summary.days, summary.failed)}</span>
          <Button variant="outline" size="sm" onClick={() => onShow('failed')}>{__('Show the ones not sent')}</Button>
        </div>
      )}
      {summary.retrying > 0 && (
        <div className={row}>
          <span>{sprintf(__('Submissions with an email that failed and is being tried again: %d.'), summary.retrying)}</span>
          <Button variant="outline" size="sm" onClick={() => onShow('retrying')}>{__('Show the ones being tried again')}</Button>
        </div>
      )}
    </div>
  );
}

/** Dates, emails, read/starred and (with one form chosen) an answer condition. */
function MoreFilters({ filters, labels, onChange }: { filters: Filters; labels?: Record<string, string>; onChange: (changes: Partial<Filters>) => void }) {
  const active = [filters.from, filters.to, filters.isRead, filters.isStarred, filters.delivery, filters.fieldKey].filter((value) => value !== undefined).length;
  const flag = (value: boolean | undefined) => (value === undefined ? 'any' : value ? 'yes' : 'no');
  const fromFlag = (value: string) => (value === 'any' ? undefined : value === 'yes');

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline"><ListFilter /> {__('Filters')}{active > 0 && <Badge variant="secondary" className="cf:ml-1">{active}</Badge>}</Button>
      </PopoverTrigger>
      <PopoverContent className="cf:flex cf:w-80 cf:flex-col cf:gap-4" align="start">
        <div className="cf:grid cf:grid-cols-2 cf:gap-2">
          <div className="cf:flex cf:flex-col cf:gap-1.5">
            <Label htmlFor="cf-filter-from">{__('From')}</Label>
            <DatePicker id="cf-filter-from" value={filters.from ?? null} onChange={(value: string | null) => onChange({ from: value ?? undefined })} />
          </div>
          <div className="cf:flex cf:flex-col cf:gap-1.5">
            <Label htmlFor="cf-filter-to">{__('To')}</Label>
            <DatePicker id="cf-filter-to" value={filters.to ?? null} onChange={(value: string | null) => onChange({ to: value ?? undefined })} />
          </div>
        </div>
        <div className="cf:grid cf:grid-cols-2 cf:gap-2">
          <div className="cf:flex cf:flex-col cf:gap-1.5">
            <Label htmlFor="cf-filter-read">{__('Read')}</Label>
            <Select value={flag(filters.isRead)} onValueChange={(value: string) => onChange({ isRead: fromFlag(value) })}>
              <SelectTrigger id="cf-filter-read"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="any">{__('All')}</SelectItem>
                <SelectItem value="no">{__('Unread')}</SelectItem>
                <SelectItem value="yes">{__('Read')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="cf:flex cf:flex-col cf:gap-1.5">
            <Label htmlFor="cf-filter-starred">{__('Starred')}</Label>
            <Select value={flag(filters.isStarred)} onValueChange={(value: string) => onChange({ isStarred: fromFlag(value) })}>
              <SelectTrigger id="cf-filter-starred"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="any">{__('All')}</SelectItem>
                <SelectItem value="yes">{__('Starred')}</SelectItem>
                <SelectItem value="no">{__('Not starred')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="cf:flex cf:flex-col cf:gap-1.5">
          <Label htmlFor="cf-filter-emails">{__('Emails')}</Label>
          <Select value={filters.delivery ?? 'any'} onValueChange={(value: string) => onChange({ delivery: value === 'any' ? undefined : value as Filters['delivery'] })}>
            <SelectTrigger id="cf-filter-emails"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="any">{__('All')}</SelectItem>
              <SelectItem value="failed">{__('Sending failed')}</SelectItem>
              <SelectItem value="retrying">{__('Being tried again')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="cf:flex cf:flex-col cf:gap-1.5">
          <Label htmlFor={labels ? 'cf-filter-answer' : undefined}>{__('Answer')}</Label>
          {labels ? (
            <>
              <Select value={filters.fieldKey ?? 'none'} onValueChange={(value: string) => onChange(value === 'none'
                ? { fieldKey: undefined, operator: undefined, value: undefined }
                : { fieldKey: value, operator: filters.operator ?? 'eq' })}>
                <SelectTrigger id="cf-filter-answer"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">{__('Any answer')}</SelectItem>
                  {Object.entries(labels).map(([key, text]) => <SelectItem key={key} value={key}>{text}</SelectItem>)}
                </SelectContent>
              </Select>
              {filters.fieldKey && (
                <div className="cf:grid cf:grid-cols-2 cf:gap-2">
                  <Select value={filters.operator ?? 'eq'} onValueChange={(value: string) => onChange({ operator: value, value: value.startsWith('is_') ? undefined : filters.value })}>
                    <SelectTrigger aria-label={__('Condition')}><SelectValue /></SelectTrigger>
                    <SelectContent>{answerOperators.map((operator) => <SelectItem key={operator} value={operator}>{operatorLabel(operator)}</SelectItem>)}</SelectContent>
                  </Select>
                  {!filters.operator?.startsWith('is_') && (
                    <Input aria-label={__('Value')} defaultValue={filters.value ?? ''}
                      onBlur={(event: React.FocusEvent<HTMLInputElement>) => event.target.value !== (filters.value ?? '') && onChange({ value: event.target.value })}
                      onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => event.key === 'Enter' && onChange({ value: event.currentTarget.value })} />
                  )}
                </div>
              )}
            </>
          ) : <p className="cf:text-xs cf:text-muted-foreground">{__('Choose a form to filter by an answer.')}</p>}
        </div>
      </PopoverContent>
    </Popover>
  );
}
