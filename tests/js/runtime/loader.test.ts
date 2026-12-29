// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

// The loader before the runtime has arrived: "Show on" decides whether the button shows and what loads.
// A module runs once per address, so every test gets its own.
const RUNTIME = 'data:text/javascript,globalThis.ChatFlow={open:(id)=>{globalThis.openedForm=id;return true}}//';
let loads = 0;
const page = globalThis as unknown as { ChatFlow?: { open(id: string | number): boolean }; openedForm?: string };
let host: HTMLElement, button: HTMLElement;
const go = (path: string) => history.pushState(null, '', path);
async function load(path: string, data: Record<string, string> = {}) {
  go(path);
  document.body.innerHTML = `<cff-chat data-mode="launcher" data-form-id="5" data-show-on="only" data-pages="/pricing"><button data-cff-placeholder style="display:none"></button></cff-chat><button id="site" data-cff-open="5"></button><script type="application/json" id="cff-runtime-js" data-runtime="${RUNTIME}${++loads}"></script>`;
  host = document.querySelector('cff-chat')!; button = host.querySelector('button')!;
  Object.assign(host.dataset, data);
  vi.resetModules();
  await import('../../../resources/js/loader/index');
}
beforeEach(() => { delete page.ChatFlow; delete page.openedForm; });
afterEach(() => { vi.useRealTimers(); document.body.innerHTML = ''; });

it('shows the button on its pages only, as the page changes', async () => {
  await load('/');
  expect(host.hidden).toBe(true);
  go('/pricing'); expect(host.hidden).toBe(false);
  expect(button.style.display).toBe('grid');
  go('/'); expect(host.hidden).toBe(true);
});

it("opens from the site's own button or ChatFlow.open() on a page without the chat", async () => {
  await load('/');
  expect(page.ChatFlow!.open(6)).toBe(false);
  expect(page.ChatFlow!.open(5)).toBe(true);
  await vi.waitFor(() => expect(page.openedForm).toBe('5'));
});

it('does not touch window.ChatFlow for a form without a list', async () => {
  await load('/', { showOn: '' });
  expect(page.ChatFlow).toBeUndefined();
  expect(host.hidden).toBe(false);
});

it('loads the runtime for auto-open and scrolling only where the chat shows', async () => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'performance'] });
  await load('/', { autoOpen: '5', scrollPercent: '10' });
  vi.advanceTimersByTime(20_000);
  window.dispatchEvent(new Event('scroll'));
  go('/pricing');
  expect(host.dataset.shownAt).toBe('20000');
  vi.useRealTimers();
  await new Promise((resolve) => setTimeout(resolve, 20));
  expect(page.ChatFlow!.open.toString()).not.toContain('openedForm');
  window.dispatchEvent(new Event('scroll'));
  await vi.waitFor(() => expect(page.ChatFlow!.open.toString()).toContain('openedForm'));
});
