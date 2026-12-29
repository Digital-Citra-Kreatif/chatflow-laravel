import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = resolve(__dirname, '../..');
const words = JSON.parse(readFileSync(join(root, 'lang/id.json'), 'utf8')) as Record<string, string>;
const files = (dir: string, extensions: RegExp): string[] => readdirSync(join(root, dir), { recursive: true, encoding: 'utf8' })
  .filter((file) => extensions.test(file)).map((file) => readFileSync(join(root, dir, file), 'utf8'));

describe('the panel in Indonesian (lang/id.json)', () => {
  it('has no words the panel no longer uses', () => {
    const source = [...files('sunrice/src', /\.tsx?$/), ...files('resources/js', /\.tsx?$/), ...files('src', /\.php$/)].join('\n').replace(/\\'/g, "'");
    expect(Object.keys(words).filter((text) => !source.includes(text))).toEqual([]);
  });

  it('keeps every placeholder', () => {
    const placeholders = (text: string) => (text.match(/%(?:\d+\$)?[sd]|:[a-z]+\b|\{\{[^}]*\}\}/g) ?? []).sort();
    for (const [english, indonesian] of Object.entries(words)) expect(placeholders(indonesian), english).toEqual(placeholders(english));
  });
});
