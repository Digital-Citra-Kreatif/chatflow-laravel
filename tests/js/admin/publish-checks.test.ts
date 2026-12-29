import { describe, expect, it } from 'vitest';
import type { FormDTO } from '../../../resources/js/builder/api';
import { addressProblem, publishChecks } from '../../../resources/js/builder/publishChecks';

describe('addresses in endings', () => {
  it.each(['', '/thanks', 'https://shop.example.org/thanks', 'https://shop.example.org:8443/?n={{name|dear friend}}', 'https://wa.me/62811?text=Hello there {{name}}', 'http://site.test/done'])('accepts %s', (url) => {
    expect(addressProblem(url, 'http://site.test/')).toBe('');
  });
  it.each([
    ['shop.example.org/thanks', 'Start the address with https://'],
    ['//shop.example.org', 'Start the address with https://'],
    ['javascript:alert(1)', 'Start the address with https://'],
    ['http://shop.example.org/', 'Use an https:// address'],
    ['http://site.test.example.org/', 'Use an https:// address'],
    ['https://user:pass@shop.example.org/', 'user name or password'],
    ['https://{{region}}.example.org/', 'an answer can only fill in what comes after it'],
    ['https://shop.example.org{{path}}', 'an answer can only fill in what comes after it'],
    ['https://my shop.example.org/', 'not a complete web address'],
    ['https:///thanks', 'not a complete web address'],
    ['https://shop.example.org/%0d%0aX', 'line break'],
  ])('refuses %s', (url, reason) => {
    expect(addressProblem(url, 'http://site.test/')).toContain(reason);
  });
  it('leaves a host that comes from an answer to the form’s allowed hosts', () => {
    expect(addressProblem('https://{{region}}.example.org/', '', ['id.example.org'])).toBe('');
  });
});

describe('checks before publishing', () => {
  it('names the ending and the button whose address cannot work', () => {
    const form = {
      settings: {},
      schema: { steps: [], endings: [
        { id: 'a', type: 'redirect', url: 'https://shop.example.org/' },
        { id: 'b', type: 'redirect', url: 'http://shop.example.org/' },
        { id: 'c', type: 'message', url: 'ignored', messages: ['Bye'], buttons: [{ id: 'x', label: 'Shop', action: 'link', url: 'shop.example.org' }, { id: 'y', label: 'Again', action: 'restart' }] },
      ] },
    } as unknown as FormDTO;
    expect(publishChecks(form).map((check) => check.text)).toEqual([
      'Ending 2 · Redirect to website: visitors will not be redirected. Use an https:// address: visitors are not sent to an insecure one.',
      'Ending 3 · Bye: the button “Shop” will not show. Start the address with https://',
    ]);
  });
});
