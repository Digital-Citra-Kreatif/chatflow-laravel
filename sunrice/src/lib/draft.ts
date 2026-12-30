import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { DraftController, type DraftState } from '@chatflow/builder/model';
import { useUnsavedChanges } from '@imajiner/admin-sdk/ui';
import { ApiError, type AdminApi, type FormDTO } from '@/lib/api';
import { problemsIn, stillWrong, type Problem } from '@/lib/problems';

export interface Draft {
  controller: DraftController;
  state: DraftState;
  form: FormDTO;
  dirty: boolean;
  /** When the last save finished; null before the first one. */
  savedAt: Date | null;
  /** Another admin holds the form's edit lock: nothing can be changed or saved. */
  locked: boolean;
  /** What the last save or publish was refused for and hasn't been changed since. */
  problems: Problem[];
  edit: (transform: (form: FormDTO) => FormDTO) => void;
  saveNow: () => void;
}

const AUTOSAVE_MS = 3000;
const LOCK_MS = 60000;

/**
 * The builder's draft: ChatFlow's DraftController (serialized saves, undo/redo, revision
 * conflicts, publishing) as React state, plus the page's duties around it, as in the
 * standalone builder: hold the edit lock, autosave every few seconds while there are
 * changes (paused by errors, conflicts and a held lock until the next edit or a retry),
 * and, through the panel's useUnsavedChanges, save on Ctrl/Cmd+S and ask before leaving
 * with unsaved changes. When the lock comes free, unsaved edits are saved, and a form
 * without any is loaded again, with what the other admin changed.
 */
export function useDraft(api: AdminApi, initial: FormDTO): Draft {
  const controller = useMemo(() => new DraftController(api, initial), [api, initial]);
  const state = useSyncExternalStore(controller.subscribe, controller.snapshot);
  const [lockHeld, setLockHeld] = useState(false);
  const locked = lockHeld || state.locked;
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const dirty = controller.dirty();

  // What was last sent, and what of it was refused: kept while the author works on, because the
  // draft forgets its issues at every edit, and compared with what was sent, not with later edits.
  const sent = useRef(initial);
  const [refused, setRefused] = useState<{ form: FormDTO; problems: Problem[] } | null>(null);
  useEffect(() => {
    let saving = false;
    return controller.subscribe(() => {
      const { form, issues, error, saving: now } = controller.state;
      if (now && !saving) sent.current = form;
      if (!now && saving) {
        if (!error) setSavedAt(new Date());
        setRefused(issues.length ? { form: sent.current, problems: problemsIn(sent.current, issues) } : null);
      }
      saving = now;
    });
  }, [controller]);

  // The edit lock: taken when the builder opens and renewed every minute.
  useEffect(() => {
    let active = true;
    let held = false;
    const acquire = async () => {
      try {
        await api.request(`admin/forms/${initial.id}/lock`, 'POST', {});
        if (!active) return;
        // Refused here, or when saving or publishing.
        const waiting = held || controller.state.locked;
        if (waiting && !controller.dirty()) await controller.reload();
        held = false;
        setLockHeld(false);
        if (waiting && controller.dirty()) await controller.save();
      } catch (error) {
        // Only a lock makes the form read-only: when the connection fails, saving says so.
        if (!active || !(error instanceof ApiError) || error.code !== 'cff_form_locked') return;
        // Fields that apply when they are left must not lose what was typed so far.
        if (!held && document.activeElement instanceof HTMLElement) document.activeElement.blur();
        held = true;
        setLockHeld(true);
      }
    };
    void acquire();
    const timer = window.setInterval(() => void acquire(), LOCK_MS);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [api, controller, initial.id]);

  const saveNow = useCallback(() => {
    if (!locked && !controller.state.conflict && !controller.state.saving) void controller.save().catch(() => undefined);
  }, [controller, locked]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const current = controller.state;
      if (!locked && !current.conflict && !(current.error && current.form === sent.current) && !current.saving && controller.dirty()) void controller.save().catch(() => undefined);
    }, AUTOSAVE_MS);
    return () => window.clearInterval(timer);
  }, [controller, locked]);

  const problems = useMemo(() => (refused ? stillWrong(refused.problems, refused.form, state.form) : []), [refused, state.form]);

  // The panel's guard: asks before leaving (Inertia visits and the browser) and saves on Ctrl/Cmd+S.
  useUnsavedChanges(dirty, saveNow);

  const edit = useCallback((transform: (form: FormDTO) => FormDTO) => controller.edit(transform), [controller]);

  return { controller, state, form: state.form, dirty, savedAt, locked, problems, edit, saveNow };
}
