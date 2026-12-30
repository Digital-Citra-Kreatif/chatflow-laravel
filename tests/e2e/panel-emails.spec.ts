import { expect, test } from '@playwright/test';
import { login, publishForm, watch } from './helpers';

// What the Sunrice panel tells about emails: a test send's result, and the ones that were not sent.
const API = '**/admin/chatflow/api/admin';

test('panel emails: a test email shows whether it was sent', async ({ page }) => {
  const form = await publishForm(page, {
    schema: { schemaVersion: 1, bot: { name: 'Assistant' }, steps: [{ id: 's1', key: 'name', type: 'short_text', label: 'Your name', messages: ['Your name?'] }], endings: [{ id: 'e1', type: 'message', messages: ['Bye'] }] },
    settings: { notifications: { admin: [{ id: 'admin_1', enabled: true, to: ['owner@example.com'], subject: 'New', body: '{{all_answers}}' }] } },
  });
  await login(page, `/admin/chatflow/forms/${form.id}`);
  await page.getByRole('tab', { name: 'Emails' }).click();
  await page.getByRole('button', { name: 'Send a test' }).click();
  await page.getByRole('textbox', { name: 'Send the test to' }).fill('tester@example.com');
  await page.route(`${API}/notifications/test`, (route) => route.fulfill({ status: 422, json: { code: 'cff_test_failed', message: 'The test email was not sent: no answer.', data: { status: 422, reason: 'mail_exception' } } }));
  await page.getByRole('dialog').getByRole('button', { name: 'Send test' }).click();
  await expect(page.getByRole('dialog').getByRole('alert')).toHaveText('The test email was not sent: no answer.');
  await page.unroute(`${API}/notifications/test`);
  await page.getByRole('dialog').getByRole('button', { name: 'Send test' }).click();
  await expect(page.getByText('Test email sent to tester@example.com.')).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('panel inbox: emails that were not sent are announced, listed and can be sent again', async ({ page }) => {
  const problems = watch(page);
  await publishForm(page, { schema: { schemaVersion: 1, bot: { name: 'Assistant' }, steps: [{ id: 's1', key: 'name', type: 'short_text', label: 'Your name', messages: ['Your name?'] }], endings: [{ id: 'e1', type: 'message', messages: ['Bye'] }] } }).then(async (form) => {
    await page.goto(`/chat/${form.slug}`);
    await page.getByRole('textbox', { name: 'Your name' }).fill('Ann');
    await page.getByRole('textbox', { name: 'Your name' }).press('Enter');
    await expect(page.locator('.ending .bubble')).toHaveText('Bye');
  });
  await page.route(`${API}/notifications/summary`, (route) => route.fulfill({ json: { failed: 2, retrying: 1, days: 7 } }));
  await login(page, '/admin/chatflow/submissions');
  await expect(page.getByText('Submissions with an email that could not be sent in the last 7 days: 2.')).toBeVisible();
  await page.getByRole('button', { name: 'Show the ones being tried again' }).click();
  await expect(page).toHaveURL(/delivery=retrying/);
  await page.getByRole('button', { name: 'Show the ones not sent' }).click();
  await expect(page).toHaveURL(/delivery=failed/);
  await expect(page.getByText('Nothing matches.')).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).first().click();
  await expect(page.getByRole('tab', { name: 'Completed' })).toHaveAttribute('aria-selected', 'true');

  // One that waits for its next automatic attempt can be sent right away.
  const retried: unknown[] = [];
  await page.route(`${API}/submissions/*/activity?**`, (route) => route.fulfill({ json: { deliveries: [{ id: 5, channel: 'admin_mail', destination_id: 'admin_1', status: 'pending', attempts: 1, last_error: 'mail_exception', created_at: '2026-12-01 10:00:00' }], items: [], page: 1, perPage: 50 } }));
  await page.route(`${API}/submissions/*/retry`, (route) => { retried.push(route.request().postDataJSON()); return route.fulfill({ json: { queued: true } }); });
  await page.getByRole('link', { name: /Response #\d+/ }).first().click();
  await page.getByRole('tab', { name: 'Emails' }).click();
  await expect(page.getByRole('row', { name: /Email to your team.*Being tried again/ })).toContainText('The mail server refused it or did not answer.');
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect.poll(() => retried).toEqual([{ deliveryId: 5 }]);
  expect(problems).toEqual([]);
});
