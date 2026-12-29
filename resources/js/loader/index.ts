/**
 * Loads the chat runtime. A page with an inline or full-page form needs it at once. A page
 * whose forms are all launchers or pop-ups shows a server-rendered button meanwhile, and the
 * runtime (the larger download) loads only when something needs it: the visitor reaches for
 * the button or a same-page "open chat" control, or a form's auto-open time or scroll
 * trigger comes due. A click made before it arrives opens the chat once it has.
 */
import { onPageChange, showsHere } from '../shared/pages';

type Host = HTMLElement & { dataset: DOMStringMap };
type Runtime = { ChatFlow?: { open(id: string | number): boolean } };

const script = document.getElementById('cff-runtime-js');
const runtimeUrl = script?.dataset.runtime;
let state: 'idle' | 'loading' | 'loaded' = 'idle';
let failures = 0;
let opening: string | null = null;

function load(): void {
  if (state !== 'idle' || !runtimeUrl) return;
  state = 'loading';
  // Some browsers remember a failed download, so another try uses another address.
  void import(/* @vite-ignore */ failures ? `${runtimeUrl}${runtimeUrl.includes('?') ? '&' : '?'}retry=${failures}` : runtimeUrl).then(() => {
    state = 'loaded';
    if (opening) (window as unknown as Runtime).ChatFlow?.open(opening);
  }, () => {
    state = 'idle';
    failures++;
    // A short hiccup mends itself; after that the next click, or being back online, tries again.
    if (failures <= 3) setTimeout(load, 1000 * 2 ** failures);
    else for (const button of document.querySelectorAll('[data-cff-placeholder]')) button.removeAttribute('aria-busy');
  });
}
window.addEventListener('online', () => { if (failures) load(); });

function open(id: string | undefined): void {
  opening = id ?? null;
  load();
}

const hosts = [...document.querySelectorAll<Host>('cff-chat')];
const deferrable = hosts.length > 0 && hosts.every((host) => host.dataset.mode === 'launcher' || host.dataset.mode === 'popup');

if (!deferrable) {
  load();
} else {
  for (const host of hosts) {
    const button = host.querySelector<HTMLButtonElement>('[data-cff-placeholder]');
    if (button) {
      // Hover, focus or a touch starts the download early; the click opens the chat.
      for (const event of ['pointerenter', 'focus', 'touchstart'] as const) button.addEventListener(event, load, { passive: true });
      button.addEventListener('click', () => { button.setAttribute('aria-busy', 'true'); open(host.dataset.formId); });
    }
    // The form's own triggers, on a page the chat shows on: load a little before the auto-open time, or on the first scroll.
    const loadIfShown = () => { if (!host.hidden) load(); return !host.hidden; };
    const seconds = Number(host.dataset.autoOpen);
    const startTimer = () => { if (host.dataset.autoOpen && Number.isFinite(seconds)) setTimeout(loadIfShown, Math.max(0, seconds * 1000 - 1500)); };
    if (host.dataset.showOn) {
      host.hidden = !showsHere(host);
      if (button) button.style.display = 'grid';
      onPageChange(() => {
        // The loaded runtime follows the page itself.
        if (state === 'loaded' || host.hidden === !showsHere(host)) return;
        host.hidden = !host.hidden;
        if (!host.hidden) { host.dataset.shownAt = String(performance.now()); startTimer(); }
      });
    }
    startTimer();
    const onScroll = () => { if (loadIfShown()) window.removeEventListener('scroll', onScroll); };
    if (host.dataset.scrollPercent) window.addEventListener('scroll', onScroll, { passive: true });
  }
  // Where the chat isn't shown nothing else may load the runtime, so a site's own ChatFlow.open() does.
  if (hosts.some((host) => host.dataset.showOn)) (window as unknown as Runtime).ChatFlow ??= {
    open: (id) => { const known = hosts.some((host) => host.dataset.formId === String(id)); if (known) open(String(id)); return known; },
  };
  // Same-page controls such as <button data-cff-open="123"> (the runtime handles them once loaded).
  document.addEventListener('click', (event) => {
    if (state === 'loaded') return;
    const trigger = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-cff-open]') : null;
    if (!trigger || !hosts.some((host) => host.dataset.formId === trigger.dataset.cffOpen)) return;
    event.preventDefault();
    open(trigger.dataset.cffOpen);
  });
}
