import { ApiError, type AdminApi } from './api';

const RENEW_MS = 60_000;
/** While someone else has the form: it should come free soon after they leave. */
const WAIT_MS = 10_000;

interface LockEvents {
  /** The form is ours, again or still. */
  acquired: () => void | Promise<void>;
  refused: (error: unknown) => void;
  /** Resolves when no save is on its way: one that arrives later would take the lock again. */
  idle: () => Promise<void>;
}

/**
 * Holds a form's edit lock while the builder is open, and gives it back when the author leaves,
 * also by closing the tab. The lock is the author's, not the tab's: a second tab of theirs with
 * the same form takes it again at once. Returns the function that stops.
 */
export function holdLock(api: AdminApi, formId: number, on: LockEvents): () => void {
  const path = `admin/forms/${formId}/lock`;
  const left = `chatflow-left-${formId}`;
  let active = true;
  let mine = false;
  /** The page went away; the browser may keep it in memory and bring it back. */
  let hidden = false;
  let pending = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let asking: Promise<void> = Promise.resolve();

  const ask = async () => {
    let wait = RENEW_MS;
    pending++;
    try {
      await api.request(path, 'POST', {});
      mine = true;
      if (hidden) release();
      else if (active) await on.acquired();
    } catch (error) {
      if (error instanceof ApiError && error.code === 'cff_form_locked') {
        mine = false;
        wait = WAIT_MS;
      }
      if (active && !hidden) on.refused(error);
    } finally {
      pending--;
    }
    if (active && !hidden) next(wait);
  };
  const acquire = () => { asking = ask(); };
  const next = (wait: number) => {
    clearTimeout(timer);
    timer = setTimeout(acquire, wait);
  };
  const release = () => {
    if (!mine) return;
    mine = false;
    api.leave(path);
    try { localStorage.setItem(left, String(Date.now())); } catch { /* Without storage the other tab takes it again within a minute. */ }
  };

  const onHide = () => {
    hidden = true;
    clearTimeout(timer);
    // A request on its way may still get the form, with nobody left here to hear so.
    if (pending > 0) mine = true;
    release();
  };
  // Back from the browser's memory, as if it never left.
  const onShow = (event: PageTransitionEvent) => { if (event.persisted) { hidden = false; acquire(); } };
  const onStorage = (event: StorageEvent) => { if (event.key === left && !hidden) next(1000); };
  window.addEventListener('pagehide', onHide);
  window.addEventListener('pageshow', onShow);
  window.addEventListener('storage', onStorage);
  acquire();

  return () => {
    active = false;
    clearTimeout(timer);
    window.removeEventListener('pagehide', onHide);
    window.removeEventListener('pageshow', onShow);
    window.removeEventListener('storage', onStorage);
    void Promise.all([asking, on.idle()]).then(release);
  };
}

/** Resolves when the draft has no save on its way. */
export function saved(controller: { state: { saving: boolean }; subscribe: (listener: () => void) => () => void }): Promise<void> {
  return new Promise((resolve) => {
    if (!controller.state.saving) return resolve();
    const stop = controller.subscribe(() => {
      if (controller.state.saving) return;
      stop();
      resolve();
    });
  });
}
