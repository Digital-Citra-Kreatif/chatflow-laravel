import { expect, test } from '@playwright/test';
import { login, publishForm, watch } from './helpers';

test('a submission shows where the visitor came from, without secrets from the address', async ({ page }) => {
  const problems = watch(page);
  const form = await publishForm(page, { schema: { schemaVersion: 1, bot: { name: 'Assistant' }, steps: [
    { id: 's0', key: 'ref', type: 'hidden', label: 'Ref', messages: [], settings: { source: 'url' } },
    { id: 's1', key: 'name', type: 'short_text', label: 'Your name', messages: ['Your name?'], required: true },
  ], endings: [{ id: 'e1', type: 'message', messages: ['Bye {{name}}'] }] } });
  await page.goto(`/chat/${form.slug}?ref=abc&utm_source=news&utm_campaign=june%20sale&token=hidden-value`);
  await page.getByRole('textbox', { name: 'Your name' }).fill('Ann');
  await page.getByRole('textbox', { name: 'Your name' }).press('Enter');
  await expect(page.locator('.ending .bubble')).toHaveText('Bye Ann');

  await login(page, `/admin/chatflow/submissions?formId=${form.id}`);
  await page.getByRole('link', { name: /Response #/ }).first().click();
  await page.getByRole('tab', { name: 'Details' }).click();
  const visitor = page.getByRole('tabpanel', { name: 'Details' });
  await expect(visitor).toContainText(`/chat/${form.slug}`);
  await expect(visitor).toContainText('Campaign namejune sale');
  await expect(visitor).toContainText('ref = abc');
  await expect(visitor).not.toContainText('hidden-value');
  expect(problems).toEqual([]);
});
