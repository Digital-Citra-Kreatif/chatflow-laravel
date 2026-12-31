// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { ApiError, type AdminApi } from '../../resources/js/builder/api';
import { holdLock, saved } from '../../resources/js/builder/lock';

let refused = false;
const asked = vi.fn();
const left = vi.fn();
const api = {
  request: async () => {
    asked();
    if (refused) throw new ApiError('cff_form_locked', 'Taken', 409);
    return true;
  },
  leave: left,
} as unknown as AdminApi;
const events = { acquired: vi.fn(), refused: vi.fn(), idle: () => Promise.resolve() };
let stop = () => {};

beforeEach(() => { vi.useFakeTimers(); refused = false; vi.clearAllMocks(); localStorage.clear(); });
afterEach(() => { stop(); vi.useRealTimers(); });

it('holds the form and gives it back on leaving', async () => {
  stop = holdLock(api, 7, events);
  await vi.advanceTimersByTimeAsync(0);
  expect(events.acquired).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(60_000);
  expect(asked).toHaveBeenCalledTimes(2);
  stop();
  await vi.advanceTimersByTimeAsync(0);
  expect(left).toHaveBeenCalledExactlyOnceWith('admin/forms/7/lock');
  await vi.advanceTimersByTimeAsync(600_000);
  expect(asked).toHaveBeenCalledTimes(2);
});

it('gives it back when the tab closes, and takes it again when the page returns', async () => {
  stop = holdLock(api, 7, events);
  await vi.advanceTimersByTimeAsync(0);
  window.dispatchEvent(new Event('pagehide'));
  expect(left).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(120_000);
  expect(asked).toHaveBeenCalledTimes(1);
  window.dispatchEvent(Object.assign(new Event('pageshow'), { persisted: true }));
  await vi.advanceTimersByTimeAsync(0);
  expect(asked).toHaveBeenCalledTimes(2);
});

it('gives it back when the tab closes before the answer is there', async () => {
  let answer = () => {};
  stop = holdLock({ request: () => new Promise((resolve) => { asked(); answer = () => resolve(true); }), leave: left } as unknown as AdminApi, 7, events);
  window.dispatchEvent(new Event('pagehide'));
  expect(left).toHaveBeenCalledTimes(1);
  answer();
  await vi.advanceTimersByTimeAsync(120_000);
  expect(left).toHaveBeenCalledTimes(2);
  expect(events.acquired).not.toHaveBeenCalled();
  expect(asked).toHaveBeenCalledTimes(1);
});

it('asks often while a colleague has the form, and never gives back what it does not have', async () => {
  refused = true;
  stop = holdLock(api, 7, events);
  await vi.advanceTimersByTimeAsync(0);
  expect(events.refused).toHaveBeenCalledTimes(1);
  refused = false;
  await vi.advanceTimersByTimeAsync(10_000);
  expect(events.acquired).toHaveBeenCalledTimes(1);
  refused = true;
  await vi.advanceTimersByTimeAsync(60_000);
  stop();
  await vi.advanceTimersByTimeAsync(0);
  expect(left).not.toHaveBeenCalled();
});

it('waits for the save on its way, which would take the form again', async () => {
  const listeners = new Set<() => void>();
  const draft = { state: { saving: true }, subscribe: (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; } };
  stop = holdLock(api, 7, { ...events, idle: () => saved(draft) });
  await vi.advanceTimersByTimeAsync(0);
  stop();
  await vi.advanceTimersByTimeAsync(5_000);
  expect(left).not.toHaveBeenCalled();
  draft.state.saving = false;
  listeners.forEach((listener) => listener());
  await vi.advanceTimersByTimeAsync(0);
  expect(left).toHaveBeenCalledTimes(1);
});

it('takes the form again soon when the author closes another tab with it', async () => {
  stop = holdLock(api, 7, events);
  await vi.advanceTimersByTimeAsync(0);
  window.dispatchEvent(new StorageEvent('storage', { key: 'chatflow-left-7', newValue: '1' }));
  await vi.advanceTimersByTimeAsync(1_000);
  expect(asked).toHaveBeenCalledTimes(2);
});
