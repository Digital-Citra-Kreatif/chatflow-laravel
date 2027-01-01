# ChatFlow in the Sunrice panel

With [Sunrice](https://github.com/Digital-Citra-Kreatif/sunrice) 0.8.33 or later (PHP 8.4) ChatFlow's admin lives in your panel: the
forms, the builder, the submissions, the settings, and tools for AI agents.

## Set up

```php
// app/Providers/AdminPanelProvider.php
use ChatFlow\Laravel\Sunrice\ChatFlowPlugin;

$panel->plugin(ChatFlowPlugin::make());
```

```bash
php artisan sunrice:assets   # publishes the panel's and ChatFlow's built assets
```

`sunrice:install` finds the plugin and offers to add it for you.

The standalone admin at `/chatflow/admin` keeps working beside it. Turn it off with `CHATFLOW_ADMIN_ENABLED=false`; the link to a
submission in emails (`{{admin_link}}`) then opens the panel.

## Permissions

| Permission | Allows |
| --- | --- |
| `chatflow.manage-forms` | Forms, the builder, templates, publishing |
| `chatflow.view-submissions` | The inbox, submission details, the dashboard tiles |
| `chatflow.edit-submissions` | Status, read, star, notes, sending emails again. Marking a submission as spam or abandoned permanently deletes its attachments even without permission to delete submissions. |
| `chatflow.delete-submissions` | Trashing and deleting submissions (privileged) |
| `chatflow.export-submissions` | CSV export (privileged) |
| `chatflow.settings.chatflow` | Settings → ChatFlow (privileged) |

Super admins have them all. Inside the panel only these count: the `viewChatFlow` gate, open to everyone on a local machine,
is not used.

## Site-wide emails

Optional: rules under **Settings → Email notifications** that email your team about submissions of
[all forms, or of some](emails.md#site-wide-emails).

```bash
composer require sunrice/notifications
php artisan migrate
```

```php
// app/Providers/AdminPanelProvider.php, once, also when another plugin uses it
$panel->plugin(\Sunrice\Notifications\NotificationsPlugin::make());
```

```bash
php artisan sunrice:assets
php artisan sunrice:sync-permissions
```

Restart the queue workers. In the editor choose the event **ChatFlow · New chat submission**. For one form, add the condition **Form**
**is** and choose it. With `sunrice/notifications` 0.1.1 that is `form_id =` its number: the last
part of the form's address in the builder.

| Permission | Allows |
| --- | --- |
| `notifications.manage` | The editor: rules, preview, the offered recipients, and the names of all forms |
| `notifications.route` | Also rules with roles or typed addresses |
| `notifications.test` | A test to your own address |
| `notifications.history`, `notifications.retry` | The latest deliveries, and retrying pending and failed ones |

The default administrator role has none of these; super admins have them all. Whoever makes rules decides who receives visitors' answers,
so give them to few people.

## What it adds

- **ChatFlow** in the sidebar: Chat forms and Chat submissions, named apart from Sunrice CMS's own Forms and Submissions.
- **Settings → ChatFlow**: the [defaults](configuration.md#defaults-for-every-form) forms start from: theme, privacy, retention, spam
  protection with the Turnstile keys, and the emails' sender and look. An empty field follows `config/chatflow.php` and shows its value.
- **Dashboard**: unread submissions, the latest ones, and a notice when emails could not be sent.
- **AI access**: [tools for agents](ai-agents.md).
- **Help → Guide**: a user guide in English and Indonesian. **Help → Developer docs**: these pages.

In the builder and on a submission, copy the page address to share the current tab. Reloading returns to that tab.
Expand the cards under **Questions** or **Settings** to edit related fields together. The panel remembers which cards you opened
and opens a card that needs a correction. **Close on** uses the site's time zone.

The panel's words for ChatFlow are in English and Indonesian (`lang/id.json`), and follow the language of the panel. Template names and
descriptions follow the panel too. Check the language badge for the sample questions. Visitor answers stay as entered.

The **Incomplete** tab (**Belum selesai**) shows submissions that visitors started and can still finish. Links and API requests
use `status=partial` in both languages.
