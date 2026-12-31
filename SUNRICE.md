# How the Sunrice plugin is built

ChatFlow's admin as a [Sunrice](https://github.com/Digital-Citra-Kreatif/sunrice) panel plugin: pages in React 19, Inertia and the
panel's own components. This page is for people who work on it; [docs/sunrice.md](docs/sunrice.md) is about using it.

Requires `sunrice/admin` 0.8.33 or later, for accessible date picker descriptions; `composer.json` refuses older ones. The tests run
against the version in `require-dev`.

## The choices, and why

The goal is low risk and easy maintenance, so nothing that is already tested is rewritten:

- **No second backend.** The pages use ChatFlow's existing admin JSON API
  (`routes/admin-api.php`), mounted under the panel at `/admin/chatflow/api/admin/…`, behind
  the same abilities, CSRF and body-size checks as the standalone admin. Inertia controllers
  (`src/Sunrice/Http/PagesController.php`) only give each page its first data; small list
  actions (duplicate, trash, restore, delete) are Inertia posts that flash the panel's toasts.
- **No second copy of the logic.** Form drafts (autosave, revisions, conflicts, publishing),
  import/export, labels, the logic engine and the schema contracts are the pure TypeScript
  modules in `resources/js/`, imported as `@chatflow/…`. Their `@wordpress/i18n` calls go to
  a shim (`sunrice/src/lib/i18n.ts`) that uses the panel's `t()`.
- **No second UI kit.** Pages use the panel's components through `@imajiner/admin-sdk`, so
  they follow its theme, dark mode and branding. Layout utilities are Tailwind, prefixed
  `cf:` so they never touch the panel's.
- **Separate frontend package.** `sunrice/` has its own `package.json` (React 19), apart
  from the standalone admin's React 18 and WordPress packages, so either can change or be
  removed without the other.

```
src/Sunrice/            ChatFlowPlugin (permissions, navigation, routes, bundle), PagesController, SiteEmails (sunrice/notifications)
routes/sunrice.php      the panel routes; routes/admin-api.php is shared with the standalone admin
sunrice/                the panel frontend
  sdk/                  @imajiner/admin-sdk, vendored from sunrice v0.8.33 (not on npm)
  src/pages/            one Inertia page per screen, loaded on demand
  src/components/       pieces shared by the pages
  src/lib/              api client, i18n shim, the draft hook, field settings table, helpers
dist/sunrice/           the build (committed, published to public/vendor/chatflow/sunrice)
```

### The SDK

`@imajiner/admin-sdk` isn't published to npm, so `sunrice/sdk/` holds its source from the
`v0.8.33` tag of Digital-Citra-Kreatif/sunrice (commit `c547fd0`, SDK runtime 3). A bundle
built for another runtime version refuses to load with a clear error, so update the copy
together with the `sunrice/admin` version: copy `packages/admin-sdk/src/*.ts` from the
matching tag.

### The builder

`src/lib/draft.ts` wraps ChatFlow's `DraftController` (the same one the standalone builder
uses) for React: it holds the form's edit lock, autosaves every 3 seconds while there are
changes, and uses the panel's `useUnsavedChanges` for Ctrl/Cmd+S and the leave prompt.
Revision conflicts and failed saves show as banners with their way out.

While someone else holds the lock, the builder is read-only: `Editable` in
`src/components/builder/fields.tsx` disables the fields inside it, and tabs stay outside so
everything can be read. It asks again every 10 seconds, and when the lock comes free, unsaved edits are saved.

`resources/js/builder/lock.ts` holds the lock for both admins. It gives the lock back on leaving, also when the tab closes: after
a save that is on its way, because every save takes the lock again. The lock is a person's, not a tab's, so another tab of theirs
with the same form takes it back at once. If the browser never says goodbye, the lock ends by itself (`EditLock::WINDOW`).

A refused save is shown at the fields. `src/lib/problems.ts` turns each of the server's errors
into a field's path (`settings.appearance.radius`, `schema.steps.{id}.key`), its tab and a text in the
panel's language. A control takes its error with `useProblem(path)` or `<Marked path>`; the fields made from
`SettingField` do so by themselves. The panel also refuses a form without a name.

The builder and submission use `usePageTab` to replace the tab in the Inertia address without reloading the draft.
In Questions and Settings, the card headers stay outside `Editable` so colleagues can still read a locked form.
JSON imports use the SDK file input and read the file locally. The colour swatch stays beside its editable hex value.

The builder's tabs: Questions (list and inspector, with each question's Rules), Endings,
Logic (every rule in words, problems found, variables, outcomes), Design (with the live
chat beside it), Settings (general, privacy, spam, the chat's texts), Emails (admin
notifications and autoresponders with preview and test send), Share (link with prefill,
QR code, embed code) and Preview. The live chat is ChatFlow's own runtime in preview
mode, so it shows exactly what visitors get.

Publishing lists what would quietly not work: questions nobody gets, conditions without a value,
merge tags that match no question, redirects visitors can't be sent to and a missing email to the team
(`resources/js/builder/publishChecks.ts`). It is a notice: the form can still be published.

What each field type lets you edit is data, not code: `src/lib/fieldTypes.ts` lists every
setting with its path in the step (`settings.unit`, `validation.minLength`), a label, a
control and the types it applies to, and `SettingField` renders them; the form-level
Design, General, Privacy and Spam settings are listed the same way in
`src/lib/formSettings.ts` (privacy and spam inherit Settings → ChatFlow while empty). To
add a setting, add a line there; `when` shows one only where it applies (the page addresses under
"Show on", the button for other pages). Messages, choices, field keys and endings have their own editors.

### Emails that were not sent

`Outbox::summary()` counts them: the dashboard shows a notice (`chatflow.unsent`), the inbox a
bar above the tabs. Both open the inbox with `?delivery=failed` or `retrying`, which lists every
status until a tab is chosen. A test email is sent at once and the dialog shows the result.

### Languages

Panel text goes through `__()` with the English text as the key. Indonesian is in `lang/id.json`, and
`sunrice/tests/lang.test.ts` fails for a text that is missing there. The panel has one dictionary for itself and all its plugins, so
a word it has already (`sunrice/tests/panel-words.json`) is left out, and one that means something else here gets another English text.

## Development

```bash
npm --prefix sunrice install
npm run build:sunrice        # type-checks, then builds dist/sunrice
npm --prefix sunrice test    # unit tests
composer test                # PHP, including tests/Sunrice (needs sunrice/admin: PHP 8.4)
npm run e2e                  # browser tests; the workbench serves the panel at /admin
```

The panel's guide and docs (`guide/`, `docs/`) and the [tools for AI agents](docs/ai-agents.md) (`src/Mcp/`) are registered in
`ChatFlowPlugin`; the tools are the same classes an app without the panel gets.
