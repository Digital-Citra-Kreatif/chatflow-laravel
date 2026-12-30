import { createContext, useContext, useId, type ReactNode } from 'react';
import { CircleAlert } from 'lucide-react';
import type { Problem } from '@/lib/problems';
import { __ } from '@/lib/i18n';

/** What every field of the builder needs to know: what is wrong, and whether someone else holds the form. */
export const BuilderState = createContext<{ problems: Problem[]; readOnly: boolean }>({ problems: [], readOnly: false });

/** Fields that are disabled while a colleague has the form open. Tabs and links stay outside it, so everything can be read. */
export function Editable({ children }: { children: ReactNode }) {
  return <fieldset disabled={useContext(BuilderState).readOnly} className="cf:contents">{children}</fieldset>;
}

/** The attributes for the control at `path`, and its error to show below it. `exact` leaves out what is wrong inside it. */
export function useProblem(path: string | undefined, exact = false): { field: { 'aria-invalid'?: true; 'aria-describedby'?: string }; error: ReactNode } {
  const id = useId();
  const own = useContext(BuilderState).problems.filter((problem) => path && (problem.path === path || (!exact && problem.path.startsWith(`${path}.`))));
  if (!own.length) return { field: {}, error: null };
  return {
    field: { 'aria-invalid': true, 'aria-describedby': id },
    error: (
      <p id={id} role="alert" data-problem={own.map((problem) => problem.path).join(' ')} className="cf:text-sm cf:text-destructive">
        {[...new Set(own.map((problem) => problem.text))].join(' ')}
      </p>
    ),
  };
}

/** useProblem for controls made in a loop: `<Marked path="…">{(field) => <Input {...field} />}</Marked>`. */
export function Marked({ path, exact, children }: { path: string; exact?: boolean; children?: (field: ReturnType<typeof useProblem>['field']) => ReactNode }) {
  const { field, error } = useProblem(path, exact);
  return <>{children?.(field)}{error}</>;
}

/** On a tab or a question that has a field to fix. */
export function ProblemMark({ on }: { on: (problem: Problem) => boolean }) {
  if (!useContext(BuilderState).problems.some(on)) return null;
  return (
    <>
      <CircleAlert className="cf:size-3.5 cf:shrink-0 cf:text-destructive" aria-hidden="true" />
      <span className="cf:sr-only">{__('has a field to fix')}</span>
    </>
  );
}

/** Brings a wrong field into view, opens what it is folded in and puts the cursor in it. */
export function focusProblem(path: string): void {
  const message = document.querySelector<HTMLElement>(`[data-problem~="${CSS.escape(path)}"]`);
  if (!message) return;
  for (let folded = message.closest('details'); folded; folded = folded.parentElement?.closest('details') ?? null) folded.open = true;
  const control = document.querySelector<HTMLElement>(`[aria-describedby~="${CSS.escape(message.id)}"]`) ?? message;
  if (control === message) message.tabIndex = -1;
  control.focus({ preventScroll: true });
  control.scrollIntoView({ block: 'center' });
}
