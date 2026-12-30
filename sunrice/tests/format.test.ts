import { afterEach, describe, expect, it, vi } from 'vitest';
import { displayValue } from '@chatflow/submissions/model';
import { answerText, formatDateTime, formatDuration, formatPercent, languageName, optionLabels, relativeTime } from '@/lib/format';

vi.mock('@imajiner/admin-sdk/ui', () => ({ formatDateTime: (value: Date | null) => value?.toISOString() ?? '—' }));
afterEach(() => { document.documentElement.lang = ''; });

describe('dates, times and names in the panel’s language', () => {
  it('reads the server’s times as UTC', () => {
    expect(formatDateTime('2026-10-19 07:30:00')).toBe('2026-10-19T07:30:00.000Z');
    expect(formatDateTime(null)).toBe('—');
  });

  it('writes how long something took in words', () => {
    expect(formatDuration(206_000)).toBe('3 minutes 26 seconds');
    expect(formatDuration(1_000)).toBe('1 second');
    expect(formatDuration(120_000)).toBe('2 minutes');
    expect(formatDuration(0)).toBe('0 seconds');
    expect(formatDuration(7_505_000)).toBe('2 hours 5 minutes');
    document.documentElement.lang = 'id';
    expect(formatDuration(206_000)).toBe('3 menit 26 detik');
  });

  it('follows the panel, not the browser', () => {
    document.documentElement.lang = 'id';
    expect(relativeTime('2026-10-19 07:30:00', new Date('2026-10-19T10:30:00Z'))).toBe('3 jam yang lalu');
    expect(formatPercent(66.7)).toBe('66,7%');
    expect(languageName('en_US')).toBe('Inggris');
    document.documentElement.lang = 'en';
    expect(languageName('en_US')).toBe('English');
    expect(languageName('id')).toBe('Indonesian');
  });
});

describe('answers for reading', () => {
  const step = { options: [{ value: 'something_else', label: 'Something else' }, { value: 'pro', label: 'Pro plan' }, { value: 'other', label: 'Other' }] };
  const labels = optionLabels(step);

  it('shows a choice as the label the visitor chose', () => {
    expect(answerText('something_else', displayValue, labels)).toBe('Something else');
    expect(answerText(['pro', 'something_else'], displayValue, labels)).toBe('Pro plan, Something else');
    expect(answerText({ value: 'other', other: 'A friend told me' }, displayValue, labels)).toBe('Other: A friend told me');
  });

  it('leaves what has no option as it is', () => {
    // A value since taken out of the form, a typed answer, and a question without options.
    expect(answerText('retired_plan', displayValue, labels)).toBe('retired_plan');
    expect(answerText('Ada', displayValue, undefined)).toBe('Ada');
    expect(optionLabels({ options: [] })).toBeUndefined();
    expect(optionLabels(undefined)).toBeUndefined();
    expect(answerText(true, displayValue, labels)).toBe('Yes');
  });

  it('does not take an inherited name for an option', () => {
    expect(answerText('constructor', displayValue, labels)).toBe('constructor');
  });
});
