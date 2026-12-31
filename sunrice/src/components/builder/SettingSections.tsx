import { useContext } from 'react';
import { BuilderState, Editable } from '@/components/builder/fields';
import { CollapsibleCard } from '@imajiner/admin-sdk/ui';
import type { FormDTO, FormSettings } from '@chatflow/builder/api';
import { SettingField } from '@/components/builder/SettingField';
import { formSettingSections } from '@/lib/formSettings';

/** A group of form-level settings (Design, General, Privacy, Spam) as cards per heading. */
export function SettingSections({ form, group, defaults, languages, locale, timezone, onChange }: {
  form: FormDTO;
  group: 'design' | 'general' | 'privacy' | 'spam';
  /** The site defaults privacy and spam settings inherit (the page config's `defaults`). */
  defaults?: FormSettings;
  /** Locales a form's language can be set to, and the admin's own (the page config's). */
  languages?: string[] | undefined;
  locale?: string | undefined;
  /** The site's time zone. */
  timezone?: string | undefined;
  onChange: (form: FormDTO) => void;
}) {
  const { problems } = useContext(BuilderState);
  return formSettingSections(group, defaults, languages, locale, timezone).map(({ heading, settings }) => (
    <CollapsibleCard key={heading} title={heading} titleClassName="cf:text-base" storageKey={`chatflow:${settings[0]!.path}`}
      defaultOpen={group === 'general' || group === 'design'}
      hasErrors={problems.some(({ path }) => settings.some((setting) => path === setting.path || path.startsWith(`${setting.path}.`)))}
      contentClassName="cf:grid cf:grid-cols-1 cf:gap-4 cf:sm:grid-cols-2">
      <Editable>
        {settings.filter((setting) => setting.when?.(form) ?? true).map((setting) => <SettingField key={setting.path} target={form} setting={setting} onChange={onChange} />)}
      </Editable>
    </CollapsibleCard>
  ));
}
