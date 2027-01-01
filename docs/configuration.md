# Configuration and permissions

Everything is in `config/chatflow.php`. `chatflow:install` publishes it; so does
`php artisan vendor:publish --tag=chatflow-config`.

| Key | Default | |
| --- | --- | --- |
| `table_prefix` | `cff_` | Prefix of every ChatFlow table (`CHATFLOW_TABLE_PREFIX`). Choose it before you migrate. |
| `api.prefix`, `api.middleware` | `chatflow/api/v1`, `[]` | The API the chat talks to. It has no session and no CSRF token, and only takes requests from your own site. |
| `admin.enabled` | `true` | `CHATFLOW_ADMIN_ENABLED=false` turns the standalone admin off, for example when you use the Sunrice panel. |
| `admin.prefix`, `admin.middleware` | `chatflow/admin`, `['web', 'chatflow.admin.auth']` | The standalone admin and its JSON API. |
| `admin.login_url` | `null` | Where guests of the admin sign in (`CHATFLOW_LOGIN_URL`). Without it: the app's `login` route, else the Sunrice panel's sign-in. |
| `fullpage_base` | `chat` | A form's own page: `/chat/{slug}`. `null` turns these pages off. |
| `fullpage_layout` | `null` | [Your own layout](embedding.md#a-page-of-its-own) for those pages. |
| `secret` | `APP_KEY` | The key that signs visitors' sessions and export links (`CHATFLOW_SECRET`). Changing it ends chats in progress. |
| `queue.connection`, `queue.name` | the app's | The queue for emails (`CHATFLOW_QUEUE_CONNECTION`, `CHATFLOW_QUEUE`). |
| `field_types` | `null`: all | The question types on offer, such as `['short_text', 'email', 'consent']`. A form that uses another can't be published. |
| `site_name` | `app.name` | `{{site_name}}` in emails, and the default sender name. |
| `defaults` | see below | What a form uses where it doesn't choose for itself. |

One key is not in the published file: `fullpage_noindex` (default `true`) keeps forms' own pages out of search engines.
Add it with `false` to let them in.

## Defaults for every form

A form can choose for itself in the builder, unless the last column says otherwise.

| Key under `defaults` | Default | |
| --- | --- | --- |
| `defaultTheme` | `light` | `light`, `dark` or `auto` (follow the visitor's device). |
| `privacy.*`, `retention.*`, `tracking.days` | | [Visitor details and privacy](privacy.md). |
| `spam.*`, `proxy.*` | | [Spam protection](spam.md). |
| `email.fromName`, `email.fromEmail` | `MAIL_FROM_NAME`, `MAIL_FROM_ADDRESS` | The sender. |
| `email.replyTo` | empty | Where replies go. |
| `email.logoUrl`, `email.brandColor`, `email.footerText` | empty, `#262626`, empty | How every email looks. Site-wide only. The logo needs an `https://` address. |

The standalone admin has no screen for these. In the Sunrice panel, **Settings → ChatFlow** does: a value saved there wins
over the config file, and an empty field follows it. In code, `ChatFlow\Laravel\Support\Settings::get()` gives the result.

## Permissions

ChatFlow asks Laravel's gates. `viewChatFlow` opens everything, and each of these finer ones follows it until you define
it yourself:

| Ability | Allows |
| --- | --- |
| `chatflow.manage-forms` | The forms list, builder, templates, publishing, trash, email preview and test |
| `chatflow.view-submissions` | The inbox and a submission's details, with where the visitor came from |
| `chatflow.edit-submissions` | Status, read, star, notes, sending emails again. Marking a submission as spam or abandoned permanently deletes its attachments even without permission to delete submissions. |
| `chatflow.delete-submissions` | Moving submissions to the trash and deleting them for good |
| `chatflow.export-submissions` | CSV export; everyone can download their own exports only |

```php
Gate::define('viewChatFlow', fn ($user) => $user->is_admin);
Gate::define('chatflow.view-submissions', fn ($user) => $user->is_admin || $user->is_support);
```

Without a definition, `viewChatFlow` allows everyone in the `local` environment and nobody elsewhere.

In the Sunrice panel these are permissions of the panel's roles, and only those count. What AI agents may do is in
[AI agents](ai-agents.md).

## Private file uploads

Uploads are off by default. Run the package migrations, republish the assets and set
`CHATFLOW_UPLOADS_ENABLED=true` in the host's environment. Refresh cached configuration.
If you restrict `chatflow.field_types`, include `file_upload`. Require PHP Fileinfo and GD with JPEG
and PNG support. Set `upload_max_filesize` to at least 5M and allow room for the multipart body in
`post_max_size` and the web server limit (for example, 6M). The picker uses the lower PHP limit.

Keep `storage/chatflow-private` writable, persistent, outside the document root and out of public
symlinks. All web and scheduler processes need the same private filesystem. Schedule
`chatflow:sweep` hourly, enable a suitable submission retention period and monitor free disk space.

Use one file per question, also in a destination form opened by a purpose choice. A step can lower
`validation.maxBytes` or restrict `validation.mimeTypes` to a subset of `image/png`, `image/jpeg`
and `application/pdf`. The hard cap is 5 MiB. Images must decode within 16 megapixels.
The server checks extension, detected type and structure. PDF checks include header, cross-reference
offset, root reference, end marker and common active content markers. These checks cannot establish
that a document is safe to open. Treat downloads as untrusted.

The upload endpoint uses the active session's request token. Each ten-minute window allows 30 attempts
per network and 12 per session credential. A published form may contain up to six file questions,
including optional and conditional questions. Each question can hold one saved file and one
pending replacement. The previous file survives until the replacement answer commits.
A delayed or retried save of earlier answers leaves newly staged files alone.
An unsaved file expires after one hour or at session expiry, whichever comes first. Saving an answer
keeps the file through the session. Replacing or removing it discards the old file once the change commits.
Restart, abandonment, spam, permanent deletion and retention remove associated files. Marking a submission
as spam or abandoned closes its session and permanently removes its files after commit, even if the
submission is later restored. Moving a completed submission to trash keeps its files until permanent
deletion or retention. Restoring it makes them available again. The sweep retries
cleanup and removes orphaned files, even after uploads are disabled.

Only completed submissions expose a download in the inbox, behind `chatflow.view-submissions`.
The package omits the original filename and keeps the upload reference out of submission answers,
CSV and email. Disabling uploads blocks downloads and new uploads. Remove required file steps before
disabling the feature so visitors can still finish.
