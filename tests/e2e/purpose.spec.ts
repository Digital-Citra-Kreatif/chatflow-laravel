import { expect, test, type Page } from '@playwright/test';
import { login, publishForm, watch } from './helpers';

const schema = (prompt: string, ending: string) => ({
  schemaVersion: 1, bot: { name: 'Studio' },
  steps: [
    { id: 's1', key: 'topic', type: 'short_text', label: prompt, messages: [prompt], required: true },
    { id: 's2', key: 'email', type: 'email', label: 'Contact email', messages: ['Contact email?'], required: true,
      showIf: { field: 'topic', source: 'answer', op: 'eq', value: 'Contact me' } },
  ],
  endings: [{ id: 'e1', type: 'message', messages: [ending + ' {{topic}}'] }],
});
const question = 'How can we help?';
async function setup(page: Page, language = 'site') {
  const quote = await publishForm(page, { title: 'Studio pricing', schema: schema('What project?', 'Quote received') });
  const help = await publishForm(page, { title: 'Studio assistance', schema: schema('What issue?', 'Support received') });
  const purpose = { question, choices: [{ label: 'Request a quote', formId: quote.id }, { label: 'Get support', formId: help.id }] };
  const opener = await publishForm(page, { title: 'Studio', schema: schema('Unused', 'Unused'), settings: { purpose, language } });
  return { quote, help, opener };
}

test('change purpose in place, with separate destination sessions, conditions and one submit each', async ({ page }) => {
  const problems = watch(page);
  // The opener speaks Indonesian. A destination following the site should switch back to English.
  const { quote, help, opener } = await setup(page, 'id');
  const starts: number[] = [], submits: string[] = [];
  page.on('request', request => {
    if (request.url().endsWith('/sessions') && request.method() === 'POST') starts.push(request.postDataJSON().formId);
    if (request.url().endsWith('/submit')) submits.push(request.url());
  });
  const url = `/chat/${opener.slug}?utm_campaign=studio`;
  await page.goto(url);
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click();
  await click('Get support');
  await expect(page.getByRole('textbox', { name: 'What issue?' })).toBeVisible();
  await expect(page.locator('button.bubble.user small')).toContainText('Edit');
  await page.locator('button.bubble.user').click();
  await click('Request a quote');
  const project = page.getByRole('textbox', { name: 'What project?' });
  await expect(project).toBeVisible();
  await expect(page.locator('.bubble.bot', { hasText: question })).toHaveCount(1);
  await expect(page.locator('button.bubble.user')).toContainText('Request a quote');
  await expect(page.locator('.chat')).not.toContainText('What issue?');
  await project.fill('Contact me');
  await project.press('Enter');
  const email = page.getByRole('textbox', { name: 'Contact email' });
  await email.fill('invalid');
  await email.press('Enter');
  await expect(email).toBeVisible();
  expect(submits).toHaveLength(0);
  await email.fill('visitor@example.org');
  await email.press('Enter');
  await expect(page.locator('.ending .bubble')).toHaveText('Quote received Contact me');
  await expect(page).toHaveURL(url);
  await page.reload();
  await click('Get support');
  const issue = page.getByRole('textbox', { name: 'What issue?' });
  await expect(issue).toHaveValue('');
  await issue.fill('Access');
  await issue.press('Enter');
  await expect(page.locator('.ending .bubble')).toHaveText('Support received Access');
  expect(starts).toEqual([quote.id, help.id]);
  expect(new Set(submits).size).toBe(2);
  expect(submits).toHaveLength(2);
  expect(problems).toEqual([]);
});

test('stale published choices cannot silently route elsewhere', async ({ page }) => {
  const { opener } = await setup(page);
  await page.goto(`/chat/${opener.slug}`);
  const choice = page.getByRole('button', { name: 'Get support' });
  await expect(choice).toBeVisible();
  await publishForm(page, { id: opener.id, schema: schema('Regular question', 'Done') });
  await choice.click();
  await expect(page.getByRole('alert')).toContainText('unavailable');
  await expect(choice).toBeEnabled();
  await expect(page.getByRole('textbox')).toHaveCount(0);
});

test('published destinations are editable in both builders', async ({ page }) => {
  const { opener, quote } = await setup(page);
  await login(page, `/admin/chatflow/forms/${opener.id}`);
  await page.getByRole('tab', { name: 'Settings' }).click();
  await expect(page.getByRole('combobox', { name: 'Form for choice 1' })).toContainText('Studio pricing');
  const answer = page.getByRole('textbox', { name: 'Choice 1' });
  const destination = page.getByRole('combobox', { name: 'Form for choice 1' });
  await expect(page.getByText('Visitor answer', { exact: true }).first()).toBeVisible();
  await expect.poll(async () => Math.abs((await answer.boundingBox())!.y - (await destination.boundingBox())!.y)).toBeLessThan(3);
  await answer.fill('Ask for a price');
  await page.getByRole('button', { name: 'Publish', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Publish new version' }).click();
  await expect(page.getByText('Published. Visitors now get this version.')).toBeVisible();
  await login(page, `/chatflow/admin?page=cff-builder&formId=${opener.id}`);
  await page.getByRole('button', { name: 'Form settings', exact: true }).click();
  await expect(page.getByLabel('Choice 1', { exact: true })).toHaveValue('Ask for a price');
  await expect(page.getByLabel('Form for choice 1', { exact: true })).toHaveValue(String(quote.id));
});

test('phone editors keep all sections reachable and group each opening answer with its form', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const { opener, quote, help } = await setup(page);
  await login(page, `/admin/chatflow/forms/${opener.id}`);
  const tabs = page.getByRole('tablist');
  await expect(page.getByRole('tab', { name: 'Preview' })).toBeInViewport();
  expect(await tabs.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
  const question = page.locator('[data-step-id]').first();
  await expect(question).toBeHidden();
  await expect(page.locator('dd').filter({ hasText: 'Studio pricing' })).toBeVisible();
  await page.getByRole('button', { name: /Regular questions/ }).click();
  await question.click();
  await expect(page.getByLabel('Bot message', { exact: true })).toBeInViewport();
  await page.getByRole('button', { name: 'Back to questions' }).click();
  await expect(question).toBeFocused();

  await page.getByRole('button', { name: 'Edit opening question' }).click();
  const destination = page.getByRole('combobox', { name: 'Form for choice 1' });
  await expect(destination).toContainText('Studio pricing');
  const answer = page.getByRole('textbox', { name: 'Choice 1' });
  await expect(answer).toBeVisible();
  expect((await destination.boundingBox())!.y).toBeGreaterThan((await answer.boundingBox())!.y);
  await destination.click();
  await expect(page.getByRole('option', { name: `Studio assistance (#${help.id})`, exact: true })).toHaveCount(0);
  await page.keyboard.press('Escape');

  await login(page, `/chatflow/admin?page=cff-builder&formId=${opener.id}`);
  await expect(page.locator('dd').filter({ hasText: 'Studio pricing' })).toBeVisible();
  await expect(page.locator('[data-step-id]').first()).toBeHidden();
  await page.getByRole('button', { name: 'Edit opening question' }).click();
  await expect(page.getByLabel('Form for choice 1', { exact: true })).toHaveValue(String(quote.id));
  expect(await page.locator('.cff-tabs:visible').evaluateAll(nodes => nodes.every(node => node.scrollWidth <= node.clientWidth))).toBe(true);
});
