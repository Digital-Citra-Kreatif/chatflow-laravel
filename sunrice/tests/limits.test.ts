import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, it } from 'vitest';
import type { AdminConfig } from '@/lib/api';
import { settingDescriptors, type SettingDescriptor } from '@/lib/fieldTypes';
import { formSettingDescriptors } from '@/lib/formSettings';

type Schema = { properties?: Record<string, Schema>; $ref?: string; minimum?: number; maximum?: number; oneOf?: Schema[]; anyOf?: Schema[] } & Record<string, unknown>;
const load = (name: string) => JSON.parse(readFileSync(resolve(__dirname, `../../resources/schema/${name}.schema.json`), 'utf8')) as Schema;

/** The schema of the value at a dotted path. */
function at(root: Schema, start: Schema, path: string): Schema | undefined {
  const follow = (schema: Schema | undefined): Schema | undefined => (schema?.$ref
    ? follow(schema.$ref.slice(2).split('/').reduce<unknown>((value, key) => (value as Record<string, unknown>)[key], root) as Schema) : schema);
  return path.split('.').reduce<Schema | undefined>((schema, key) => follow(schema?.properties?.[key]), follow(start));
}

it('number fields accept no more than the server does', () => {
  const [form, settings] = [load('form'), load('settings')];
  const step = (form.$defs as Record<string, Schema>).step!;
  const wrong: string[] = [];
  const check = (setting: Pick<SettingDescriptor, 'path' | 'min' | 'max'>, schema: Schema | undefined) => {
    expect(schema, setting.path).toBeDefined();
    const { minimum, maximum } = schema!;
    if (minimum !== undefined && !((setting.min ?? -Infinity) >= minimum)) wrong.push(`${setting.path}: at least ${minimum}, not ${setting.min}`);
    if (maximum !== undefined && !((setting.max ?? Infinity) <= maximum)) wrong.push(`${setting.path}: at most ${maximum}, not ${setting.max}`);
  };
  for (const setting of settingDescriptors()) if (setting.kind === 'number') check(setting, at(form, step, setting.path));
  for (const setting of formSettingDescriptors({} as AdminConfig['defaults'])) if (setting.kind === 'number') check(setting, at(settings, settings, setting.path.replace('settings.', '')));
  expect(wrong).toEqual([]);
});
