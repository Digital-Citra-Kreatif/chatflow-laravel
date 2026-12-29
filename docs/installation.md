# Installing and upgrading

Requirements: PHP 8.3 or later and Laravel 13, with MySQL/MariaDB, PostgreSQL or SQLite. The [Sunrice panel](sunrice.md)
is optional and needs PHP 8.4.

## Install

The package isn't on Packagist: Composer gets it from its Git repository.

```bash
composer config repositories.chatflow vcs https://github.com/Digital-Citra-Kreatif/chatflow-laravel
composer require littleboy130491/chatflow-laravel:^0.3
php artisan chatflow:install
```

`chatflow:install` publishes `config/chatflow.php` and the built JavaScript and CSS (`public/vendor/chatflow`), and runs
the migrations. It asks before migrating; `--no-interaction` skips the question, and `--force` also overwrites a config
file you published before. The assets come built: installing needs no Node.js.

## Let people in

In the `local` environment everyone may open the admin. Anywhere else, define who may:

```php
// app/Providers/AppServiceProvider.php
use Illuminate\Support\Facades\Gate;

public function boot(): void
{
    Gate::define('viewChatFlow', fn ($user) => $user->is_admin);
}
```

The admin is at `/chatflow/admin`. [Permissions](configuration.md#permissions) splits this further, for example for
someone who may read submissions but not change forms.

With the Sunrice panel, skip the gate: [the panel's roles decide](sunrice.md).

## Before you go live

1. **A queue worker** sends the emails: `php artisan queue:work`, kept running by Supervisor, systemd or your host.
   With `QUEUE_CONNECTION=sync` they go out during the visitor's request instead.
2. **The scheduler** cleans up and tries failed emails again:

   ```php
   // routes/console.php
   use Illuminate\Support\Facades\Schedule;

   Schedule::command('chatflow:sweep')->hourly()->withoutOverlapping();
   Schedule::command('chatflow:retry-deliveries')->everyFiveMinutes();
   ```

3. **A mailer and a sender address** (`MAIL_MAILER`, `MAIL_FROM_ADDRESS`). **Send a test** in a form's Emails shows at
   once whether the mail server takes a message.
4. **HTTPS**, and [trusted proxies](spam.md#behind-a-proxy) when a load balancer stands in front of the app.

| Command | Does |
| --- | --- |
| `chatflow:install` | Publishes the config and assets, and migrates. |
| `chatflow:sweep` | Marks idle chats abandoned, deletes submissions past their [retention](privacy.md#retention), and removes expired sessions, counters and exports. |
| `chatflow:retry-deliveries` | Sends failed emails again when they are due, and picks up those a crashed worker left behind. |

## Upgrade

```bash
composer update littleboy130491/chatflow-laravel
php artisan migrate
php artisan vendor:publish --tag=chatflow-assets --force
php artisan view:clear
```

With the Sunrice panel, run `php artisan sunrice:assets` as well. If your app caches its config, routes or views, rebuild
those caches (`php artisan optimize`), and restart the queue workers (`php artisan queue:restart`).

Your `config/chatflow.php` stays as it is: a setting that is new in the package uses its default until you add it.
Compare your file with the package's to see what is new. [CHANGELOG.md](../CHANGELOG.md) says what changed.

- **From before 0.1.0:** `defaults.tracking.enabled` and `defaults.tracking.consentRequired` are gone. A config file that
  has both on keeps [waiting for consent](privacy.md#only-with-consent).
- **Published views and translations** (`resources/views/vendor/chatflow`, `lang/vendor/chatflow`) are yours: compare them
  with the package's after an upgrade.
