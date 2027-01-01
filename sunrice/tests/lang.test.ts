import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { statusLabel } from '@chatflow/submissions/model';
import { formSettingDescriptors } from '@/lib/formSettings';

const root = resolve(__dirname, '../..');
const read = (file: string) => readFileSync(file, 'utf8');
const words = JSON.parse(read(join(root, 'lang/id.json'))) as Record<string, string>;
const files = (dir: string, extensions: RegExp): string[] => readdirSync(join(root, dir), { recursive: true, encoding: 'utf8' })
  .filter((file) => extensions.test(file)).map((file) => join(root, dir, file));

/** The words the panel itself translates (its lang/id.json), which every plugin's page has too. */
const panel = JSON.parse(read(join(__dirname, 'panel-words.json'))) as string[];

/** Words other plugins have in the same dictionary. One that means something else in ChatFlow needs another English text there. */
const others: Record<string, string> = {
  Any: 'Apa saja', Number: 'Nomor', Numbers: 'Penomoran', Variable: 'Bervarian', 'Send test': 'Kirim tes', // Commerce
  'Enter a whole number.': 'Masukkan bilangan bulat.', // Commerce
  'Unsaved changes': 'Perubahan belum disimpan', Templates: 'Template', Refresh: 'Perbarui',
  contains: 'memuat', 'Not sent': 'Tidak dikirim', // Notifications
  'Not published': 'Belum terbit', // AI Assistant
};

/** The panel's own files and every shared module they import, directly or through another. */
function frontend(): string[] {
  const seen = new Set<string>();
  const visit = (file: string) => {
    if (seen.has(file)) return;
    seen.add(file);
    for (const [, name] of read(file).matchAll(/(?:from|import)\s*\(?\s*'([^']+)'/g)) {
      const base = name!.startsWith('@chatflow/') ? join(root, 'resources/js', name!.slice(10)) : name!.startsWith('.') ? resolve(dirname(file), name!) : '';
      const found = base && [`${base}.ts`, `${base}.tsx`, join(base, 'index.ts')].find((path) => existsSync(path));
      if (found) visit(found);
    }
  };
  files('sunrice/src', /\.tsx?$/).forEach(visit);
  return [...seen];
}

const LITERAL = String.raw`'((?:[^'\\]|\\.)+)'`;
/** Texts handed to __() and _n(), and in PHP also the ones the panel translates itself: labels, help, titles. */
function texts(source: string, calls: string): string[] {
  const found = [...source.matchAll(new RegExp(String.raw`(?:${calls})\(\s*${LITERAL}(?:\s*,\s*${LITERAL})?`, 'g'))];
  return found.flatMap(([, first, second]) => [first, second]).filter((text): text is string => Boolean(text) && text !== 'chatflow-forms').map((text) => text.replace(/\\(.)/g, '$1'));
}

describe('the panel in Indonesian (lang/id.json)', () => {
  it('keeps chat colours and submission status separate from layout terminology', () => {
    const colours = formSettingDescriptors().filter((field) => field.path.startsWith('settings.appearance.header'));
    expect(colours.map((field) => words[field.label])).toEqual(['Header chat', 'Teks header chat']);
    expect(words[statusLabel('partial')]).toBe('Belum selesai');
    expect(words).not.toHaveProperty('Header');
    expect(words).not.toHaveProperty('Partial');
  });

  it('has every text', () => {
    const used = [
      ...frontend().flatMap((file) => texts(read(file), String.raw`\b__|\b_n`)),
      ...files('src/Sunrice', /\.php$/).flatMap((file) => texts(read(file), String.raw`\b__|->label|->title|->description|->help|->empty|Section::make`)),
      // The rest of PHP's: a link's or an on/off field's second value, and the lists of options and permissions.
      ...files('src/Sunrice', /(Plugin|Settings)\.php$/).flatMap((file) => [...read(file).matchAll(/(?:->link|::onOff)\(\s*'[^']*', '([^']+)'|'[\w.-]+' +=> '([A-Z][^']*)'|=> array\( '([^']+)', '([^']+)' \)|return '([^']{20,})'/g)].flatMap((match) => match.slice(1).filter((text) => text !== undefined))),
    ];
    expect(used.length).toBeGreaterThan(500);
    expect([...new Set(used)].filter((text) => !(text in words) && !panel.includes(text))).toEqual([]);
  });

  it('gives a word it shares with another plugin the same translation', () => {
    expect(Object.keys(others).filter((text) => text in words && words[text] !== others[text])).toEqual([]);
  });

  it('has no words the panel no longer uses', () => {
    const source = [...files('sunrice/src', /\.tsx?$/), ...files('resources/js', /\.tsx?$/), ...files('resources/views', /\.php$/), ...files('src', /\.php$/)].map(read).join('\n').replace(/\\'/g, "'");
    expect(Object.keys(words).filter((text) => !source.includes(text))).toEqual([]);
  });

  it('keeps every placeholder', () => {
    const placeholders = (text: string) => (text.match(/%(?:\d+\$)?[sd]|:[a-z]+\b|\{\{[^}]*\}\}/g) ?? []).sort();
    for (const [english, indonesian] of Object.entries(words)) expect(placeholders(indonesian), english).toEqual(placeholders(english));
  });
});
