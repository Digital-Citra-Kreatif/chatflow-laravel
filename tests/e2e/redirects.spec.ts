import { expect, test } from '@playwright/test';
import { login, publishForm, watch } from './helpers';

const shop = 'https://shop.example.org/thanks';
const question = { id: 's1', key: 'name', type: 'short_text', label: 'Your name', messages: ['Your name?'], required: true };
const redirecting = (url: string, messages: string[] = []) => ({ schemaVersion: 1, bot: { name: 'Assistant' }, steps: [question], endings: [{ id: 'e1', type: 'redirect', url, messages }] });

test('a visitor is sent to the https address typed in the ending', async ({ page }) => {
  await page.route('https://shop.example.org/**', (route) => route.fulfill({ contentType: 'text/html', body: '<h1>Shop</h1>' }));
  const form = await publishForm(page, { schema: redirecting(`${shop}?n={{name}}`) });
  await page.goto(`/chat/${form.slug}`);
  await page.getByRole('textbox', { name: 'Your name' }).fill('Ann & Co');
  await page.getByRole('textbox', { name: 'Your name' }).press('Enter');
  await expect(page).toHaveURL(`${shop}?n=Ann%20%26%20Co`);
});

test('a redirect that is refused still saves and thanks', async ({ page }) => {
  const problems = watch(page);
  const form = await publishForm(page, { schema: redirecting('http://shop.example.org/thanks') });
  await page.goto(`/chat/${form.slug}`);
  await page.getByRole('textbox', { name: 'Your name' }).fill('Ann');
  await page.getByRole('textbox', { name: 'Your name' }).press('Enter');
  await expect(page.locator('.ending .bubble')).toHaveText('Thank you. Your response was submitted.');
  expect(problems).toEqual([]);
});

test('the panel says which address cannot work, before publishing', async ({ page }) => {
  const problems = watch(page);
  const form = await publishForm(page, { schema: redirecting(shop) });
  await login(page, `/admin/chatflow/forms/${form.id}`);
  await page.getByRole('tab', { name: 'Endings' }).click();
  const address = page.getByRole('textbox', { name: 'Redirect URL' });
  const warning = page.getByText('Visitors will not be redirected.');
  await expect(address).toHaveValue(shop);
  await expect(warning).toHaveCount(0);
  await address.fill('shop.example.org/thanks');
  await expect(warning).toContainText('Start the address with https://');
  await page.getByRole('button', { name: 'Publish', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('visitors will not be redirected. Start the address with https://');
  expect(problems).toEqual([]);
});
