// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mountRuntime, type RuntimeHandle } from '../../../resources/js/runtime';
import { form } from './helpers';

// "Show on" for a launcher on a site that changes pages without a reload: only /pricing here.
let host: HTMLElement, handle: RuntimeHandle | undefined;
const fetcher = vi.fn(async () => new Response('{}', { status: 503 }));
const go = (path: string) => history.pushState(null, '', path);
const panel = () => host.shadowRoot!.querySelector<HTMLElement>('.launcher-panel')!;
const mount = (path: string, data: Record<string, string> = {}, mode: 'launcher' | 'popup' | 'inline' = 'launcher') => {
  go(path);
  Object.assign(host.dataset, { showOn: 'only', pages: '/pricing', ...data });
  handle = mountRuntime(host, { form: form(), mode, restUrl: '/chatflow/api/v1/' });
};
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
  vi.stubGlobal('fetch', fetcher.mockClear());
  host = document.createElement('cff-chat'); document.body.append(host);
});
afterEach(() => { handle?.unmount(); handle = undefined; host.remove(); vi.useRealTimers(); vi.unstubAllGlobals(); go('/'); });

describe('Show on', () => {
  it('shows and hides the launcher as the page changes, without asking the server for anything', () => {
    mount('/');
    expect(host.hidden).toBe(true);
    go('/pricing/?plan=pro'); expect(host.hidden).toBe(false);
    go('/contact'); expect(host.hidden).toBe(true);
    expect(fetcher).not.toHaveBeenCalled();
  });

  it.each(['launcher', 'popup'] as const)('closes an open %s when the visitor leaves for a page without it', (mode) => {
    mount('/pricing', {}, mode);
    handle!.open();
    expect(panel().hidden).toBe(false);
    go('/contact');
    expect([host.hidden, panel().hidden]).toEqual([true, true]);
    if (mode === 'popup') expect(host.shadowRoot!.querySelector<HTMLElement>('.popup-backdrop')!.hidden).toBe(true);
    // The pop-up's Tab trap is gone with it.
    const tab = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    document.body.dispatchEvent(tab);
    expect(tab.defaultPrevented).toBe(false);
    go('/pricing');
    expect([host.hidden, panel().hidden]).toEqual([false, true]);
  });

  it("opens from the site's own call on any page, and is gone again once closed or left", () => {
    mount('/contact');
    handle!.open();
    expect([host.hidden, panel().hidden]).toEqual([false, false]);
    history.replaceState(null, '', '/contact?step=2');
    expect(panel().hidden).toBe(false);
    panel().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true }));
    expect([host.hidden, panel().hidden]).toEqual([true, true]);
    handle!.open();
    go('/about');
    expect([host.hidden, panel().hidden]).toEqual([true, true]);
  });

  it('opens by itself only on its pages, counting from when the visitor got there', () => {
    mount('/', { autoOpen: '10' });
    vi.advanceTimersByTime(30_000);
    expect(panel().hidden).toBe(true);
    go('/pricing');
    vi.advanceTimersByTime(9_000); expect(panel().hidden).toBe(true);
    go('/contact');
    vi.advanceTimersByTime(9_000); expect(panel().hidden).toBe(true);
    go('/pricing');
    vi.advanceTimersByTime(9_900); expect(panel().hidden).toBe(true);
    vi.advanceTimersByTime(200); expect(panel().hidden).toBe(false);
  });

  it('ignores scrolling elsewhere', () => {
    mount('/', { scrollPercent: '0' });
    Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, value: 5000 });
    window.dispatchEvent(new Event('scroll')); expect(panel().hidden).toBe(true);
    go('/pricing');
    window.dispatchEvent(new Event('scroll')); expect(panel().hidden).toBe(false);
    delete (document.documentElement as unknown as { scrollHeight?: number }).scrollHeight;
  });

  it('leaves inline forms and unmounted ones alone', () => {
    mount('/contact', {}, 'inline');
    expect(host.hidden).toBe(false);
    handle!.unmount();
    mount('/contact');
    handle!.unmount(); handle = undefined;
    host.hidden = false;
    go('/about');
    expect(host.hidden).toBe(false);
  });
});
