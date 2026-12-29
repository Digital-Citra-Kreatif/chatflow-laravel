import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { login, watch } from './helpers';

// "Show on" on a site that changes pages with pushState and keeps the chat element in place
// (/workbench/site/…): the launcher on its pages, the form's own button on the others.
test.describe.configure({ mode: 'serial' });

const SITE = '/workbench/site';
const WHATSAPP = { show: 'button', label: 'WhatsApp us', url: 'https://wa.me/6281234567890', newTab: true };

async function publish(page: Page, launcher: object, mode = 'launcher') {
  await login(page, '/admin');
  const display = encodeURIComponent(JSON.stringify({ mode, launcher: { showOn: 'only', pages: ['/', '/pricing', '/blog/*'].map((path) => SITE + (path === '/' ? '' : path)), ...launcher } }));
  return (await (await page.request.get(`/workbench/forms/contact-request?display=${display}`)).json()) as { id: number; slug: string };
}
const open = (page: Page, form: { id: number }, path = '') => page.goto(`${SITE}${path}?form=${form.id}`);
const go = (page: Page, name: string) => page.locator('nav').getByRole('link', { name, exact: true }).click();
const launcher = (page: Page) => page.locator('[data-cff-placeholder], .launcher-toggle');
const own = (page: Page) => page.getByRole('link', { name: 'WhatsApp us (opens in a new tab)' });

