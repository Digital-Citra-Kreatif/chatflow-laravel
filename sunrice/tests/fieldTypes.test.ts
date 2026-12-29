import { describe, expect, it } from 'vitest';
import type { Step } from '@chatflow/shared/contracts';
import { getPath, paletteGroups, setPath, settingsFor } from '@/lib/fieldTypes';
import reference from '../../resources/schema/reference.json';

const step = { id: 's1', key: 'name', type: 'short_text', label: 'Name', messages: ['Hi'], required: true } as unknown as Step;

describe('field settings', () => {
  it('reads and writes nested paths without touching the original', () => {
    const next = setPath(step, 'settings.media.url', 'https://example.org/a.png');
    expect(getPath(next, 'settings.media.url')).toBe('https://example.org/a.png');
    expect((step as unknown as Record<string, unknown>).settings).toBeUndefined();
  });

  it('removes emptied values and their empty parents', () => {
    const withLimit = setPath(step, 'validation.maxLength', 10);
    expect(getPath(withLimit, 'validation.maxLength')).toBe(10);
    const cleared = setPath(withLimit, 'validation.maxLength', '');
    expect((cleared as unknown as Record<string, unknown>).validation).toBeUndefined();
    expect(setPath(step, 'placeholder', '')).not.toHaveProperty('placeholder');
  });

  it('keeps false booleans', () => {
    expect(getPath(setPath(step, 'settings.autoContinue', false), 'settings.autoContinue')).toBe(false);
  });

  it('offers settings by type and section', () => {
    const paths = (type: string, section: 'content' | 'validation' | 'advanced') => settingsFor(type, section).map((setting) => setting.path);
    expect(paths('short_text', 'validation')).toEqual(['validation.minLength', 'validation.maxLength', 'validation.format', 'validation.pattern']);
    expect(paths('statement', 'content')).toEqual(['helpText', 'settings.buttonLabel', 'settings.autoContinue']);
    expect(paths('statement', 'advanced')).toEqual(['hiddenByDefault']);
    expect(paths('date', 'validation')).toContain('validation.minAge');
  });

  // resources/schema/reference.json, what AI agents read, names the settings each type takes beside the ones all take.
  it('is what AI agents are told', () => {
    const shared = ['helpText', 'hiddenByDefault', 'settings.autocomplete', 'settings.inputMode'];
    for (const [type, field] of Object.entries(reference.fieldTypes)) {
      const offered = (['content', 'validation', 'advanced'] as const).flatMap((section) => settingsFor(type, section).map((setting) => setting.path));
      expect({ type, settings: [...field.settings].sort() }).toEqual({ type, settings: offered.filter((path) => !shared.includes(path)).sort() });
    }
  });

  it('groups the palette by the types the server offers', () => {
    const groups = paletteGroups(['short_text', 'email', 'rating', 'custom_type']);
    expect(groups.map((group) => [group.label, group.types])).toEqual([
      ['Basic', ['short_text', 'email']], ['Ratings', ['rating']], ['Other', ['custom_type']],
    ]);
  });
});

import { formSettingSections } from '@/lib/formSettings';

describe('form settings', () => {
  it('groups settings under headings', () => {
    expect(formSettingSections('spam').map((section) => section.heading)).toEqual(['Spam protection']);
    expect(formSettingSections('general').map((section) => section.heading)).toEqual(['Where it shows', 'Sessions and resume', 'Limits']);
  });

  it('inherits the site defaults', () => {
    const [privacy] = formSettingSections('privacy', { privacy: { ipMode: 'none', storeMeta: false } });
    const value = (path: string) => privacy!.settings.find((setting) => setting.path === path)?.inherited?.();
    expect(value('settings.privacy.ipMode')).toBe('none');
    expect(value('settings.privacy.storeMeta')).toBe(false);
    expect(value('settings.privacy.respectDnt')).toBeUndefined();
  });

  it('offers the page list and the button for other pages only when they apply', () => {
    const shown = (launcher: object) => formSettingSections('general')[0]!.settings
      .filter((setting) => setting.when && setting.when({ settings: { display: { launcher } } })).map((setting) => setting.path.replace('settings.display.launcher.', ''));
    expect(shown({})).toEqual([]);
    expect(shown({ showOn: 'all', elsewhere: { show: 'button' } })).toEqual([]);
    expect(shown({ showOn: 'only' })).toEqual(['pages', 'elsewhere.show']);
    expect(shown({ showOn: 'except', elsewhere: { show: 'button' } })).toEqual(['pages', 'elsewhere.show', 'elsewhere.label', 'elsewhere.url', 'elsewhere.icon', 'elsewhere.newTab']);
  });
});
