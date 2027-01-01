import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { ApiError, useAdminApi, type FormDTO } from '@/lib/api';
import { formSettingDescriptors } from '@/lib/formSettings';
import { failureText, problemsIn, stillWrong, type Issue } from '@/lib/problems';
import { fromSiteInput, toSiteInput } from '@chatflow/builder/siteTime';

const form = {
  id: 7, title: 'Contact', draftRevision: 1, version: 0, status: 'draft',
  schema: {
    schemaVersion: 1, bot: { name: 'Bot' }, variables: [{ key: 'Score', type: 'number' }],
    steps: [
      { id: 's1', key: 'name', type: 'short_text', label: 'Your name', messages: ['Name?'], validation: { minLength: 20, maxLength: 10 } },
      { id: 's2', key: 'plan', type: 'single_choice', label: 'Plan', messages: ['Plan?'], options: [{ id: 'o1', label: 'Pro', value: 'pro' }, { id: 'o2', label: 'Team', value: 'pro' }], logic: [{ if: { all: [{ field: 'gone', op: 'eq', value: 1 }] }, then: { action: 'jump', to: 's1' } }] },
    ],
    endings: [{ id: 'e1', type: 'redirect', messages: [] }],
  },
  settings: { appearance: { radius: 9999 }, notifications: { admin: [{ id: 'a1', to: ['nope'], subject: 'New lead', body: '' }] } },
} as unknown as FormDTO;
const issue = (path: string, code: string, extra: Partial<Issue> = {}): Issue => ({ path, code, message: 'As the server says it.', ...extra });
const one = (problem: Issue) => problemsIn(form, [problem])[0]!;

describe('what a refused save says is wrong', () => {
  it('names the submit limit text in the panel language even for an English form', () => {
    const lang = document.documentElement.lang;
    try {
      document.documentElement.lang = 'id';
      expect(one(issue('/phrases/submitRateLimited', 'schema')).where).toContain('Terlalu banyak kiriman dari jaringan Anda');
    } finally {
      document.documentElement.lang = lang;
    }
  });

  it('shows the localized upload limit on the affected question', () => {
    expect(one(issue('/steps/1/type', 'upload_limit'))).toMatchObject({ tab: 'build', stepId: 's2', text: 'As the server says it.' });
  });

  it('finds the field, its tab and its name', () => {
    expect(one(issue('/appearance/radius', 'schema', { rule: 'maximum', limit: 32 }))).toMatchObject({ path: 'settings.appearance.radius', tab: 'design', where: 'Design · Corner radius (px)', text: 'Enter 32 or less.' });
    expect(one(issue('/steps/0/key', 'immutable'))).toMatchObject({ path: 'schema.steps.s1.key', tab: 'build', part: 'advanced', stepId: 's1', where: 'Questions · Your name · Field key' });
    expect(one(issue('/steps/1/options/1/value', 'duplicate'))).toMatchObject({ path: 'schema.steps.s2.options.o2.value', part: 'content', stepId: 's2' });
    expect(one(issue('/steps/1/logic/0/if/all/0/field', 'unknown_field'))).toMatchObject({ tab: 'build', part: 'logic', stepId: 's2' });
    expect(one(issue('/endings/0/url', 'missing_url'))).toMatchObject({ path: 'schema.endings.e1.url', tab: 'endings', text: 'Enter the address visitors go to.' });
    expect(one(issue('/variables/0/key', 'schema', { rule: 'pattern' }))).toMatchObject({ tab: 'logic', where: 'Logic · Variables · Score' });
    expect(one(issue('/notifications/admin/0/to/0', 'schema', { rule: 'format' }))).toMatchObject({ tab: 'emails', where: 'Emails · Admin notifications · New lead' });
    expect(one(issue('/title', 'missing_title'))).toMatchObject({ path: 'title', tab: null, where: 'Form name', text: 'Give the form a name.' });
  });

  it('shows two values that contradict each other at the second, and a missing one at its own field', () => {
    expect(one(issue('/steps/0/validation', 'invalid_range'))).toMatchObject({ path: 'schema.steps.s1.validation.maxLength', part: 'validation', text: 'This must not be lower than the minimum.' });
    expect(one(issue('/endings/0', 'schema', { rule: 'required', missing: ['url'] })).path).toBe('schema.endings.e1.url');
  });

  it('never shows what the server says about its own data', () => {
    expect(one(issue('/appearance/radius', 'schema', { rule: 'something_new' })).text).toBe('This can’t be saved as it is. Check it and change it.');
  });

  it('lists them in the order of the tabs', () => {
    expect(problemsIn(form, [issue('/appearance/radius', 'schema'), issue('/endings/0/url', 'missing_url'), issue('/title', 'missing_title')]).map((problem) => problem.tab)).toEqual([null, 'endings', 'design']);
  });

  it('is over for a field once its value changes, also when the questions moved', () => {
    const problems = problemsIn(form, [issue('/appearance/radius', 'schema'), issue('/steps/0/validation', 'invalid_range')]);
    const next = structuredClone(form);
    next.schema.steps.reverse();
    expect(stillWrong(problems, form, next)).toHaveLength(2);
    next.schema.steps[1]!.validation!.minLength = 5;
    expect(stillWrong(problems, form, next).map((problem) => problem.path)).toEqual(['settings.appearance.radius']);
  });

  it('points at the fields when there are any', () => {
    expect(failureText(new ApiError('cff_invalid_schema', 'Schema validation failed.', 422, { errors: [issue('/bot', 'schema')] }))).toBe('Check the marked fields.');
    expect(failureText(new ApiError('cff_forbidden', 'Not allowed.', 403))).toBe('Not allowed.');
  });
});

describe('the panel’s API client', () => {
  afterEach(() => vi.unstubAllGlobals());
  const client = () => renderHook(() => useAdminApi({ restUrl: 'https://site.test/api/' } as never)).result.current;
  const refusal = (promise: Promise<unknown>) => promise.then(() => null, (error: ApiError) => ({ code: error.code, errors: error.data.errors }));

  it('refuses a form without a name before it is sent', async () => {
    const fetch = vi.fn();
    vi.stubGlobal('fetch', fetch);
    expect(await refusal(client().request('admin/forms/7', 'PUT', { title: '  ' }))).toMatchObject({ code: 'cff_invalid_schema', errors: [{ path: '/title', code: 'missing_title' }] });
    expect(fetch).not.toHaveBeenCalled();
  });

  it('names the field of a key that was used before', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ code: 'cff_immutable_id', message: 'Taken.', data: { status: 422, path: '/steps/0/key' } }), { status: 422, headers: { 'Content-Type': 'application/json' } })));
    expect(await refusal(client().request('admin/forms/7', 'PUT', { title: 'Contact' }))).toMatchObject({ code: 'cff_invalid_schema', errors: [{ path: '/steps/0/key', code: 'immutable' }] });
  });
});

describe('the date a form closes', () => {
  it('is typed in the site’s time zone and stored as the server takes it', () => {
    const setting = formSettingDescriptors({}, undefined, 'en', 'Asia/Jakarta').find((item) => item.path === 'settings.limits.closesAt')!;
    expect(setting).toMatchObject({ kind: 'datetime', timezone: 'Asia/Jakarta' });
    const stored = fromSiteInput('2027-01-05T17:00', setting.timezone);
    expect(new Date(stored!).toISOString()).toBe('2027-01-05T10:00:00.000Z');
    expect(toSiteInput(stored, setting.timezone)).toBe('2027-01-05T17:00');
  });
});
