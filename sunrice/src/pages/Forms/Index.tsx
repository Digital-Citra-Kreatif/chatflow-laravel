import { Head, Link, router } from '@inertiajs/react';
import {
  Badge, Button, Card, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
  ListFooter, NothingMatches, PageHeader, SearchInput, Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TrashBanner, TrashHint, TrashTitle, toast, useBreadcrumbs, useConfirm,
} from '@imajiner/admin-sdk/ui';
import { ArrowDown, ArrowUp, ArrowUpDown, MoreHorizontal, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { downloadForm } from '@chatflow/builder/formIO';
import { errorMessage, useAdminApi, type AdminConfig, type FormDTO } from '@/lib/api';
import { formatDateTime, formatNumber, formatPercent, relativeTime } from '@/lib/format';
import { __, sprintf } from '@/lib/i18n';
import { urls } from '@/lib/urls';

export interface FormItem {
  id: number;
  name: string;
  status: 'draft' | 'publish' | 'trash';
  version: number;
  embed: string;
  shareUrl: string | null;
  completed: number;
  started: number;
  completionRate: number;
  lastSubmissionAt: string | null;
}

interface Filters {
  status: '' | 'draft' | 'publish' | 'trash';
  search: string;
  sort: 'title' | 'updated_at';
  order: 'asc' | 'desc';
}

interface Props {
  forms: { data: FormItem[]; total: number; from: number | null; to: number | null; page: number; pages: number };
  filters: Filters;
  counts: { all: number; draft: number; publish: number; trash: number };
  config: AdminConfig;
}

export default function FormsIndex({ forms: page, filters, counts, config }: Props) {
  useBreadcrumbs([{ label: __('Forms') }]);
  // A form saved without a name still needs something to click.
  const forms = { ...page, data: page.data.map((form) => ({ ...form, name: form.name.trim() || __('Untitled form') })) };
  const api = useAdminApi(config);
  const [confirm, confirmDialog] = useConfirm();
  const trashed = filters.status === 'trash';

  const address = (changes: Partial<Filters & { page: number }>) => {
    const next = { ...filters, page: 1, ...changes };
    return urls.forms({
      status: next.status,
      search: next.search,
      sort: next.sort === 'title' ? 'title' : undefined,
      order: next.sort === 'title' ? next.order : undefined,
      page: next.page > 1 ? next.page : undefined,
    });
  };
  const visit = (changes: Partial<Filters>) => router.get(address(changes), {}, { preserveState: true, preserveScroll: true, replace: true });

  const sortByName = () => visit({ sort: 'title', order: filters.sort === 'title' && filters.order === 'asc' ? 'desc' : 'asc' });

  const post = (url: string) => router.post(url, {}, { preserveScroll: true });

  const exportJson = async (form: FormItem) => {
    try {
      downloadForm(await api.request<FormDTO>(`admin/forms/${form.id}`));
    } catch (error) {
      toast.error(errorMessage(error));
    }
  };

  const copyEmbed = async (form: FormItem) => {
    try {
      await navigator.clipboard.writeText(form.embed);
      toast.success(__('Embed code copied.'));
    } catch {
      toast.error(__('The embed code could not be copied.'));
    }
  };

  // Undo in the message covers a draft; visitors notice when a live form goes.
  const trash = (form: FormItem) => {
    const move = () => post(urls.formAction(form.id, 'trash'));
    if (form.status !== 'publish') move();
    else confirm(sprintf(__('Move “%s” to the trash? It is live: new visitors can’t start it any more. Its submissions are kept, and you can restore it.'), form.name), move, { label: __('Move to trash'), destructive: true });
  };

  const deleteForever = (form: FormItem) => confirm(
    sprintf(__('Permanently delete “%s”? This can’t be undone. A form that still has submissions can’t be deleted.'), form.name),
    () => router.delete(urls.form(form.id), { preserveScroll: true }),
    { label: __('Permanently delete'), destructive: true },
  );

  const now = new Date();
  const filtered = Boolean(filters.search) || filters.status === 'draft' || filters.status === 'publish';

  return (
    <div className="cf:flex cf:flex-col cf:gap-6">
      <Head title={__('Forms')} />
      {confirmDialog}

      <PageHeader
        title={trashed ? <TrashTitle>{__('Forms')}</TrashTitle> : __('Forms')}
        description={trashed ? undefined : __('Conversational forms that feel like a chat. Draft here, publish when you are ready to share.')}
        primary={!trashed && (
          <Button asChild>
            <Link href={urls.createForm()}><Plus /> {__('New form')}</Link>
          </Button>
        )}
      />

      {trashed && <TrashBanner items={__('forms')} onBack={() => visit({ status: '' })} />}

      <div className="cf:flex cf:flex-wrap cf:items-center cf:gap-2">
        <SearchInput value={filters.search} onSearch={(search) => visit({ search })} placeholder={__('Search forms…')} aria-label={__('Search forms')} />
        {!trashed && (
          <Select value={filters.status || 'all'} onValueChange={(value: string) => visit({ status: value === 'all' ? '' : (value as Filters['status']) })}>
            <SelectTrigger className="cf:w-auto cf:min-w-40 cf:max-w-full" aria-label={__('Status')}><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{sprintf(__('Status: all (%d)'), counts.all)}</SelectItem>
              <SelectItem value="publish">{sprintf(__('Live (%d)'), counts.publish)}</SelectItem>
              <SelectItem value="draft">{sprintf(__('Draft (%d)'), counts.draft)}</SelectItem>
            </SelectContent>
          </Select>
        )}
        {!trashed && counts.trash > 0 && (
          <Button variant="ghost" className="cf:ml-auto" onClick={() => visit({ status: 'trash' })}><Trash2 /> {__('Trash')}</Button>
        )}
      </div>

      <Card className="cf:gap-0 cf:overflow-hidden cf:py-0">
        <Table className="sunrice-resource-table" role="table">
          <TableHeader className="cf:bg-muted/60" role="rowgroup">
            <TableRow className="cf:hover:bg-transparent" role="row">
              <TableHead role="columnheader" data-col="sort" aria-sort={filters.sort !== 'title' ? undefined : filters.order === 'asc' ? 'ascending' : 'descending'}>
                <button type="button" onClick={sortByName}
                  className="cf:-ml-2 cf:inline-flex cf:h-8 cf:items-center cf:gap-1 cf:rounded-md cf:px-2 cf:hover:bg-accent cf:hover:text-accent-foreground">
                  {__('Name')}
                  {filters.sort !== 'title' ? <ArrowUpDown className="cf:size-3 cf:opacity-40" />
                    : filters.order === 'asc' ? <ArrowUp className="cf:size-3" /> : <ArrowDown className="cf:size-3" />}
                </button>
              </TableHead>
              <TableHead role="columnheader">{__('Status')}</TableHead>
              <TableHead role="columnheader" className="cf:text-right">{__('Submissions')}</TableHead>
              <TableHead role="columnheader" className="cf:text-right">{__('Completion')}</TableHead>
              <TableHead role="columnheader">{__('Last submission')}</TableHead>
              <TableHead role="columnheader" className="cf:w-px"><span className="cf:sr-only">{__('Actions')}</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody role="rowgroup">
            {forms.data.map((form) => (
              <TableRow key={form.id} role="row" className={trashed ? 'cf:text-muted-foreground' : undefined}>
                <TableCell role="cell" data-col="title">
                  <div className="cf:max-w-80 cf:truncate cf:max-lg:max-w-none cf:max-lg:whitespace-normal">
                    {trashed ? <span className="cf:font-medium">{form.name}</span> : (
                      <Link href={urls.form(form.id)} className="cf:font-medium cf:underline-offset-4 cf:hover:underline">{form.name}</Link>
                    )}
                  </div>
                </TableCell>
                <TableCell role="cell" data-col="field" data-label={__('Status')}><StatusBadge form={form} /></TableCell>
                <TableCell role="cell" data-col="field" data-label={__('Submissions')} className="cf:text-right cf:tabular-nums">
                  {form.completed > 0 && !trashed ? (
                    <Link href={urls.submissions({ formId: form.id })} className="cf:underline-offset-4 cf:hover:underline">{formatNumber(form.completed)}</Link>
                  ) : formatNumber(form.completed)}
                </TableCell>
                <TableCell role="cell" data-col="field" data-label={__('Completion')} className="cf:text-right cf:tabular-nums">{form.started > 0 ? formatPercent(form.completionRate) : '—'}</TableCell>
                <TableCell role="cell" data-col="field" data-label={__('Last submission')} className="cf:whitespace-nowrap" title={form.lastSubmissionAt ? formatDateTime(form.lastSubmissionAt) : undefined}>
                  {relativeTime(form.lastSubmissionAt, now) || '—'}
                </TableCell>
                <TableCell role="cell" data-col={trashed ? 'trash-actions' : 'actions'} className="cf:w-px cf:text-right">
                  {trashed ? (
                    <div className="cf:flex cf:justify-end cf:gap-2">
                      <Button variant="outline" size="sm" aria-label={sprintf(__('Restore %s'), form.name)} onClick={() => post(urls.formAction(form.id, 'restore'))}><RotateCcw /> {__('Restore')}</Button>
                      <Button variant="ghost" size="sm" className="cf:text-destructive cf:hover:text-destructive" aria-label={sprintf(__('Permanently delete %s'), form.name)} onClick={() => deleteForever(form)}>
                        <Trash2 /> {__('Permanently delete')}
                      </Button>
                    </div>
                  ) : (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="cf:size-8" aria-label={sprintf(__('Actions for %s'), form.name)}><MoreHorizontal /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild><Link href={urls.form(form.id)}>{__('Edit')}</Link></DropdownMenuItem>
                        {form.shareUrl && (
                          <DropdownMenuItem asChild><a href={form.shareUrl} target="_blank" rel="noopener noreferrer">{__('Open live form')}</a></DropdownMenuItem>
                        )}
                        <DropdownMenuItem onSelect={() => void copyEmbed(form)}>{__('Copy embed code')}</DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => post(urls.formAction(form.id, 'duplicate'))}>{__('Duplicate')}</DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => void exportJson(form)}>{__('Export JSON')}</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive" onSelect={() => trash(form)}>{__('Move to trash')}</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {forms.data.length === 0 && (
              <TableRow role="row">
                <TableCell role="cell" data-col="empty" colSpan={6} className="cf:h-24 cf:text-center cf:text-muted-foreground">
                  <span className="cf:flex cf:flex-col cf:items-center cf:gap-1">
                    {filtered ? <NothingMatches onClear={() => visit({ search: '', status: trashed ? 'trash' : '' })} />
                      : trashed ? __('The trash is empty.') : __('No forms yet. Create one from a template or start blank.')}
                    {!trashed && !filtered && <TrashHint count={counts.trash} onShow={() => visit({ status: 'trash' })} />}
                  </span>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <ListFooter from={forms.from} to={forms.to} total={forms.total} page={forms.page} pages={forms.pages}
          prevUrl={forms.page > 1 ? address({ page: forms.page - 1 }) : null} nextUrl={forms.page < forms.pages ? address({ page: forms.page + 1 }) : null} />
      </Card>
    </div>
  );
}

function StatusBadge({ form }: { form: FormItem }) {
  if (form.status === 'trash') return <Badge variant="destructive">{__('Trash')}</Badge>;
  if (form.status === 'publish') return <Badge variant="success">{__('Live')}</Badge>;
  return <Badge variant="secondary">{__('Draft')}</Badge>;
}