/** Notes, frame by frame, every page on which the launcher or the button was seen. */
async function record(page: Page) {
  await page.addInitScript(() => {
    const seen = new Set<string>();
    (window as unknown as { seen: Set<string> }).seen = seen;
    const frame = () => {
      const host = document.querySelector('cff-chat');
      const visible = (element?: Element | null) => Boolean(element && element.getClientRects().length);
      const chat = visible(host?.querySelector('[data-cff-placeholder]')) || visible(host?.shadowRoot?.querySelector('.launcher-toggle')) || visible(host?.shadowRoot?.querySelector('.launcher-panel'));
      const button = visible(document.querySelector('[data-cff-elsewhere]'));
      if (chat || button) seen.add(`${location.pathname.replace('/workbench/site', '') || '/'} ${[chat && 'chat', button && 'button'].filter(Boolean).join('+')}`);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
  return () => page.evaluate(() => [...(window as unknown as { seen: Set<string> }).seen].sort());
}

for (const native of [true, false]) {
  test(`switches with the page, never both and never a flash (${native ? 'Navigation API' : 'history methods'})`, async ({ page }) => {
    if (!native) await page.addInitScript(() => Object.defineProperty(window, 'navigation', { value: undefined }));
    const problems = watch(page), calls: string[] = [];
    page.on('request', (request) => request.url().includes('/api/v1/') && calls.push(request.url()));
    const form = await publish(page, { elsewhere: WHATSAPP });
    const seen = await record(page);
    await open(page, form, '/contact');
    await expect(own(page)).toBeVisible();
    await expect(launcher(page)).toBeHidden();
    await expect(page.locator('.own')).toBeVisible();
    // Before the runtime has loaded …
    await go(page, 'pricing');
    await expect(launcher(page)).toBeVisible();
    await expect(own(page)).toBeHidden();
    await expect(page.locator('.own')).toBeHidden();
    await page.goBack();
    await expect(own(page)).toBeVisible();
    await page.goForward();
    // … and after, with an answer given.
    await launcher(page).click();
    await expect(page.locator('.active input:not([type=hidden])').first()).toBeFocused();
    await page.keyboard.type('Ada Lovelace');
    await page.keyboard.press('Enter');
    // The first answer waits for the server to start the session.
    await expect(page.locator('.bubble.user').first()).toContainText('Ada Lovelace', { timeout: 15_000 });
    await go(page, 'contact');
    await expect(page.locator('.launcher-panel')).toBeHidden();
    await expect(own(page)).toBeVisible();
    await go(page, 'blog/first-post');
    await expect(launcher(page)).toBeVisible();
    await expect(page.locator('.launcher-panel')).toBeHidden();
    await launcher(page).click();
    await expect(page.locator('.bubble.user').first()).toContainText('Ada Lovelace');
    await page.goBack();
    await expect(page.locator('.launcher-panel')).toBeHidden();
    await expect(own(page)).toBeVisible();
    await go(page, 'home');
    await expect(launcher(page)).toBeVisible();
    // The last page is noted on its next frame; whatever was seen stays on the list.
    await expect.poll(seen).toEqual(['/ chat', '/blog/first-post chat', '/contact button', '/pricing chat']);
    expect(calls.filter((url) => /start-token/.test(url))).toHaveLength(1);
    expect(problems).toEqual([]);
  });
}

test('where the chat is not shown it loads, opens and counts nothing by itself', async ({ page }) => {
  const calls: string[] = [];
  page.on('request', (request) => /\/api\/v1\/|runtime\.js/.test(request.url()) && calls.push(request.url()));
  const form = await publish(page, { autoOpenSeconds: 2, scrollPercent: 10 });
  await open(page, form, '/contact');
  await page.mouse.wheel(0, 3000);
  await page.waitForTimeout(3000);
  expect(calls).toEqual([]);
  await expect(page.locator('[data-cff-elsewhere]')).toHaveCount(0);
  await expect(page.locator('.own')).toBeVisible();
  // On one of its pages the time counts from there.
  await page.evaluate(() => window.scrollTo(0, 0));
  await go(page, 'pricing');
  await expect(page.locator('.launcher-panel')).toBeVisible({ timeout: 10_000 });
});

for (const mode of ['launcher', 'popup']) {
  test(`${mode}: the site's own button opens it on any page, and leaving closes it`, async ({ page }) => {
    const form = await publish(page, { elsewhere: WHATSAPP }, mode);
    await open(page, form, '/contact');
    await page.getByRole('button', { name: 'Open by script' }).click();
    const panel = page.locator('.launcher-panel');
    await expect(panel).toBeVisible();
    expect(await page.evaluate(() => (window as unknown as { opened: boolean }).opened)).toBe(true);
    await expect(own(page)).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(launcher(page)).toBeHidden();
    await expect(own(page)).toBeVisible();
    await page.getByRole('button', { name: 'Chat with us' }).click();
    await expect(panel).toBeVisible();
    await page.evaluate(() => history.pushState({}, '', '/workbench/site/about'));
    await expect(panel).toBeHidden();
    // Nothing of the pop-up stays in the way: the page can be used.
    await go(page, 'pricing');
    await expect(launcher(page)).toBeVisible();
  });
}

test('an inline form and the full page always show', async ({ page }) => {
  const form = await publish(page, { pages: ['/nowhere'] }, 'inline');
  await open(page, form, '/contact');
  await expect(page.locator('cff-chat .chat')).toBeVisible();
  await page.goto(`/chat/${form.slug}/`);
  await expect(page.locator('cff-chat .chat')).toBeVisible();
});

for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
  test(`the button takes the launcher's place at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    const form = await publish(page, { position: 'left', bottomOffset: 60, elsewhere: WHATSAPP });
    await open(page, form, '/pricing');
    const place = await launcher(page).boundingBox();
    await go(page, 'contact');
    expect(await own(page).boundingBox()).toEqual(place);
    await expect(own(page)).toHaveAttribute('rel', 'noopener');
    // A real link: reached with the keyboard, and named.
    await page.locator('body').press('Shift+Tab');
    await expect.poll(async () => { await page.keyboard.press('Shift+Tab'); return own(page).evaluate((link) => link === document.activeElement); }).toBe(true);
    expect((await new AxeBuilder({ page }).include('[data-cff-elsewhere]').analyze()).violations).toEqual([]);
  });
}

test('both panels edit it, and a wrong address is named there', async ({ page }) => {
  const problems = watch(page);
  const form = await publish(page, { showOn: 'all', pages: [] });
  await page.goto(`/admin/chatflow/forms/${form.id}`);
  await page.getByRole('tab', { name: 'Settings' }).click();
  await page.getByRole('combobox', { name: 'Show on' }).click();
  await page.getByRole('option', { name: 'Only these pages' }).click();
  const pages = page.getByRole('textbox', { name: 'Page addresses, one per line' });
  await pages.fill('pricing');
  await pages.blur();
  await expect(page.getByRole('alert').filter({ hasText: '“pricing” is not a page address' })).toBeVisible();
  await pages.fill('/\nhttps://example.org/pricing/?utm_source=x\n/blog/*');
  await page.getByRole('combobox', { name: 'On other pages' }).click();
  await page.getByRole('option', { name: 'Custom button' }).click();
  await expect(pages).toHaveValue('/\n/pricing\n/blog/*');
  await page.getByRole('textbox', { name: 'Button label' }).fill('WhatsApp us');
  const link = page.getByRole('textbox', { name: 'Button link' });
  await link.fill('javascript:alert(1)');
  await link.blur();
  await expect(page.getByText('This link can’t be used.')).toBeVisible();
  await link.fill('https://wa.me/6281234567890');
  await page.getByRole('switch', { name: 'Open the link in a new tab' }).click();
  const saved = () => page.request.get(`/admin/chatflow/api/admin/forms/${form.id}`).then((response) => response.json()).then((draft) => draft.settings.display.launcher);
  const expected = { showOn: 'only', pages: ['/', '/pricing', '/blog/*'], elsewhere: { show: 'button', label: 'WhatsApp us', url: 'https://wa.me/6281234567890', newTab: true } };
  await expect.poll(saved, { timeout: 15_000 }).toEqual(expected);

  // The standalone admin shows the same, on the Publish & share tab.
  await page.goto(`/chatflow/admin?page=cff-builder&formId=${form.id}`);
  await page.getByRole('button', { name: 'Publish & share' }).click();
  await expect(page.getByLabel('Page addresses, one per line')).toHaveValue('/\n/pricing\n/blog/*');
  await expect(page.getByLabel('Button link')).toHaveValue('https://wa.me/6281234567890');
  expect(problems).toEqual([]);
});
