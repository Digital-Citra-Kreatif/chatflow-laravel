# Changelog

What changed for people who use ChatFlow. [How to upgrade](docs/installation.md#upgrade).

## Unreleased

### Changed

- **Site-wide emails** have readable names in the editor, in the panel's language: the event, the recipients and the data you can insert.
  A condition for one form is chosen from your forms by name. Needs `sunrice/notifications` 0.1.2; with 0.1.1 everything works as
  before. Rules you saved keep their names and conditions.

## 0.3.0 (2026-12-29)

No migrations. Publish the assets again. Your `composer.json` needs `^0.3`: `^0.2` stays on 0.2.

### Added

- **AI agents can build forms and export submissions.** New tools read, create, change, publish, trash and restore forms, and export
  CSV. Agents change only what they name, never a form someone has open in the builder, and never delete for good. See
  [AI agents](docs/ai-agents.md).
- **The same tools without the Sunrice panel**, as a server class for `laravel/mcp`. Off until your app gives it a route.
- The `chatflow.agent_changed_form` event.
- **Site-wide emails**, optional: with `sunrice/notifications` in the Sunrice panel, a new submission can also trigger rules under
  Settings → Email notifications, for all forms or one. Nothing is sent until you make a rule, and every form keeps its own emails.
  See [Site-wide emails](docs/emails.md#site-wide-emails).
- A complete user guide in English and Indonesian, and developer docs by topic.

### Changed

- `chatflow.form_published` fires after the new version is stored, not during.

### Fixed

- The AI tool that reads one submission failed for every submission.
- Read-only access tokens were refused by ChatFlow's AI tools.

## 0.2.0 (2026-12-29)

No migrations. Publish the assets again and clear the page cache.

### Added

- **Show on**: choose which pages show a chat button or pop-up, without code: all pages, only these, or all except these.
- **On other pages**: show nothing there, or a button of your own, such as WhatsApp.
- Both follow the address on sites that change pages without reloading, and work in fully cached pages.

### Changed

- The `hidden` attribute on the chat element now hides it, inline forms included.
- The standalone admin no longer offers "Show automatically on matching pages", which did nothing in Laravel.

## 0.1.0 (2026-12-29)

The first release.

- A form builder with 20 question types, validation, conditions, calculations and templates.
- Endings, redirects and emails, several per form. Failed emails are tried again for about a day.
- An inbox with statuses, notes, visitor details and CSV export.
- Rate limits, a honeypot, a time check and optional Cloudflare Turnstile.
- In the Sunrice panel, or with the standalone admin.
