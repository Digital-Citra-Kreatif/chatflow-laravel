import { __ } from '@/lib/i18n';

const text = (value: unknown): string => (value === null || value === undefined ? '' : typeof value === 'object' ? JSON.stringify(value) : String(value));

/** What was stored about the visitor, as label and value rows in reading order. Empty values are left out. */
export function visitorDetails(meta: Record<string, unknown>): { label: string; value: string }[] {
  const { utm, click_ids: clickIds, query, context: _context, duration_ms: _duration, ...rest } = meta;
  const group = (value: unknown) => (value && typeof value === 'object' ? value as Record<string, unknown> : {});
  const labels: Record<string, string> = {
    page_url: __('Page'), referrer: __('Came from'), landing_page: __('First page visited'), landing_referrer: __('First came from'),
    'utm.source': __('Campaign source'), 'utm.medium': __('Campaign medium'), 'utm.campaign': __('Campaign name'), 'utm.term': __('Campaign keyword'), 'utm.content': __('Campaign content'),
    'click_ids.gclid': __('Google Ads click'), 'click_ids.fbclid': __('Facebook click'), 'click_ids.msclkid': __('Microsoft Ads click'), 'click_ids.ttclid': __('TikTok click'),
    query: __('Address parameters'),
    ip: __('IP address'), country: __('Country'), locale: __('Browser language'), timezone: __('Time zone'),
    device_type: __('Device'), browser: __('Browser'), os: __('Operating system'), screen: __('Screen size'), user_agent: __('Browser identification'), user_id: __('Signed-in user ID'),
  };
  const values: Record<string, string> = {
    query: [...new URLSearchParams(text(query))].map(([name, value]) => (value ? `${name} = ${value}` : name)).join('\n'),
  };
  for (const [key, value] of Object.entries(rest)) values[key] = text(value);
  for (const [key, value] of Object.entries(group(utm))) values[`utm.${key}`] = text(value);
  for (const [key, value] of Object.entries(group(clickIds))) values[`click_ids.${key}`] = text(value);
  // Details this panel has no words for come last, under their own key.
  return [...new Set([...Object.keys(labels), ...Object.keys(values)])]
    .filter((key) => values[key])
    .map((key) => ({ label: labels[key] ?? key, value: values[key]! }));
}
