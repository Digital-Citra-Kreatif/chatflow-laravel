import { expect, test, type Page } from '@playwright/test';
import { login, publishForm, watch } from './helpers';

// The builder in the Sunrice panel: a blank form gets questions, saves itself,
// publishes, and visitors get the published version.
test.describe.configure({ mode: 'serial' });

test('panel builder: build, autosave, publish', async ({ page, browser }) => {
  const problems = watch(page);
  await login(page, '/admin/chatflow/forms/create');
  await page.getByRole('button', { name: 'Start blank' }).click();
  await expect(page).toHaveURL(/\/admin\/chatflow\/forms\/\d+$/);
  const name = `Panel built form ${Date.now()}`;
  await page.getByRole('textbox', { name: 'Form name' }).fill(name);

  // A short text question with its own message, required.
  await page.getByRole('button', { name: 'Add a field' }).click();
  await page.getByRole('menuitem', { name: 'Short text' }).click();
  await page.getByRole('textbox', { name: 'Bot message' }).fill('Which city do you live in?');
  await expect(page.getByRole('button', { name: /^\d+ Which city do you live in\?/ })).toBeVisible();
  await page.getByRole('button', { name: 'Advanced', exact: true }).click();
  await page.getByRole('textbox', { name: 'Field key' }).fill('city');
  await page.getByRole('textbox', { name: 'Field key' }).press('Enter');
  await expect(page.getByRole('textbox', { name: 'Bot message' })).toBeVisible();

  // A choice question with options added in bulk.
  await page.getByRole('button', { name: 'Add a field' }).click();
  await page.getByRole('menuitem', { name: 'Single choice' }).click();
  await page.getByRole('textbox', { name: 'Bot message' }).fill('How did you hear about us?');
  // Edits less than 0.7 s apart are one undo step: let this one settle first.
  await expect(page.getByRole('status').filter({ hasText: /^Saved/ })).toBeVisible({ timeout: 15_000 });
  await page.getByRole('textbox', { name: 'Add several (one per line)' }).fill('Friend\nSearch\nSocial media');
  await page.getByRole('button', { name: 'Add these options' }).click();
  await expect(page.getByRole('textbox', { name: /^Option \d+$/ })).toHaveCount(4);

  // Autosave catches up.
  await expect(page.getByRole('status').filter({ hasText: /^Saved/ })).toBeVisible({ timeout: 15_000 });

  // Undo removes the bulk options; redo brings them back.
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(page.getByRole('textbox', { name: /^Option \d+$/ })).toHaveCount(1);
  await page.getByRole('button', { name: 'Redo' }).click();
  await expect(page.getByRole('textbox', { name: /^Option \d+$/ })).toHaveCount(4);

  await page.getByRole('button', { name: 'Publish', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Publish', exact: true }).click();
  await expect(page.getByText('Published. Visitors now get this version.')).toBeVisible();
  await expect(page.getByText('Live', { exact: true })).toBeVisible();

  // A visitor sees the new question on the live page.
  const id = page.url().split('/').pop();
  const { slug } = await (await page.request.get(`/admin/chatflow/api/admin/forms/${id}`)).json();
  const visitor = await browser.newPage();
  await visitor.goto(`/chat/${slug}/`);
  await expect(visitor.locator('.bubble.bot', { hasText: 'Which city do you live in?' })).toBeVisible();
  await visitor.close();

  expect(problems).toEqual([]);
});

const SCHEMA = {
  schemaVersion: 1, bot: { name: 'Assistant' }, endings: [{ id: 'e1', type: 'message', messages: ['Bye'] }],
  steps: [
    { id: 's1', key: 'name', type: 'short_text', label: 'Your name', messages: ['Your name?'] },
    { id: 's2', key: 'age', type: 'number', label: 'Your age', messages: ['Your age?'] },
  ],
};
const stored = async (page: Page, id: number) => (await page.request.get(`/admin/chatflow/api/admin/forms/${id}`)).json();

test('panel builder: a refused save marks the fields, leads to them and keeps what was typed', async ({ page }) => {
  const form = await publishForm(page, { title: 'Marked fields', schema: SCHEMA });
  await login(page, `/admin/chatflow/forms/${form.id}`);
  await page.getByRole('button', { name: /^\d+ Your age/ }).click();
  await page.getByRole('button', { name: 'Validation' }).click();
  await page.getByRole('spinbutton', { name: 'Minimum' }).fill('10');
  await page.getByRole('spinbutton', { name: 'Maximum' }).fill('5');
  await page.getByRole('tab', { name: 'Design' }).click();
  const radius = page.getByRole('spinbutton', { name: 'Corner radius (px)' });
  await radius.fill('9999');

  // The message is under the field, and the tabs with a field to fix are marked.
  await expect(radius).toHaveAccessibleDescription('Enter 32 or less.', { timeout: 15_000 });
  await expect(radius).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByRole('tab', { name: 'Design has a field to fix' })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Questions has a field to fix' })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Emails', exact: true })).toBeVisible();

  // One click from the notice opens the tab, the question and its card, with the cursor in the field.
  await page.getByRole('alert').getByRole('button', { name: 'Questions · Your age · Maximum' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'The draft was not saved' })).toHaveClass(/cf:border-destructive\b/);
  const maximum = page.getByRole('spinbutton', { name: 'Maximum' });
  await expect(maximum).toBeFocused();
  await expect(maximum).toHaveValue('5');
  await expect(maximum).toHaveAccessibleDescription('This must not be lower than the minimum.');

  // Corrected fields lose their mark at once; when all are, the draft is saved.
  await maximum.fill('50');
  await expect(page.getByRole('tab', { name: 'Questions', exact: true })).toBeVisible();
  await page.getByRole('tab', { name: 'Design has a field to fix' }).click();
  await expect(radius).toHaveValue('9999');
  await radius.fill('12');
  await expect(page.getByRole('status').filter({ hasText: /^Saved/ })).toBeVisible({ timeout: 15_000 });
  await expect(page.getByRole('alert')).toHaveCount(0);
  const draft = await stored(page, form.id);
  expect([draft.settings.appearance.radius, draft.schema.steps[1].validation]).toEqual([12, { min: 10, max: 50 }]);
});

