# Changelog

What changed for people who use ChatFlow. [How to upgrade](docs/installation.md#upgrade).

## 0.6.0 (2027-01-01)

Refresh the assets with `php artisan vendor:publish --tag=chatflow-assets --force` and clear views
with `php artisan view:clear`. With the Sunrice panel, also run `php artisan sunrice:assets`.

### Added

- [Inline conversations](docs/embedding.md#a-conversation-inside-your-own-page) let your site
  supply the header, restart button, colors and font. Add `presentation="conversation"` to an
  inline Blade embed to opt in. Existing embeds keep their current appearance and behavior.
- In this presentation, visitors can edit replies and change topics while the reply controls stay
  below the scrolling conversation. Visitors confirm submission even if the form normally submits
  automatically.

## 0.5.0 (2027-01-01)

Run `php artisan migrate` to add the uploads table, even if uploads stay off. Refresh the assets with
`php artisan vendor:publish --tag=chatflow-assets --force` and clear views with `php artisan view:clear`.
With the Sunrice panel, also run `php artisan sunrice:assets`.

### Added

- Both builders support private file questions in direct and routed chats. Visitors can attach one PNG,
  JPEG or PDF per question, up to 5 MiB each and six questions per form. Retrying an earlier answer
  preserves a new upload.
- People with `chatflow.view-submissions` can download files from completed submissions in either inbox.
  Treat downloads as untrusted. File checks do not scan for malware.
- Both inboxes ask for confirmation before marking submissions as spam or abandoned. Either action
  permanently deletes attachments, even for editors without delete permission. Use trash for reversible removal.

### Enable private uploads

[Private uploads](docs/configuration.md#private-file-uploads) are off by default.
Before enabling them, install PHP Fileinfo and GD with JPEG and PNG support.
Keep `storage/chatflow-private` outside the document root and public symlinks. All web and scheduler
processes need writable access to the same persistent storage. Schedule `php artisan chatflow:sweep`
hourly, configure retention and monitor free space.

Set `CHATFLOW_UPLOADS_ENABLED=true`, include `file_upload` in any `chatflow.field_types` allowlist
and refresh cached configuration. To disable uploads, remove required file questions first. Disabling
uploads also blocks downloads. Keep the sweep running.

## 0.4.1 (2027-01-01)

No migrations. Publish the assets again with `php artisan vendor:publish --tag=chatflow-assets --force`.
With the Sunrice panel, also run `php artisan sunrice:assets`. The panel needs `sunrice/admin` 0.8.33 or later.

### Changed

- Both builders show the opening question and the form each answer opens. You can edit the destinations
  directly and expand the regular questions that visitors skip.
- Builder tabs wrap on phones. In Sunrice, selecting a question brings its editor into view.
- The builders, form lists and inboxes use open sections and dividers. Advanced choice settings stay folded
  until needed.
- The standalone admin uses Indonesian labels when Indonesian is selected. On phones, form details stack
  vertically and inbox filters start collapsed.

## 0.4.0 (2027-01-01)

No migrations. Publish the assets again with `php artisan vendor:publish --tag=chatflow-assets --force`.
With the Sunrice panel, also run `php artisan sunrice:assets`. The panel needs `sunrice/admin` 0.8.33 or later.

### Added

- In either builder, turn on **Settings → Opening question** to let visitors choose a published form.
  For example, “Request a quote” and “Get support” can open different forms in the same chat.
  Visitors can change their choice before submitting. Only the selected form receives the submission.

### Changed

- Visitors can answer the first question immediately, minimize the corner chat and return to their draft.
  The controls adapt to the mobile keyboard, and a receipt confirms submission. The header no longer
  implies someone is online.

## 0.3.4 (2026-12-31)

No migrations. Publish the assets again: `php artisan vendor:publish --tag=chatflow-assets --force`. With the Sunrice panel, also run
`php artisan sunrice:assets`; it needs `sunrice/admin` 0.8.33 or later.

### Changed

- Both inboxes now call a submission in progress **Incomplete**. Its status stays `partial` in filters and the API.
- The Sunrice builder labels the chat header colour more clearly. Indonesian labels for templates, unsaved changes and
  refreshing email deliveries now match the rest of the panel.

## 0.3.3 (2026-12-31)

No migrations. Publish the assets again: `php artisan vendor:publish --tag=chatflow-assets --force`. With the Sunrice panel, also run
`php artisan sunrice:assets`; it needs `sunrice/admin` 0.8.33 or later.

### Changed

- The Sunrice builder groups question options and settings in folding cards. It uses the panel calendar for dates and closing times.
  Builder and submission links now remember the open tab.
- Template descriptions, server errors and spam limits follow the Indonesian panel language.

## 0.3.2 (2026-12-31)

No migrations. Publish the assets again: `php artisan vendor:publish --tag=chatflow-assets --force`. With the Sunrice panel, also run
`php artisan sunrice:assets`; it needs `sunrice/admin` 0.8.31 or later.

### Changed

- **The Sunrice panel's pages are completely in Indonesian** when the panel is: lists, the builder, submissions, settings, the dashboard
  and messages. Some words that were already in Indonesian read more naturally.
- **Forms and submissions work like the panel's other lists**: the same search, filters, page buttons and colours, a **Trash** button
  instead of a tab, and rows that read well on a phone. In the trash each submission can be restored or permanently deleted by itself.
- **Submissions are easier to read**: how long it took in minutes, dates in the panel's language, emails by who gets them and their
  subject, and why one was not sent. Codes and technical details are under **For developers**, as is the embed code under **Share**.
- Every question before something is removed or sent again says what happens. Deleting submissions no longer asks you to type DELETE.
- Site-wide emails: a rule for a form that is in the trash or deleted says so, instead of showing only a number.

### Fixed

- **A form is free again as soon as a colleague leaves the builder**, also when they close the tab. It took up to three and a half
  minutes. In both admins.
- A form without a name could not be opened from the standalone admin's list. It now shows as "Untitled form".
- On a phone, every tab of the builder can be reached and the fields no longer run off the side.
- Number fields in the builder no longer accept more than can be saved.

## 0.3.1 (2026-12-30)

No migrations. Publish the assets again: `php artisan vendor:publish --tag=chatflow-assets --force`. With the Sunrice panel, also run
`php artisan sunrice:assets`.

### Changed

- **Site-wide emails** have readable names in the editor, in the panel's language: the event, the recipients and the data you can insert.
  A condition for one form is chosen from your forms by name. Needs `sunrice/notifications` 0.1.2; with 0.1.1 everything works as
  before. Rules you saved keep their names and conditions.
- **A save that is refused shows where**, in the Sunrice panel: each wrong field is marked with what to change under it, its tab has a mark,
  and one click in the message at the top brings you to the field. What you typed is kept.
- **A form a colleague has open is read-only** in the Sunrice panel. It becomes editable by itself when they are done, with what you
  typed before.
- A form needs a name in the Sunrice panel's builder.
- Buttons and fields in the Sunrice panel say which item they belong to, also for screen readers: "Remove rule 2" instead of "Remove".
- More of the Sunrice panel is in Indonesian: the builder's tabs, messages and the names of its controls.
- Developers: errors in `cff_invalid_schema` answers can also have `rule`, `limit` and `missing`, and `cff_immutable_id` has the `path` of the field.

### Fixed

- A form without a name could not be opened from the Sunrice panel's list. It now shows as "Untitled form".
- **Close on** could not be saved in the Sunrice panel. It is now a date and time in your site's time zone.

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
