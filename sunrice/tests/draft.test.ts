import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { ApiError, type AdminApi, type FormDTO } from '@/lib/api';
import { useDraft } from '@/lib/draft';

vi.mock('@imajiner/admin-sdk/ui', () => ({ useUnsavedChanges: () => undefined }));
beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

const step = (id: string, minLength: number) => ({ id, key: id, type: 'short_text', label: id, messages: ['?'], validation: { minLength } });
const form = { id: 7, title: 'Contact', draftRevision: 1, version: 0, status: 'draft', settings: {}, schema: { schemaVersion: 1, bot: { name: 'Bot' }, steps: [step('s1', 1), step('s2', 1)], endings: [] } } as unknown as FormDTO;
const refusal = new ApiError('cff_invalid_schema', 'Refused.', 422, { errors: [{ path: '/steps/1/validation/minLength', code: 'schema', rule: 'maximum', limit: 9, message: 'm' }] });

/** The draft with a save on its way that answers when told to. */
function saving() {
  const saves: { reject: (error: Error) => void }[] = [];
  const api = { request: (_path: string, method?: string) => (method === 'PUT' ? new Promise((_resolve, reject) => saves.push({ reject })) : Promise.resolve({})) } as unknown as AdminApi;
  const { result } = renderHook(() => useDraft(api, form));
  const edit = (change: (next: FormDTO) => void) => act(() => result.current.edit((value) => { change(value); return value; }));
  edit((next) => { next.schema.steps[1]!.validation!.minLength = 50; });
  act(() => result.current.saveNow());
  return { result, saves, edit };
}

it('marks the question that was refused, also when the questions moved while saving', async () => {
  const { result, saves, edit } = saving();
  edit((next) => { next.schema.steps.reverse(); });
  await act(async () => saves[0]!.reject(refusal));
  expect(result.current.problems.map((problem) => problem.path)).toEqual(['schema.steps.s2.validation.minLength']);
});

it('marks nothing and saves again when the value was corrected while saving', async () => {
  const { result, saves, edit } = saving();
  edit((next) => { next.schema.steps[1]!.validation!.minLength = 5; });
  await act(async () => saves[0]!.reject(refusal));
  expect(result.current.problems).toEqual([]);
  await act(async () => { await vi.advanceTimersByTimeAsync(3000); });
  expect(saves).toHaveLength(2);
  // Refused as it is now: it waits for the next edit.
  await act(async () => saves[1]!.reject(refusal));
  await act(async () => { await vi.advanceTimersByTimeAsync(9000); });
  expect(saves).toHaveLength(2);
});

it('is editable again after a publish that met the lock, also without unsaved edits', async () => {
  const api = { request: (path: string) => (path.endsWith('/publish') ? Promise.reject(new ApiError('cff_form_locked', 'Locked.', 409)) : Promise.resolve(path.endsWith('/lock') ? {} : structuredClone(form))) } as unknown as AdminApi;
  const { result } = renderHook(() => useDraft(api, form));
  await act(async () => { await result.current.controller.publish().catch(() => undefined); });
  expect(result.current.locked).toBe(true);
  await act(async () => { await vi.advanceTimersByTimeAsync(60_000); });
  expect(result.current.locked).toBe(false);
});
