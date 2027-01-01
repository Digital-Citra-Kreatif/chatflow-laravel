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
