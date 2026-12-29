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

const step = (key: string, more: object = {}) => ({ id: `s_${key}`, key, type: 'short_text', label: key, messages: ['?'], required: false, ...more });
const TEAM = { notifications: { admin: [{ id: 'm', enabled: true, to: ['team@example.test'], subject: 'New', body: '{{all_answers}} {{admin_link}}' }] } };
const checked = (steps: object[], settings: object = TEAM, ending: object = {}) =>
  publishChecks({ settings, schema: { steps, endings: [{ id: 'end', type: 'message', messages: ['Bye'], ...ending }] } } as unknown as FormDTO).map((check) => check.text);

describe('checks before publishing', () => {
  it('has nothing to say about a form that works', () => {
    expect(checked([
      step('name'),
      step('vip', { type: 'yes_no', messages: ['Hi {{name|there}}, {{ answer:name }} {{meta:utm_source}}'] }),
      step('gift', { showIf: { all: [{ field: 'vip', op: 'eq', value: true }] }, logic: [{ if: { all: [] }, then: { action: 'show', to: 's_extra' } }] }),
      step('extra', { hiddenByDefault: true }),
    ])).toEqual([]);
  });
  it('names questions nobody gets', () => {
    expect(checked([
      step('a', { logic: [{ if: { all: [] }, then: { action: 'jump', to: 's_c' } }] }), step('b'),
      step('c'), step('d', { hiddenByDefault: true, logic: [{ if: { all: [] }, then: { action: 'show', to: 's_d' } }] }),
    ])).toEqual(['“b” is never asked: no path leads to it.', '“d” is never asked: no path leads to it.']);
  });
  it('names a question that waits for a later answer or has no value to compare', () => {
    expect(checked([
      step('a', { showIf: { field: 'b', op: 'is_not_empty' } }),
      step('b', { type: 'yes_no' }),
      step('c', { showIf: { all: [{ field: 'b', op: 'eq', value: 'yes' }] } }),
      step('d', { logic: [{ if: { field: 'd', op: 'eq', value: '' }, then: { action: 'end', to: 'end' } }] }),
    ])).toEqual([
      '“a” is shown only if an answer matches, but that answer is not given before it.',
      '“c” has a condition without a value to compare with.',
      '“d” has a condition without a value to compare with.',
    ]);
  });
  it('names merge tags that match nothing, where they are used', () => {
    const settings = { notifications: { admin: TEAM.notifications.admin, autoresponders: [{ id: 'r', enabled: true, subject: 'Thanks {{nme}}', body: '{{form_title}} {{admin_link}}' }] } };
    expect(checked([step('intro', { type: 'statement' }), step('name', { messages: ['{{intro}} {{variable.score}}'] })], settings, { messages: ['Bye {{Name}}'] })).toEqual([
      '“name” uses {{intro}}, {{variable.score}}, but no question has that key: it stays empty.',
      '“Ending 1 · Bye” uses {{Name}}, but no question has that key: it stays empty.',
      '“Thanks {{nme}}” uses {{nme}}, {{admin_link}}, but no question has that key: it stays empty.',
    ]);
  });
  it.each([{}, { notifications: { admin: [{ ...TEAM.notifications.admin[0], enabled: false }] } }, { notifications: { admin: [{ ...TEAM.notifications.admin[0], to: [] }] } }])('says when no email goes to the team', (settings) => {
    expect(checked([step('name')], settings)).toEqual(['No email goes to your team: new submissions only show in the inbox.']);
  });
  it('names the ending and the button whose address cannot work', () => {
    const form = {
      settings: TEAM,
      schema: { steps: [step('name')], endings: [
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
  it('names Turnstile that is on without the site’s keys', () => {
    const form = { settings: { ...TEAM, spam: { captcha: 'turnstile' } }, schema: { steps: [step('name')], endings: [{ id: 'end', type: 'message', messages: ['Bye'] }] } } as unknown as FormDTO;
    expect(publishChecks(form, '', false).map((check) => check.text)).toEqual(['Cloudflare Turnstile is on for this form but does nothing yet: add the site’s keys in Settings → ChatFlow.']);
    // A form without its own choice follows the site's default; its own "off" wins.
    const following = { ...form, settings: TEAM } as unknown as FormDTO, off = { ...form, settings: { ...TEAM, spam: { captcha: 'none' } } } as unknown as FormDTO;
    expect(publishChecks(following, '', false, 'turnstile')).toHaveLength(1);
    expect(publishChecks(off, '', false, 'turnstile')).toEqual([]);
    expect(publishChecks(form, '', true)).toEqual([]);
  });
  it('says when “Show on” has no page yet, or its button is not complete', () => {
    const launcher = (value: object) => checked([step('name')], { ...TEAM, display: { launcher: value } });
    expect(launcher({ showOn: 'only', pages: [] })[0]).toContain('the list is empty');
    const button = { show: 'button', label: 'WhatsApp', url: 'https://wa.me/6281234567890' };
    expect(launcher({ showOn: 'except', elsewhere: { ...button, label: ' ' } })[0]).toContain('needs a label and a link');
    expect(launcher({ showOn: 'only', pages: ['/'], elsewhere: button })).toEqual([]);
    expect(launcher({ pages: [], elsewhere: { show: 'button' } })).toEqual([]);
  });
});