test('panel builder: a form keeps a name, and one saved without a name opens from the list', async ({ page }) => {
  const form = await publishForm(page, { title: 'Soon nameless', schema: SCHEMA });
  await login(page, `/admin/chatflow/forms/${form.id}`);
  const name = page.getByRole('textbox', { name: 'Form name' });
  await name.fill(' ');
  await expect(name).toHaveAccessibleDescription('Give the form a name.', { timeout: 15_000 });
  expect((await stored(page, form.id)).title).toBe('Soon nameless');

  await name.fill('Still named');
  await expect(page.getByRole('status').filter({ hasText: /^Saved/ })).toBeVisible({ timeout: 15_000 });

  const nameless = await publishForm(page, { title: '', schema: SCHEMA });
  await page.goto('/admin/chatflow/forms');
  await page.getByRole('link', { name: 'Untitled form' }).click();
  await expect(page).toHaveURL(new RegExp(`/forms/${nameless.id}$`));
  await expect(page.getByRole('heading', { name: 'Untitled form' })).toBeVisible();
  await expect(name).toHaveValue('');
  await name.fill('Named again');
  await expect(page.getByRole('status').filter({ hasText: /^Saved/ })).toBeVisible({ timeout: 15_000 });
  expect((await stored(page, nameless.id)).title).toBe('Named again');
});

