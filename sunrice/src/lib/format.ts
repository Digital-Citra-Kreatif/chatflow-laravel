import { formatDateTime as panelDateTime } from '@imajiner/admin-sdk/ui';
import { __, sprintf } from '@/lib/i18n';

/** Dates and numbers in the panel's language. Server times are UTC ("2026-10-30 13:48:49"). */
export function parseUtc(value: string | null | undefined): Date | null {
  if (!value) return null;
  const date = new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(value) ? value : `${value.replace(' ', 'T')}Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** "19 Oct 2026, 14:30", as everywhere in the panel; "—" without a date. */
export function formatDateTime(value: string | null | undefined): string {
  return panelDateTime(parseUtc(value));
}

/** The panel's language for Intl. Plain "en" would be American: the panel writes its dates and lists the British way. */
function panelLocale(): string {
  const lang = document.documentElement.lang || 'en';
  return lang === 'en' ? 'en-GB' : lang;
}

/** "45 seconds", "3 minutes 20 seconds", "2 hours 5 minutes": the two largest units. */
export function formatDuration(milliseconds: number): string {
  const seconds = Math.max(0, Math.round(milliseconds / 1000));
  const parts: [Intl.NumberFormatOptions['unit'], number][] = seconds < 3600
    ? [['minute', Math.floor(seconds / 60)], ['second', seconds % 60]]
    : [['hour', Math.floor(seconds / 3600)], ['minute', Math.floor((seconds % 3600) / 60)]];
  const said = parts.filter(([, value]) => value > 0);
  return (said.length ? said : [['second', 0] as const])
    .map(([unit, value]) => new Intl.NumberFormat(panelLocale(), { style: 'unit', unit, unitDisplay: 'long' }).format(value)).join(' ');
}

/** A language by name in the panel's language: "en_US" is "English". */
export function languageName(code: string): string {
  const language = code.split(/[-_]/)[0]!;
  try {
    return new Intl.DisplayNames([panelLocale()], { type: 'language' }).of(language) ?? code;
  } catch {
    return code;
  }
}

/** What staff call a submission. */
export function responseLabel(id: number): string {
  return sprintf(__('Response #%d'), id);
}

/** "3 hours ago", "in 2 days"; "" without a date. */
export function relativeTime(value: string | null | undefined, now: Date = new Date()): string {
  const date = parseUtc(value);
  if (!date) return '';
  const seconds = Math.round((date.getTime() - now.getTime()) / 1000);
  const units: [Intl.RelativeTimeFormatUnit, number][] = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
  const format = new Intl.RelativeTimeFormat(panelLocale(), { numeric: 'auto' });
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return format.format(Math.round(seconds / size), unit);
  }
  return format.format(0, 'minute');
}

export function formatPercent(value: number): string {
  return new Intl.NumberFormat(panelLocale(), { style: 'percent', maximumFractionDigits: 1 }).format(value / 100);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat(panelLocale()).format(value);
}

/** A choice question's option labels, by the value each is stored as. */
export type OptionLabels = Readonly<Record<string, string>>;

export function optionLabels(step: { options?: readonly { value: string; label: string }[] } | undefined): OptionLabels | undefined {
  return step?.options?.length ? Object.fromEntries(step.options.map((option) => [option.value, option.label])) : undefined;
}

/**
 * An answer for reading: yes/no answers as words; a choice as the label the visitor chose ("Something else", not
 * "something_else"), "Other" with what was typed; lists and objects as the shared displayValue() writes them.
 */
export function answerText(value: unknown, display: (value: unknown) => string, options?: OptionLabels): string {
  if (value === true) return __('Yes');
  if (value === false) return __('No');
  return display(options ? labelled(value, options) : value);
}

function labelled(value: unknown, options: OptionLabels): unknown {
  if (typeof value === 'string') return Object.prototype.hasOwnProperty.call(options, value) ? options[value] : value;
  if (Array.isArray(value)) return value.map((item) => labelled(item, options));
  if (value && typeof value === 'object') {
    const choice = value as { value?: unknown; other?: unknown };
    if (typeof choice.value === 'string' && typeof choice.other === 'string') return `${labelled(choice.value, options) as string}: ${choice.other}`;
  }
  return value;
}
