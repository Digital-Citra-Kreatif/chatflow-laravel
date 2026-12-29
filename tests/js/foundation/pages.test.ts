// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { onPageChange, onPages, showsHere } from '../../../resources/js/shared/pages';
import { linkProblem, pagePath, readPages } from '../../../resources/js/builder/showOn';

const fixture = <T,>(name: string) => JSON.parse(readFileSync(`tests/js/fixtures/${name}.json`, 'utf8')) as T[];
afterEach(() => history.replaceState(null, '', '/'));

describe('typed addresses and links (the same cases as the server)', () => {
  it.each(fixture<{ typed: string; path: string | null }>('page-addresses'))('reads $typed as $path', ({ typed, path }) => expect(pagePath(typed)).toBe(path));
  it.each(fixture<{ url: string; safe: boolean }>('button-links'))('$url is safe: $safe', ({ url, safe }) => expect(linkProblem(url) === '').toBe(safe));
  it('reads a list, without empty lines and repeats, or names the first wrong line', () => {
    expect(readPages('/\n\n https://example.org/pricing/ \r\n/pricing\n/blog/*')).toEqual({ pages: ['/', '/pricing', '/blog/*'], problem: '' });
    expect(readPages('/ok\npricing\nabout').problem).toContain('“pricing”');
    expect(readPages(Array.from({ length: 101 }, (_, i) => `/p${i}`).join('\n')).problem).toContain('100');
  });
});

describe('onPages', () => {
  it.each([
    ['/', '/', true], ['/', '/pricing', false],
    ['/pricing', '/pricing', true], ['/pricing', '/pricing/', true], ['/pricing', '/pricing/pro', false], ['/pricing', '/en/pricing', false], ['/pricing', '/Pricing', false],
    ['/blog/*', '/blog', true], ['/blog/*', '/blog/', true], ['/blog/*', '/blog/a/b', true], ['/blog/*', '/blogger', false], ['/en/*', '/en', true],
    ['/*', '/', true], ['/*', '/any/page', true],
    ['/café', '/caf%C3%A9', true], ['/caf%c3%a9', '/caf%C3%A9', true], ['/cafe\u0301', '/caf%C3%A9', true], ['/日本語/*', '/%E6%97%A5%E6%9C%AC%E8%AA%9E/a', true], ['/a%20b', '/a%20b', true],
    ['/100%', '/100%', true], ['/%ff', '/%FF', false],
  ])('%s on %s: %s', (page, path, expected) => expect(onPages([page], path)).toBe(expected));
  it('takes addresses with and without the subfolder an app is installed in', () => {
    for (const page of ['/pricing', '/shop/pricing']) expect(onPages([page], '/shop/pricing', '/shop')).toBe(true);
    expect(onPages(['/'], '/shop', '/shop')).toBe(true);
    expect(onPages(['/'], '/shop/pricing', '/shop')).toBe(false);
    expect(onPages(['/pricing'], '/shopping/pricing', '/shop')).toBe(false);
  });
});

describe('showsHere', () => {
  const element = (data: Record<string, string>) => { const item = document.createElement('div'); Object.assign(item.dataset, data); return item; };
  it('ignores the query string and the hash, and shows everywhere without a list', () => {
    history.replaceState(null, '', '/pricing?plan=pro#faq');
    expect(showsHere(element({ showOn: 'only', pages: '/ /pricing' }))).toBe(true);
    expect(showsHere(element({ showOn: 'except', pages: '/ /pricing' }))).toBe(false);
    expect(showsHere(element({ showOn: 'only', pages: '' }))).toBe(false);
    expect(showsHere(element({ showOn: 'except', pages: '' }))).toBe(true);
    expect(showsHere(element({}))).toBe(true);
  });
});

describe('onPageChange', () => {
  it('hears pushState, replaceState and going back, once per path', async () => {
    const heard = vi.fn(() => location.pathname);
    const stop = onPageChange(heard);
    history.pushState(null, '', '/one');
    history.pushState(null, '', '/one?x=1#y');
    history.replaceState(null, '', '/two');
    expect(heard.mock.results.map((result) => result.value)).toEqual(['/one', '/two']);
    history.back();
    await vi.waitFor(() => expect(heard).toHaveBeenCalledTimes(3));
    expect(heard).toHaveLastReturnedWith('/one');
    stop();
    history.pushState(null, '', '/three');
    expect(heard).toHaveBeenCalledTimes(3);
  });
});