test('panel builder: read-only while a colleague has the form open, then editable with what was typed', async ({ page }) => {
  const form = await publishForm(page, { title: 'Shared form', schema: SCHEMA });
  let held = false;
  const refuse = { status: 409, json: { code: 'cff_form_locked', message: 'Another administrator is editing this form.', data: { status: 409 } } };
  await page.route(`**/api/admin/forms/${form.id}/lock`, (route) => (held ? route.fulfill(refuse) : route.continue()));
  await page.route(`**/api/admin/forms/${form.id}`, (route) => (held && route.request().method() === 'PUT' ? route.fulfill(refuse) : route.continue()));
  await page.clock.install();
  await login(page, `/admin/chatflow/forms/${form.id}`);
  const message = page.getByRole('textbox', { name: 'Bot message' });
  await expect(message).toBeEditable();
  held = true;
  await message.fill('What may we call you?');
  await page.clock.runFor(61_000);

  await expect(page.getByText('Another admin is editing this form')).toBeVisible();
  await expect(message).toBeDisabled();
  await expect(message).toHaveValue('What may we call you?');
  await expect(page.getByRole('textbox', { name: 'Form name' })).toBeDisabled();
  for (const action of ['Publish', 'Add a field', 'Undo', 'Delete “Your name”']) await expect(page.getByRole('button', { name: action, exact: true })).toBeDisabled();
  await page.getByRole('button', { name: 'Advanced', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Field key' })).toBeDisabled();
  await page.getByRole('tab', { name: 'Design' }).click();
  await expect(page.getByRole('combobox', { name: 'Style', exact: true })).toBeDisabled();
  await page.getByRole('tab', { name: 'Emails' }).click();
  await expect(page.getByRole('button', { name: 'Add admin email' })).toBeDisabled();
  await page.getByRole('tab', { name: 'Questions' }).click();

  held = false;
  await page.clock.runFor(11_000);
  await expect(page.getByText('Another admin is editing this form')).toHaveCount(0);
  await expect(message).toBeEditable();
  await expect(message).toHaveValue('What may we call you?');
  await expect.poll(async () => (await stored(page, form.id)).schema.steps[0].messages).toEqual(['What may we call you?']);
});

test('panel builder: leaving gives the form back to colleagues, also by closing the tab', async ({ page }) => {
  const form = await publishForm(page, { title: 'Left form', schema: SCHEMA });
  // The browser does not report a request made while a page goes away, so each page writes it down.
  await page.context().addInitScript(() => {
    const send = window.fetch;
    window.fetch = (address, options) => {
      if (String(address).endsWith('/lock')) localStorage.setItem('test-lock', String(options?.method));
      return send(address, options);
    };
  });
  const last = () => page.evaluate(() => localStorage.getItem('test-lock'));
  await login(page, `/admin/chatflow/forms/${form.id}`);
  await expect(page.getByRole('textbox', { name: 'Bot message' })).toBeEditable();
  await page.getByRole('textbox', { name: 'Bot message' }).fill('What may we call you?');
  await expect(page.getByRole('status').filter({ hasText: /^Saved/ })).toBeVisible({ timeout: 15_000 });
  await page.locator('a[aria-label="Forms"]').click();
  await expect(page).toHaveURL(/\/forms$/);
  await expect.poll(last).toBe('DELETE');

  const tab = await page.context().newPage();
  await tab.goto(`/admin/chatflow/forms/${form.id}`);
  await expect(tab.getByRole('textbox', { name: 'Bot message' })).toBeEditable();
  await expect.poll(last).toBe('POST');
  await tab.close();
  await expect.poll(last).toBe('DELETE');
});

test('panel builder: the tabs and the Design tab fit a phone', async ({ page }) => {
  const form = await publishForm(page, { title: 'Phone form', schema: SCHEMA });
  await page.setViewportSize({ width: 390, height: 844 });
  await login(page, `/admin/chatflow/forms/${form.id}`);
  await page.getByRole('tab', { name: 'Design' }).click();
  await expect(page.getByRole('combobox', { name: 'Style', exact: true })).toBeVisible();
  const right = await page.getByRole('combobox', { name: 'Style', exact: true }).evaluate((field) => field.getBoundingClientRect().right);
  expect(right).toBeLessThanOrEqual(390);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  // Every tab can be reached, also the first.
  await page.getByRole('tab', { name: 'Questions' }).click();
  await expect(page.getByRole('button', { name: 'Add a field' })).toBeVisible();
});
