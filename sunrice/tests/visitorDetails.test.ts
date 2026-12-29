import { describe, expect, it } from 'vitest';
import { visitorDetails } from '@/lib/visitorDetails';

describe('visitor details on a submission', () => {
  it('reads as a table, in a fixed order', () => {
    expect(visitorDetails({
      ip: '203.0.113.0', utm: { campaign: 'june', source: 'news' }, click_ids: { gclid: 'abc' }, referrer: '', page_url: 'https://site.test/offer',
      query: 'ref=red%20shoes&flag=&a%5B%5D=1', duration_ms: 1200, context: { hidden: {} }, custom: 'x',
    })).toEqual([
      { label: 'Page', value: 'https://site.test/offer' },
      { label: 'Campaign source', value: 'news' },
      { label: 'Campaign name', value: 'june' },
      { label: 'Google Ads click', value: 'abc' },
      { label: 'Address parameters', value: 'ref = red shoes\nflag\na[] = 1' },
      { label: 'IP address', value: '203.0.113.0' },
      { label: 'custom', value: 'x' },
    ]);
  });

  it('is empty when nothing was stored', () => {
    expect(visitorDetails({ duration_ms: 1200 })).toEqual([]);
  });
});
