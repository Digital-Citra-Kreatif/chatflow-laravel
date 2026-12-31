import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { login, publishForm, watch } from './helpers';

// The builder's other tabs in the Sunrice panel: logic, design with the live preview,
// settings, emails (with a preview), sharing and the preview tab.
test.describe.configure({ mode: 'serial' });

test('panel builder: logic, design, settings, emails, share, preview', async ({ page }) => {
  const problems = watch(page);
  await login(page, '/admin/chatflow/forms');
  const form = await (await page.request.get('/workbench/forms/contact-request')).json();
  await page.goto(`/admin/chatflow/forms/${form.id}`);
  const saved = page.getByRole('status').filter({ hasText: /^Saved/ });

  // A rule on "Reason for contact": Partnership skips to the message.
  await page.getByRole('button', { name: /^\d+ Reason for contact/ }).click();
  await page.getByRole('button', { name: /^Rules/ }).click();
  await page.getByRole('button', { name: 'Add rule' }).click();
  await page.getByRole('combobox', { name: 'Question' }).click();
  await page.getByRole('option', { name: 'Reason for contact' }).click();
  await page.getByRole('combobox', { name: 'Value' }).click();
  await page.getByRole('option', { name: 'Partnership' }).click();
  await page.getByRole('combobox', { name: 'Target' }).click();
  await page.getByRole('option', { name: 'Contact permission' }).click();
  await page.getByRole('tab', { name: 'Logic' }).click();
  await expect(page.getByText('if Reason for contact is Partnership: Continue to Contact permission')).toBeVisible();

  // Design: the live preview shows the chat, and a colour change is kept.
  await page.getByRole('tab', { name: 'Design' }).click();
  await expect(page.getByTestId('chat-preview').locator('.bubble.bot').first()).toBeVisible({ timeout: 15_000 });
  await page.getByRole('textbox', { name: 'Accent (buttons, links)', exact: true }).fill('#0f766e');

  // Settings: override the site's IP default for this form.
  await page.getByRole('tab', { name: 'Settings' }).click();
  await page.getByRole('button', { name: 'Privacy and retention' }).click();
  await page.getByRole('combobox', { name: 'IP addresses' }).click();
  await page.getByRole('option', { name: 'Do not store' }).click();

  // Emails: an admin notification, previewed.
  await page.getByRole('tab', { name: 'Emails' }).click();
  await page.getByRole('button', { name: 'Add admin email' }).click();
  await page.getByRole('textbox', { name: 'To', exact: true }).fill('owner@example.com');
  await expect(saved).toBeVisible({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Preview' }).first().click();
  await expect(page.getByRole('dialog').getByText('New submission')).toBeVisible();
  // The email is shown in a sandboxed frame: read its document rather than querying inside it.
  await expect(page.getByRole('dialog').locator('iframe')).toHaveAttribute('srcdoc', /Your name/);
  await page.getByRole('dialog').getByRole('button', { name: 'Close' }).last().click();

  // Everything saved survives a reload.
  await expect(saved).toBeVisible({ timeout: 15_000 });
  await page.reload();
  const draft = await (await page.request.get(`/admin/chatflow/api/admin/forms/${form.id}`)).json();
  expect(draft.settings.appearance.primary).toBe('#0f766e');
  expect(draft.settings.privacy.ipMode).toBe('none');
  expect(draft.settings.notifications.admin[0].to).toEqual(['owner@example.com']);
  expect(draft.schema.steps.find((step: { key: string }) => step.key === 'topic').logic).toHaveLength(1);

  // Share: the live link and the embed code; Preview: the chat.
  await page.getByRole('tab', { name: 'Share' }).click();
  await expect(page.getByRole('textbox', { name: 'Form link' })).toHaveValue(/\/chat\/contact-request(-\d+)?\/$/);
  await page.getByRole('button', { name: /For developers/ }).click();
  await expect(page.getByRole('textbox', { name: 'Embed code' })).toHaveValue(`<x-chatflow::form :id="${form.id}" mode="inline" />`);
  await expect(page.getByRole('img', { name: 'QR code for the form link' })).toBeVisible();
  await page.getByRole('tab', { name: 'Preview' }).click();
  await expect(page.getByTestId('chat-preview').locator('.bubble.bot').first()).toBeVisible({ timeout: 15_000 });

  expect(problems).toEqual([]);
});

/** Controls without a name, and references to something that isn't on the page. */
const unnamed = async (page: Page) => (await new AxeBuilder({ page }).include('main').exclude('[data-testid="chat-preview"]')
  .withRules(['label', 'button-name', 'link-name', 'aria-input-field-name', 'aria-toggle-field-name', 'aria-valid-attr-value', 'aria-prohibited-attr']).analyze())
  .violations.flatMap((violation) => violation.nodes.map((node) => `${violation.id}: ${node.html}`));

test('panel builder: every control says what it is and which item it belongs to', async ({ page }) => {
  const form = await publishForm(page, {
    title: 'Named controls',
    schema: {
      schemaVersion: 1, bot: { name: 'Assistant' }, variables: [{ key: 'score', type: 'number', default: 0 }],
      steps: [
        { id: 's1', key: 'plan', type: 'single_choice', label: 'Plan', messages: ['Which plan?', 'Take your time.'], options: [{ id: 'o1', label: 'Pro', value: 'pro' }, { id: 'o2', label: 'Team', value: 'team' }],
          logic: [{ if: { all: [{ field: 'plan', op: 'eq', value: 'pro' }] }, then: { action: 'end', to: 'e1' } }] },
        { id: 's2', key: 'email', type: 'email', label: 'Email', messages: ['Email?'] },
      ],
      endings: [{ id: 'e1', type: 'message', messages: ['Bye'] }],
    },
    settings: { notifications: { admin: [{ id: 'a1', enabled: true, to: ['owner@example.com'], subject: 'New lead', body: '{{all_answers}}' }] } },
  });
  await login(page, `/admin/chatflow/forms/${form.id}`);
  for (const name of ['Duplicate “Plan”', 'Delete “Plan”', 'Remove Pro', 'Remove Team', 'Remove message 2']) await expect(page.getByRole('button', { name, exact: true })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Option 2', exact: true })).toHaveValue('Team');
  expect(await unnamed(page)).toEqual([]);
  await page.getByRole('button', { name: /^Rules/ }).click();
  await expect(page.getByRole('button', { name: 'Remove rule 1', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Remove condition 1', exact: true })).toBeVisible();
  expect(await unnamed(page)).toEqual([]);
  for (const tab of ['Endings', 'Logic', 'Design', 'Settings', 'Emails', 'Share']) {
    await page.getByRole('tab', { name: tab, exact: true }).click();
    expect(await unnamed(page), tab).toEqual([]);
  }
  await page.getByRole('tab', { name: 'Emails', exact: true }).click();
  await expect(page.getByRole('switch', { name: 'Send “New lead”' })).toBeChecked();
  await page.goto('/admin/chatflow/forms');
  await expect(page.getByRole('link', { name: 'Named controls' })).toBeVisible();
  expect(await unnamed(page), 'forms').toEqual([]);
});

test('panel builder: a form can close on a date and time', async ({ page }) => {
  const form = await publishForm(page, { title: 'Closing form', settings: { limits: { closesAt: '2031-05-02T12:00:00Z' } }, schema: { schemaVersion: 1, bot: { name: 'Assistant' }, steps: [{ id: 's1', key: 'name', type: 'short_text', label: 'Your name', messages: ['Your name?'] }], endings: [{ id: 'e1', type: 'message', messages: ['Bye'] }] } });
  await login(page, `/admin/chatflow/forms/${form.id}`);
  await page.getByRole('tab', { name: 'Settings' }).click();
  await expect(page).toHaveURL(/tab=settings/);
  await expect(page.getByRole('tablist')).toHaveCount(1);
  await page.getByLabel('Close on').click();
  await page.locator('[data-day="2031-05-01"]').click();
  await page.getByLabel('Time (24h)').fill('17:00');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('status').filter({ hasText: /^Saved/ })).toBeVisible({ timeout: 15_000 });
  await page.reload();
  await expect(page.getByLabel('Close on')).toContainText('1 May 2031, 17:00');
  const draft = await (await page.request.get(`/admin/chatflow/api/admin/forms/${form.id}`)).json();
  expect(draft.settings.limits.closesAt).toBe('2031-05-01T17:00:00Z');
});
