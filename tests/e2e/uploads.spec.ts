import { expect, test } from '@playwright/test';
import { login, publishForm } from './helpers';

const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAMAAAADCAIAAADZSiLoAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAAC0lEQVQImWNgwAcAAB4AAe72cCEAAAAASUVORK5CYII=', 'base64');
const evidence = process.env.CHATFLOW_ATTACHMENT_EVIDENCE;
const schema = {
  schemaVersion: 1, bot: { name: 'Studio' },
  steps: [
    { id: 'file', key: 'attachment', type: 'file_upload', label: 'Attachment', messages: ['Would you like to attach a reference?'] },
    { id: 'topic', key: 'topic', type: 'short_text', label: 'Project', messages: ['What are you planning?'], required: true },
  ],
  endings: [{ id: 'done', type: 'message', messages: ['Thank you!'] }],
};

for (const width of [390, 1280]) test(`private attachment, direct skip and routed retry at ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 840 });
  const form = await publishForm(page, { title: 'Studio brief', schema });
  const other = await publishForm(page, { title: 'General inquiry', schema });
  const opener = await publishForm(page, { title: 'Studio chat', schema, settings: {
    purpose: { question: 'How can we help?', choices: [{ label: 'Plan a project', formId: form.id }, { label: 'Ask a question', formId: other.id }] },
  } });
  await page.goto(`/chat/${form.slug}`);
  await page.getByRole('button', { name: 'Skip', exact: true }).click();
  const project = page.getByRole('textbox', { name: 'Project' });
  await project.fill('No attachment');
  await project.press('Enter');
  await expect(page.locator('.ending .bubble')).toHaveText('Thank you!');
  await page.goto(`/chat/${opener.slug}`);
  await page.getByRole('button', { name: 'Plan a project' }).click();
  const file = page.locator('input[type=file]');
  await expect(file).toBeVisible();
  if (evidence) await page.screenshot({ path: `${evidence}/routed-${width}.png` });
  await page.route('**/uploads', route => route.abort(), { times: 1 });
  await file.setInputFiles({ name: 'example.png', mimeType: 'image/png', buffer: png });
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(project).toBeVisible();
  await page.locator('button.bubble.user').filter({ hasText: 'Uploaded file' }).click();
  await page.getByRole('button', { name: 'Remove file' }).click();
  await expect(project).toBeVisible();
  await page.locator('button.bubble.user').last().click();
  await file.setInputFiles({ name: 'example.png', mimeType: 'image/png', buffer: png });
  const topic = `New studio ${width}`;
  await project.fill(topic);
  await project.press('Enter');
  await expect(page.locator('.ending .bubble')).toHaveText('Thank you!');
  if (width === 390) return;
  for (const panel of [true, false]) {
    await login(page, panel ? `/admin/chatflow/submissions?formId=${form.id}` : '/chatflow/admin?page=cff-submissions');
    await page.getByRole('row').filter({ hasText: topic }).getByRole(panel ? 'link' : 'button', { name: /Response #\d+/ }).click();
    const download = page.getByRole('button', { name: 'Download attached file' });
    await expect(download).toBeVisible();
    if (evidence) await page.screenshot({ path: `${evidence}/inbox-${panel ? 'panel' : 'standalone'}.png` });
    const [saved] = await Promise.all([page.waitForEvent('download'), download.click()]);
    expect(saved.suggestedFilename()).toBe('attachment.png');
  }
});

for (const panel of [true, false]) test(`attachment deletion confirmations in ${panel ? 'panel' : 'standalone'} inbox`, async ({ page }) => {
  const surface = panel ? 'panel' : 'standalone';
  const form = await publishForm(page, { title: 'Studio brief', schema });
  const inbox = panel ? `/admin/chatflow/submissions?formId=${form.id}` : '/chatflow/admin?page=cff-submissions';
  const api = '/chatflow/api/v1/';
  for (const topic of ['Catalog', 'Brochure', 'Website']) {
    const post = (path: string, data: object, headers = {}) => page.request.post(api + path, { data, headers });
    const token = await (await post(`forms/${form.id}/start-token`, { version: form.version })).json();
    const session = await (await post('sessions', { formId: form.id, version: form.version, meta: {}, prefill: {} },
      { 'X-CFF-Start-Token': token.startToken, 'Idempotency-Key': crypto.randomUUID() })).json();
    const path = `sessions/${session.sessionId}`;
    const headers = { 'X-CFF-Request-Token': session.requestToken, 'Idempotency-Key': crypto.randomUUID() };
    const file = await page.request.post(api + path + '/uploads', { headers, multipart: {
      fieldId: 'file', file: { name: 'sample.png', mimeType: 'image/png', buffer: png },
    } });
    expect(file.ok()).toBeTruthy();
    const result = await post(path + '/submit', { version: session.version, revision: 0, answers: { attachment: (await file.json()).uploadId, topic: topic + ' ' + surface } }, headers);
    expect(result.ok()).toBeTruthy();
  }
  await login(page, inbox);
  const row = (topic: string) => page.getByRole('row').filter({ hasText: topic + ' ' + surface });
  await row('Website').getByRole(panel ? 'link' : 'button', { name: /Response #\d+/ }).click();
  const status = page.getByRole('combobox', { name: 'Status', exact: true });
  const choose = async (label: string) => {
    if (panel) {
      await status.click();
      await page.getByRole('option', { name: label, exact: true }).click();
    } else await status.selectOption({ label });
  };
  const spam = async () => {
    if (panel) {
      await page.getByRole('button', { name: 'Mark as…' }).click();
      await page.getByRole('menuitem', { name: 'Spam', exact: true }).click();
    } else await page.getByRole('button', { name: 'Mark spam', exact: true }).click();
  };
  const dialog = page.getByRole('alertdialog');
  const selectTwo = async () => {
    await page.goto(inbox);
    for (const topic of ['Catalog', 'Brochure']) await row(topic).getByRole('checkbox').click();
  };
  const writes: string[] = [];
  page.on('request', request => {
    if (/\/admin\/submissions\/(bulk|\d+)$/.test(request.url()) && ['PATCH', 'POST'].includes(request.method())) writes.push(request.method());
  });
  const confirm = async (action: () => Promise<void>, question: string, accept: boolean, button = 'Change status') => {
    const warning = question + ' This permanently deletes all attachments. Changing the status back won’t restore them.';
    if (panel) {
      await action();
      await expect(dialog).toContainText(warning);
      if (evidence && !accept) await page.screenshot({ path: `${evidence}/after-${button === 'Change status' ? 'detail' : 'bulk'}-${surface}.png` });
      await dialog.getByRole('button', { name: accept ? button : 'Cancel', exact: true }).click();
      await expect(dialog).toBeHidden();
    } else {
      const prompt = page.waitForEvent('dialog');
      const pending = action();
      const native = await prompt;
      const text = native.message();
      if (accept) await native.accept(); else await native.dismiss();
      await pending;
      expect(text).toBe(warning);
    }
  };
  await confirm(() => choose('Spam'), 'Change the status to “Spam”?', false);
  await confirm(() => choose('Abandoned'), 'Change the status to “Abandoned”?', false);
  await expect(page.getByRole('button', { name: 'Download attached file' })).toBeVisible();
  if (!panel && evidence) await page.screenshot({ path: `${evidence}/after-detail-standalone.png` });
  expect(writes).toEqual([]);
  const changed = page.waitForResponse(response => response.request().method() === 'PATCH' && /\/admin\/submissions\/\d+$/.test(response.url()));
  await confirm(() => choose('Abandoned'), 'Change the status to “Abandoned”?', true);
  expect((await changed).ok()).toBeTruthy();
  await selectTwo();
  await confirm(spam, 'Mark 2 submissions as spam?', false, 'Mark as spam');
  for (const topic of ['Catalog', 'Brochure']) await expect(row(topic).getByRole('checkbox')).toBeChecked();
  if (!panel && evidence) await page.screenshot({ path: `${evidence}/after-bulk-standalone.png` });
  expect(writes).toEqual(['PATCH']);
  const marked = page.waitForResponse(response => response.url().endsWith('/submissions/bulk'));
  await confirm(spam, 'Mark 2 submissions as spam?', true, 'Mark as spam');
  expect((await marked).ok()).toBeTruthy();
  await expect(row('Catalog')).toHaveCount(0);
  expect(writes).toEqual(['PATCH', 'POST']);
});
