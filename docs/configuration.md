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
| `chatflow.edit-submissions` | Status, read, star, notes, sending emails again |
| `chatflow.delete-submissions` | Moving submissions to the trash and deleting them for good |
| `chatflow.export-submissions` | CSV export; everyone can download their own exports only |

```php
Gate::define('viewChatFlow', fn ($user) => $user->is_admin);
Gate::define('chatflow.view-submissions', fn ($user) => $user->is_admin || $user->is_support);
```

Without a definition, `viewChatFlow` allows everyone in the `local` environment and nobody elsewhere.

In the Sunrice panel these are permissions of the panel's roles, and only those count. What AI agents may do is in
[AI agents](ai-agents.md).
