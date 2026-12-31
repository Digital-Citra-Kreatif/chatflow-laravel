import { expect, test } from '@playwright/test';
import { login, watch } from './helpers';

// The forms list in the Sunrice panel: create from a template, search, duplicate,
// trash, restore and delete permanently.
test.describe.configure({ mode: 'serial' });

test('panel forms list: create, find, duplicate, trash, restore, delete', async ({ page }) => {
  const problems = watch(page);
  await login(page, '/admin/chatflow/forms');
  await expect(page.getByRole('heading', { name: 'Forms', exact: true })).toBeVisible();

  // Create from a template: a draft opens in the builder.
  await page.getByRole('link', { name: 'New form' }).click();
  await page.getByRole('button', { name: 'Use template: Lead capture' }).click();
  await expect(page).toHaveURL(/\/admin\/chatflow\/forms\/\d+$/);
  await expect(page.getByRole('heading', { name: 'Lead capture' })).toBeVisible();

  await page.goto('/admin/chatflow/forms');
  await page.getByRole('searchbox', { name: 'Search forms' }).fill('lead');
  await expect(page).toHaveURL(/search=lead/);
  const row = () => page.getByRole('row', { name: /Lead capture/ });
  await expect(row()).toHaveCount(1);
  await expect(row()).toContainText('Draft');

  // Duplicate opens the copy; the list then has both.
  await row().getByRole('button', { name: 'Actions for Lead capture' }).click();
  await page.getByRole('menuitem', { name: 'Duplicate' }).click();
  await expect(page.getByText('Form duplicated.')).toBeVisible();
  await page.goto('/admin/chatflow/forms?search=lead');
  await expect(row()).toHaveCount(2);

  // A draft goes to the trash without asking, with an Undo in the toast.
  await row().first().getByRole('button', { name: /^Actions for/ }).click();
  await page.getByRole('menuitem', { name: 'Move to trash' }).click();
  await expect(page.getByText('Moved to the trash.')).toBeVisible();
  await expect(row()).toHaveCount(1);

  await page.getByRole('button', { name: 'Trash', exact: true }).click();
  await expect(page.getByText('Trash', { exact: true }).first()).toBeVisible();
  await row().getByRole('button', { name: 'Restore' }).click();
  await expect(page.getByText('Form restored.')).toBeVisible();

  // Back to the list, trash it again, then delete it permanently from the trash.
  await page.goto('/admin/chatflow/forms?search=lead');
  await row().first().getByRole('button', { name: /^Actions for/ }).click();
  await page.getByRole('menuitem', { name: 'Move to trash' }).click();
  await expect(page.getByText('Moved to the trash.')).toBeVisible();
  await page.goto('/admin/chatflow/forms?status=trash');
  await row().getByRole('button', { name: 'Permanently delete' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Permanently delete' }).click();
  await expect(page.getByText('Form permanently deleted.')).toBeVisible();
  await expect(page.getByText('The trash is empty.')).toBeVisible();

  expect(problems).toEqual([]);
});

test('the builder shows progress and restores a linked tab without losing the draft', async ({ page }) => {
  const { id } = await (await page.request.get('/workbench/forms/contact-request')).json();
  let resume!: () => void;
  const ready = new Promise<void>((resolve) => { resume = resolve; });
  await page.route(`**/api/admin/forms/${id}`, async (route) => { await ready; await route.continue(); });
  await login(page, `/admin/chatflow/forms/${id}?tab=emails`);
  await expect(page.getByRole('status', { name: 'Loading…' })).toBeVisible();
  resume();
  await expect(page.getByRole('tab', { name: 'Emails' })).toHaveAttribute('aria-selected', 'true');
  await page.getByRole('tab', { name: 'Questions' }).click();
  await expect(page.getByRole('tablist')).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'Add a field' })).toHaveAttribute('data-variant', 'outline');
  await page.getByLabel('Bot message').fill('Welcome back!');
  await page.getByRole('tab', { name: 'Settings' }).click();
  await expect(page).toHaveURL(/tab=settings/);
  await page.getByRole('tab', { name: 'Questions' }).click();
  await expect(page.getByLabel('Bot message')).toHaveValue('Welcome back!');
});

test('a local JSON import reports a broken file and lets the same file be chosen again', async ({ page }) => {
  await login(page, '/admin/chatflow/forms/create');
  const choose = async (content: string) => {
    const chooser = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Choose a file' }).click();
    await (await chooser).setFiles({ name: 'form.json', mimeType: 'application/json', buffer: Buffer.from(content) });
  };
  await choose('{');
  await expect(page.getByText('Invalid ChatFlow form file.')).toBeVisible();
  const { id } = await (await page.request.get('/workbench/forms/contact-request')).json();
  const { schema, settings } = await (await page.request.get(`/admin/chatflow/api/admin/forms/${id}`)).json();
  await choose(JSON.stringify({ format: 'chatflow/form', version: 1, title: 'Imported draft', schema, settings }));
  await expect(page.getByRole('heading', { name: 'Imported draft' })).toBeVisible();
});
