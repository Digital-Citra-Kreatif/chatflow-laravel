/**
 * "Show on": the pages a launcher or pop-up appears on by itself. The server prints the form's
 * list on the element (data-show-on, data-pages, data-base) and the browser decides from the
 * address, so it stays right in cached pages and on sites that change pages without a reload.
 */

/** An address path as it is compared: decoded, without a trailing slash. */
function plain(path: string): string {
  const decoded = path.replace(/(?:%[0-9a-f]{2})+/gi, (bytes) => { try { return decodeURIComponent(bytes); } catch { return bytes; } });
  return decoded.normalize().replace(/\/+$/, '') || '/';
}

/** Whether a path is on the list. In an app installed in a subfolder (base), addresses work with and without it. */
export function onPages(pages: readonly string[], path: string, base = ''): boolean {
  const full = plain(path), folder = plain(base);
  const here = [full];
  if (`${full}/`.startsWith(`${folder}/`)) here.push(full.slice(folder.length) || '/');
  return pages.map(plain).some((page) => {
    if (!page.endsWith('/*')) return here.includes(page);
    // "/blog/*" is /blog and everything under it.
    const section = page.slice(0, -1);
    return here.some((item) => `${item}/`.startsWith(section));
  });
}

/** Whether a chat shows by itself on the page the visitor is on now. */
export function showsHere({ dataset }: HTMLElement): boolean {
  if (dataset.showOn !== 'only' && dataset.showOn !== 'except') return true;
  return onPages((dataset.pages ?? '').split(' ').filter(Boolean), location.pathname, dataset.base) === (dataset.showOn === 'only');
}

const listeners = new Set<() => void>();
let current: string | undefined;

function check(): void {
  if (current === location.pathname) return;
  current = location.pathname;
  for (const listener of [...listeners]) listener();
}

/** Calls back when the address path changes without a page load; returns how to stop. */
export function onPageChange(listener: () => void): () => void {
  if (current === undefined) {
    current = location.pathname;
    const { navigation } = window as { navigation?: EventTarget };
    if (navigation) navigation.addEventListener('currententrychange', check);
    else {
      // Browsers without the Navigation API do not announce pushState and replaceState.
      window.addEventListener('popstate', check);
      for (const method of ['pushState', 'replaceState'] as const) {
        const original = history[method];
        history[method] = function (this: History, ...args: Parameters<History['pushState']>) { original.apply(this, args); check(); };
      }
    }
  }
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
