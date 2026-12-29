import { expect, test, type Page } from '@playwright/test';
import { publishForm, watch } from './helpers';

const schema = { schemaVersion: 1, bot: { name: 'Assistant' }, steps: [{ id: 's1', key: 'name', type: 'short_text', label: 'Your name', messages: ['Your name?'], required: true }], endings: [{ id: 'e1', type: 'message', messages: ['Bye {{name}}'] }] };
const answer = async (page: Page) => {
  await page.getByRole('textbox', { name: 'Your name' }).fill('Ann');
  await page.getByRole('textbox', { name: 'Your name' }).press('Enter');
};
/** Stands in for Cloudflare's script: a button in the page that hands out the given tokens. */
const widget = (tokens: string[]) => `const tokens = ${JSON.stringify(tokens)};
  window.turnstile = {
    render(container, options) { const button = document.createElement('button'); button.textContent = 'I am a person'; button.onclick = () => options.callback(tokens.shift()); container.append(button); return 'w'; },
    remove() { document.querySelector('[slot] button').remove(); },
  };`;

for (const mode of ['inline', 'popup']) {
  test(`${mode}: Turnstile is asked on submit, and a refused check can be tried again`, async ({ page }) => {
    const form = await publishForm(page, { schema, settings: { spam: { captcha: 'turnstile' } } });
    await page.route('https://challenges.cloudflare.com/**', (route) => route.fulfill({ contentType: 'text/javascript', body: widget(['bad-token', 'good-token']) }));
    await page.goto(`/workbench/embed/${form.id}?mode=${mode}`);
    if (mode === 'popup') await page.getByRole('button', { name: 'Open chat' }).click();
    await answer(page);
    await expect(page.getByRole('button', { name: 'I am a person' })).toBeInViewport();
    await page.getByRole('button', { name: 'I am a person' }).click();
    await expect(page.getByRole('alert')).toContainText('The spam check did not complete.');
    await page.getByRole('button', { name: 'Try again' }).click();
    await page.getByRole('button', { name: 'I am a person' }).click();
    await expect(page.locator('.ending .bubble')).toHaveText('Bye Ann');
    await expect(page.getByRole('button', { name: 'I am a person' })).toHaveCount(0);
  });
}

test('popup: the check can be reached and left with the keyboard alone', async ({ page }) => {
  const form = await publishForm(page, { schema, settings: { spam: { captcha: 'turnstile' } } });
  // Like Cloudflare's, this check sits in a frame, which keeps its key presses to itself.
  await page.route('https://challenges.cloudflare.com/**', (route) => route.fulfill({ contentType: 'text/javascript', body: `window.turnstile = {
    render(container, options) { window.passed = () => options.callback('good-token'); const frame = document.createElement('iframe'); frame.srcdoc = '<button onclick="parent.passed()">I am a person</button>'; container.append(frame); return 'w'; },
    remove() { document.querySelector('[slot] iframe').remove(); },
  };` }));
  await page.goto(`/workbench/embed/${form.id}?mode=popup`);
  await page.getByRole('button', { name: 'Open chat' }).click();
  await answer(page);
  const check = page.frameLocator('[slot] iframe').getByRole('button', { name: 'I am a person' });
  // The only control of the chat itself while it submits.
  const close = page.getByRole('button', { name: 'Close chat' });
  await expect(check).toBeVisible();
  await close.focus();
  await page.keyboard.press('Tab');
  await expect(check).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(close).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(check).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(close).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.locator('.ending .bubble')).toHaveText('Bye Ann');
});

test('a blocked check says so and keeps the answers', async ({ page }) => {
  const form = await publishForm(page, { schema, settings: { spam: { captcha: 'turnstile' } } });
  let blocked = true;
  await page.route('https://challenges.cloudflare.com/**', (route) => blocked ? route.abort() : route.fulfill({ contentType: 'text/javascript', body: widget(['good-token']) }));
  await page.goto(`/chat/${form.slug}`);
  await answer(page);
  await expect(page.getByRole('alert')).toContainText('The spam check could not load.');
  blocked = false;
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByRole('button', { name: 'I am a person' })).toBeInViewport();
  await page.getByRole('button', { name: 'I am a person' }).click();
  await expect(page.locator('.ending .bubble')).toHaveText('Bye Ann');
});

test('a form without Turnstile contacts nobody', async ({ page }) => {
  const problems = watch(page), outside: string[] = [];
  page.on('request', (request) => { if (new URL(request.url()).hostname !== '127.0.0.1') outside.push(request.url()); });
  const form = await publishForm(page, { schema });
  await page.goto(`/chat/${form.slug}`);
  await answer(page);
  await expect(page.locator('.ending .bubble')).toHaveText('Bye Ann');
  expect(outside).toEqual([]);
  expect(problems).toEqual([]);
});
