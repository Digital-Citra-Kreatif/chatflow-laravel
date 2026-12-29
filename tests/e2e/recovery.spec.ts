import { expect, test, type Page } from '@playwright/test';
import { publishForm } from './helpers';

const text = (key: string, label: string) => ({ id: `s_${key}`, key, type: 'short_text', label, messages: [`${label}?`], required: true });
const schema = (...steps: object[]) => ({ schemaVersion: 1, bot: { name: 'Assistant' }, steps, endings: [{ id: 'e1', type: 'message', messages: ['Bye {{name}}'] }] });
const name = (page: Page) => page.getByRole('textbox', { name: 'Name' });

test('a new visitor on a cached page carries on with the current version', async ({ page }) => {
  const form = await publishForm(page, { schema: schema(text('name', 'Name')) });
  const cached = await (await page.request.get(`/chat/${form.slug}`)).text();
  await publishForm(page, { id: form.id, schema: schema(text('name', 'Name'), text('city', 'City')) });
  await page.route(`**/chat/${form.slug}`, (route) => route.fulfill({ contentType: 'text/html', body: cached }));
  await page.goto(`/chat/${form.slug}`);
  await name(page).fill('Ann');
  await name(page).press('Enter');
  // The question added since the page was cached.
  await page.getByRole('textbox', { name: 'City' }).fill('Bandung');
  await page.getByRole('textbox', { name: 'City' }).press('Enter');
  await expect(page.locator('.ending .bubble')).toHaveText('Bye Ann');
});

test('a visitor in the middle of a chat keeps their version', async ({ page }) => {
  const form = await publishForm(page, { schema: schema(text('name', 'Name'), text('city', 'City')) });
  await page.goto(`/chat/${form.slug}`);
  await name(page).fill('Ann');
  await name(page).press('Enter');
  await expect(page.getByRole('textbox', { name: 'City' })).toBeVisible();
  await publishForm(page, { id: form.id, schema: schema(text('name', 'Name'), text('phone', 'Phone')) });
  await page.getByRole('textbox', { name: 'City' }).fill('Bandung');
  await page.getByRole('textbox', { name: 'City' }).press('Enter');
  await expect(page.locator('.ending .bubble')).toHaveText('Bye Ann');
});

test('a server error on the first answer keeps it on screen, and "Try again" sends it', async ({ page }) => {
  const form = await publishForm(page, { schema: schema(text('name', 'Name')) });
  let down = true;
  await page.route('**/start-token', (route) => down ? route.fulfill({ status: 500, json: {} }) : route.fallback());
  await page.goto(`/chat/${form.slug}`);
  await name(page).fill('Ann');
  await name(page).press('Enter');
  await expect(page.getByRole('alert')).toContainText('could not save');
  await expect(name(page)).toHaveValue('Ann');
  down = false;
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.locator('.ending .bubble')).toHaveText('Bye Ann');
});

for (const mode of ['launcher', 'inline']) {
  test(`${mode}: one failed script download does not cost the chat`, async ({ page }) => {
    const form = await publishForm(page, { schema: schema(text('name', 'Name')) });
    let tries = 0;
    await page.route('**/runtime/runtime.js*', (route) => (tries++ ? route.fallback() : route.abort()));
    await page.goto(`/workbench/embed/${form.id}?mode=${mode}`);
    if (mode === 'launcher') await page.locator('[data-cff-placeholder]').click();
    await expect(name(page)).toBeVisible({ timeout: 10_000 });
    expect(tries).toBe(2);
  });
}
