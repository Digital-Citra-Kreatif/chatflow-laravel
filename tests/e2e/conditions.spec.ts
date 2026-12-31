import { expect, test, type Page } from '@playwright/test';
import { login, publishForm, watch } from './helpers';

const text = (key: string, label: string) => ({ id: `s_${key}`, key, type: 'short_text', label, messages: [`${label}?`], required: true });
const schema = {
  schemaVersion: 1, bot: { name: 'Assistant' },
  steps: [{ id: 's_vip', key: 'vip', type: 'yes_no', label: 'Member', messages: ['Are you a member?'], required: true }, text('code', 'Member number'), text('name', 'Name')],
  endings: [{ id: 'e1', type: 'message', messages: ['Bye {{name}}'] }],
};
const answer = async (page: Page, name: string, value: string) => {
  await page.getByRole('textbox', { name }).fill(value);
  await page.getByRole('textbox', { name }).press('Enter');
};

test('a question set to show only if an answer matches is skipped for everyone else', async ({ page }) => {
  const problems = watch(page);
  const form = await publishForm(page, { schema });
  await login(page, `/admin/chatflow/forms/${form.id}`);
  await page.getByRole('button', { name: /^\d+ Member number/ }).click();
  await page.getByRole('button', { name: /^Rules/ }).click();
  await page.getByRole('switch', { name: 'Show this question only if…' }).click();
  // It starts as "Member is Yes": the question just before it.
  await expect(page.getByRole('combobox', { name: 'Question' })).toHaveText('Member');
  await expect(page.getByRole('combobox', { name: 'Value' })).toHaveText('Yes');
  await page.getByRole('tab', { name: 'Logic' }).click();
  await expect(page.getByText('only if Member is Yes')).toBeVisible();
  await page.getByRole('button', { name: 'Publish', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Publish new version' }).click();
  await expect(page.getByText('Published. Visitors now get this version.')).toBeVisible();

  await page.goto(`/chat/${form.slug}`);
  await page.getByRole('button', { name: 'No', exact: true }).click();
  await answer(page, 'Name', 'Ann');
  await expect(page.locator('.ending .bubble')).toHaveText('Bye Ann');

  await page.context().clearCookies();
  await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
  await page.goto(`/chat/${form.slug}`);
  await page.getByRole('button', { name: 'Yes', exact: true }).click();
  await answer(page, 'Member number', '42');
  await answer(page, 'Name', 'Ben');
  await expect(page.locator('.ending .bubble')).toHaveText('Bye Ben');
  expect(problems).toEqual([]);
});

test('publishing names what would not work and still publishes', async ({ page }) => {
  const steps = [{ ...schema.steps[0]!, messages: ['Hi {{nme}}, are you a member?'] }, { ...text('code', 'Member number'), hiddenByDefault: true }, text('name', 'Name')];
  const form = await publishForm(page, { schema: { ...schema, steps } });
  await login(page, `/admin/chatflow/forms/${form.id}`);
  await page.getByRole('textbox', { name: 'Form name' }).fill('Members');
  await page.getByRole('button', { name: 'Publish', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText('“Member” uses {{nme}}, but no question has that key');
  await expect(dialog).toContainText('“Member number” is never asked');
  await expect(dialog).toContainText('No email goes to your team');
  await dialog.getByRole('button', { name: 'Publish new version' }).click();
  await expect(page.getByText('Published. Visitors now get this version.')).toBeVisible();
});
