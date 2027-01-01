# ChatFlow for Laravel

Forms that feel like a chat. You build a form from blocks, visitors answer one question at a time, and you get the answers in
an inbox and by email.

- **20 question types**, with conditions, calculations, and different endings per answer
- **Anywhere on the site**: in a page, behind a chat button, as a pop-up, or on a page of its own
- **After sending**: thank-you messages, redirects, WhatsApp, and emails to your team and the visitor
- **Submissions** with search, filters, statuses, notes and CSV export
- **Privacy and spam protection** built in; Cloudflare Turnstile optional
- **English and Indonesian**, and any language you add
- **AI agents** can build and publish forms and read submissions, if you let them

It is a port of the ChatFlow Forms plugin for WordPress.

## Quick start

You need PHP 8.3 or later, Laravel 13, and MySQL/MariaDB, PostgreSQL or SQLite.

```bash
composer config repositories.chatflow vcs https://github.com/Digital-Citra-Kreatif/chatflow-laravel
composer require littleboy130491/chatflow-laravel:^0.3
php artisan chatflow:install
```

Open `/chatflow/admin`, make a form and publish it. Then place it in a Blade view:

```blade
<x-chatflow::form :id="1" />
```

On a live site, first [let people in and set up the queue and scheduler](docs/installation.md).

ChatFlow has its own admin, and can live in a [Sunrice panel](docs/sunrice.md) instead.

## Documentation

**Making forms:** the user guide, in [English](guide/en/01-first-form.md) and [Indonesian](guide/id/01-first-form.md). It shows the
Sunrice panel; the standalone admin has the same features with a different layout.

**Developers:**

| | |
| --- | --- |
| [Installing and upgrading](docs/installation.md) | Install, go live, upgrade |
| [Configuration and permissions](docs/configuration.md) | The config file, site-wide defaults, gates |
| [Putting a form on the site](docs/embedding.md) | Options, choosing pages, sites without page reloads, page caching |
| [Emails](docs/emails.md) | Merge tags, look, queue and retries |
| [Privacy](docs/privacy.md) | Visitor details, consent, retention |
| [Spam protection](docs/spam.md) | Limits, Turnstile, proxies |
| [How a form is stored](docs/forms.md) | Conditions, endings, forms in code |
| [Events, filters and your own frontend](docs/customizing.md) | Extending ChatFlow |
| [AI agents](docs/ai-agents.md) | Connecting Claude and other MCP clients |
| [Sunrice panel](docs/sunrice.md) | The panel plugin |
| [Troubleshooting](docs/troubleshooting.md) | When something doesn't work |

[CHANGELOG.md](CHANGELOG.md) lists what changed, [CONTRIBUTING.md](CONTRIBUTING.md) how to build and test.

[Private file uploads](docs/configuration.md#private-file-uploads) are optional and disabled by default.

## Not in this version

Analytics dashboards, webhooks and other connectors, captchas other than Turnstile, XLSX export, and image uploads
(images are added by address).

## License

GPL-3.0-or-later, see [LICENSE](LICENSE).
