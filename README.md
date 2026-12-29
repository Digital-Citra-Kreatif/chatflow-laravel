# ChatFlow for Laravel

Conversational, chat-style forms for Laravel: a visual form builder, a visitor
chat runtime, a submissions inbox with CSV export, and email notifications.
A Laravel port of the ChatFlow Forms WordPress plugin.

Requirements: PHP 8.3+, Laravel 13. MySQL/MariaDB, PostgreSQL and SQLite all work.

## Installation

The package isn't on Packagist: install it from its Git repository (this is the supported
method for now).

```bash
composer config repositories.chatflow vcs https://github.com/Digital-Citra-Kreatif/chatflow-laravel
composer require littleboy130491/chatflow-laravel:dev-main
php artisan chatflow:install
```

The built JavaScript and CSS ship in `dist/`, so installing needs no Node.js. Only
rebuilding the frontend does (Node 24 or newer; see Testing).

`chatflow:install` publishes `config/chatflow.php` and the built assets
(`public/vendor/chatflow`), runs the migrations (it asks first; pass `--force`
or `--no-interaction` to skip the question), and prints the next steps.

After upgrading the package, refresh the assets:

```bash
php artisan vendor:publish --tag=chatflow-assets --force
```

The admin lives at `/chatflow/admin` (configurable).

## Configuration

`config/chatflow.php`:

| Key | Default | Purpose |
| --- | --- | --- |
| `table_prefix` | `cff_` | Prefix for every ChatFlow table. |
| `api.prefix` / `api.middleware` | `chatflow/api/v1` / `[]` | Public visitor API (stateless, no CSRF). |
| `admin.prefix` / `admin.middleware` | `chatflow/admin` / `['web', 'chatflow.admin.auth']` | Admin screens and the admin JSON API (`{prefix}/api/admin/…`). |
| `admin.login_url` | `null` | Where guests of the admin sign in (`CHATFLOW_LOGIN_URL`). Unset: the app's `login` route, else the Sunrice panel's sign-in. |
| `admin.enabled` | `true` | `CHATFLOW_ADMIN_ENABLED=false` turns the standalone admin off (for example when using the Sunrice panel). `{{admin_link}}` in emails then opens the submission in the panel. |
| `fullpage_base` | `chat` | Full-page forms at `/{fullpage_base}/{slug}`; `null` disables the route. |
| `fullpage_layout` | `null` | Blade layout for full-page forms. |
| `secret` | `APP_KEY` | Key for visitor tokens (`CHATFLOW_SECRET`). |
| `queue.connection` / `queue.name` | default | Queue for email deliveries (`CHATFLOW_QUEUE_CONNECTION`, `CHATFLOW_QUEUE`). |
| `defaults` | see file | Site-wide theme, privacy, retention, spam, proxy and email branding defaults (`fromName`, `fromEmail`, `replyTo`, `logoUrl`, `brandColor`, `footerText`). See Rate limits. |
| `field_types` | all | Restrict the field types offered by the builder. |
| `site_name` | `app.name` | Used as `{{site_name}}` in emails. |

Global settings are configured here; there is no settings screen in the standalone admin.
With the Sunrice panel, Settings → ChatFlow overrides them (empty fields keep the config's value).

### Rate limits

Per form and visitor IP address (for IPv6, per /64 network, which is what one connection gets):

| Key | Default | Limits |
| --- | --- | --- |
| `defaults.spam.startLimit` | `300` | New chats per 10 minutes. Many visitors can share one address (mobile carriers, offices), so keep it well above one person's use. |
| `defaults.spam.rateLimit` / `rateWindowSeconds` | `10` / `600` | Submissions per window. A form can set its own under Form settings → Spam. |

The visitor's address is found behind a proxy on a private network, behind Cloudflare, and
behind any proxy your app trusts, also when there are several in a row. A load balancer with a
public address needs Laravel's `trustProxies()` in `bootstrap/app.php`; without it all its
visitors look like one. `defaults.proxy.mode` can narrow this (see `config/chatflow.php`).

A visitor who reaches a limit is told so, with a countdown until they can try again.
A full-page or inline chat starts its session when the visitor first types or taps in it,
so page views alone never count towards `startLimit`.

The time trap (`defaults.spam.minSeconds`, a form's Form settings → Spam) marks a submit
as spam when it comes sooner than that after the chat was shown. "Shown" is the signed
`shownToken` the page's engagement request gets, sent back when the session starts, so a
chat answered in one click right after the visitor's first tap is not counted from that tap.

A `config/chatflow.php` published by an older version has no `startLimit` key; the
default applies until you add it:

```php
'spam' => [
    // …
    'startLimit' => 300,
],
```

Both limits are also on the Sunrice panel's Settings → ChatFlow page.

## Authorization

Admin access uses gates. Define `viewChatFlow` (like Horizon/Telescope, only the
`local` environment is allowed when it is not defined):

```php
// app/Providers/AppServiceProvider.php
use Illuminate\Support\Facades\Gate;

public function boot(): void
{
    Gate::define('viewChatFlow', fn ($user) => $user->is_admin);
}
```

Each screen and API endpoint checks a finer ability, which defaults to `viewChatFlow`.
Define any of them to split permissions:

| Ability | Grants |
| --- | --- |
| `chatflow.manage-forms` | Forms list, builder, templates, publishing, notification preview/test |
| `chatflow.view-submissions` | Submissions inbox, detail, delivery activity |
| `chatflow.edit-submissions` | Read/star/status/notes, bulk changes, resend/retry emails |
| `chatflow.delete-submissions` | Trash and permanent deletion |
| `chatflow.export-submissions` | CSV export and download (own exports only) |

The admin needs a logged-in session user (`admin.middleware` defaults to `web`
and `auth`). The JSON API also requires the CSRF token header on writes and
answers failures as JSON (`401` when signed out, `403` when not allowed).

## Embedding forms

Publish a form in the builder, then embed it:

```blade
<x-chatflow::form :id="5" />
<x-chatflow::form :id="5" mode="launcher" position="left" />
<x-chatflow::form :id="5" mode="launcher" bottom-offset="80" />  {{-- above a cookie bar --}}
<x-chatflow::form :id="5" mode="inline" height="640" theme="dark" />

@chatflow(5)
@chatflow(5, ['mode' => 'popup'])
```

```php
echo chatflow(5, ['mode' => 'inline']);
```

Modes: `inline`, `fullpage`, `launcher`, `popup`. Options you leave out use the
form's display settings. On a page whose forms are all launchers or pop-ups, the
chat's script loads only when needed: the visitor reaches for the button or a
`data-cff-open` control, or the form's auto-open time or scroll trigger comes due.
Until then a lightweight button shows in its place. Each published form also has a full-page URL:
`https://your-app.test/chat/{slug}`. The forms list shows a ready-made embed code
for every form.

### Choosing the pages a launcher or pop-up shows on

Place the component once in the layout, then choose the pages in the form's settings, no code needed:

```blade
<x-chatflow::form :id="5" mode="launcher" />
```

**Show on** is under Settings → General → Where it shows in the Sunrice panel, and under
Publish & share → How the form appears in the standalone admin (with a launcher or pop-up chosen there).
Like every setting it reaches visitors when the form is published.

| Show on | |
| --- | --- |
| All pages | The default. |
| Only these pages | The chat shows on the pages listed. |
| All pages except these | The chat shows everywhere else. |

Write one page address per line, up to 100:

| Address | Matches |
| --- | --- |
| `/` | the homepage only |
| `/pricing` | that page only, not `/pricing/pro` |
| `/blog/*` | `/blog` itself and everything under it |
| `https://example.com/pricing?plan=pro` | the same as `/pricing`: a pasted link keeps only its path |

The query string, the `#` part and a slash at the end make no difference; upper and lower case in the path
do. Addresses with accents or other scripts work typed (`/café`) or encoded (`/caf%C3%A9`). In an app
installed in a subfolder, `/pricing` and `/shop/pricing` both work.

**Two languages.** A language prefix is part of the address: list `/pricing` and `/en/pricing`. `/en/*` is
the whole English site, its homepage `/en` included.

**What is not affected.** Forms embedded inline and the full page at `/chat/{slug}` always show: they were
put there on purpose. So is a chat the visitor asks for: `<button data-cff-open="5">` or
`window.ChatFlow.open(5)` opens it on any page, also one where it isn't shown. It disappears again when it
is closed or the visitor goes to another such page.

#### On other pages: nothing, or your own button

With a list, **On other pages** decides what takes the chat button's place where the chat isn't shown.
**Nothing** is the default. **Custom button** is a link in the same corner, with the same colours and the same
space below it, for example to WhatsApp:

| Field | Example |
| --- | --- |
| Button label | `Ask us on WhatsApp` |
| Button link | `https://wa.me/6281234567890` (also other `https://` links, `tel:`, `mailto:`, and pages on the site such as `/contact`) |
| Button icon | WhatsApp, Phone, Email, Chat bubble, or none |
| Open the link in a new tab | on |

With an icon it is a round button like the launcher, and the label is its name for screen readers and on
hover; without one it shows the label. A form in pop-up mode has the same corner button as a launcher, so
the custom button takes that place too. It is a plain link: clicking it counts as neither a view nor a chat.

To use your own markup instead, choose Nothing and follow the element's `hidden` state in CSS. It is set
only while the chat isn't shown:

```css
.my-button { display: none; }
body:has(cff-chat[hidden]) .my-button { display: block; }
```

#### Sites that change pages without a reload

The server always prints the element and the browser decides from the address, so full-page caches are fine,
and so are sites that swap their content with Barba.js, Turbo, Livewire's `wire:navigate` or
`history.pushState()`. Keep the element outside what is swapped:

- Barba.js: outside `data-barba="container"`.
- Livewire: `@persist('chat') <x-chatflow::form :id="5" mode="launcher" /> @endpersist`
- Turbo: `<div id="chat" data-turbo-permanent><x-chatflow::form :id="5" mode="launcher" /></div>`

When a visitor with the chat open goes to a page without it, the chat closes and keeps their answers; back
on one of its pages they carry on where they were. The auto-open time counts from when they arrive on a page
the chat shows on.

#### Deciding in Blade

Developers can leave the setting on All pages and place the component conditionally:

```blade
@unless (request()->is('checkout', 'account/*'))
    <x-chatflow::form :id="5" mode="launcher" />
@endunless
```

This is decided on the server, so it needs a page cache that keeps pages apart and full page loads.

### Endings that send the visitor somewhere

A redirect or a link button opens any `https://` address typed in the ending. Answers can fill in
what comes after the site's name (`https://shop.example.org/thanks?name={{name}}`), never the site
itself. When an answer or a `redirect_url` filter does decide the site, it must be your own site,
WhatsApp, or a host in the form's `completion.allowedRedirectHosts`.

An address that isn't allowed never costs you the submission: it is saved, the visitor reads the
ending's message, and the log gets a warning. The panel points out such an address in the ending
and again before publishing.

## Page caching and new versions

Pages can be cached: the form's current version is inside the page, and a visitor who opens an
older copy carries on with the current version from their first answer. A visitor in the middle of
a chat keeps the version they started with. To show the new version from the first screen, clear
the page cache when a form is published:

```php
Event::listen('chatflow.form_published', fn ($form) => /* clear your page cache */);
```

## Visitor details

A submission keeps where the visitor came from: page, referrer, the first page and campaign of their
visit, UTM, ad click IDs and the page's query string. It shows under Details and in the CSV export.
`defaults.privacy.storeMeta` switches it off for the site, "Store tracking details" for one form.

- Query parameters that look like a login, a signed link or a person (token, password, code,
  signature, email and the like) are never stored, and the rest is capped at 2,000 characters.
- `privacy.ip` is `anonymized` (default), `full` or `none`.
- Nothing is stored for a visitor who sends Do Not Track (`privacy.respectDnt`) or Global Privacy Control.
- Hidden fields and conditions that read the page address always get their value: they are part of the form.
- `defaults.tracking.days` (default 30) is how long the browser remembers the first page and campaign.

To store details only with consent, turn on `privacy.waitForConsent` (Settings → ChatFlow in the
Sunrice panel) and let your cookie banner run this on every page once the visitor agrees, before the
chat starts:

```js
window.cffTracking = Object.assign(window.cffTracking || {}, { consentGranted: true });
```

Upgrading: `tracking.enabled` and `tracking.consentRequired` are gone. A config file that has both on
keeps waiting for consent.

## Cloudflare Turnstile

Off by default. Create a widget in the Cloudflare dashboard, then enter its site key and secret key
under Settings → ChatFlow in the Sunrice panel (stored encrypted), or as
`CHATFLOW_TURNSTILE_SITE_KEY` and `CHATFLOW_TURNSTILE_SECRET_KEY` in `.env`. Turn it on per form under
Settings → Spam, or for every form that doesn't decide for itself with `'captcha' => 'turnstile'` in
`defaults.spam`.

The check runs when the visitor submits, and the server confirms it with Cloudflare before anything is
completed. If it fails or can't load, the visitor keeps their answers, reads why, and can try again; if
Cloudflare can't be reached or refuses the secret key, the log gets a warning. A form without site keys
works as if Turnstile were off, and the panel says so before publishing. With a Content Security
Policy, allow `https://challenges.cloudflare.com` for scripts and frames.

## Conditional questions

A step's `showIf` holds a condition on earlier answers, for example
`{"all": [{"field": "member", "op": "eq", "value": true}]}`. The step is asked only when the condition
is met as the visitor reaches it; if an edited answer changes that, the step's own answer is dropped.
The browser and the server decide it the same way. It adds to `hiddenByDefault` and to `show`/`hide`
rules: a step is asked when all of them allow it. Steps without `showIf` work as before.

## Translations

The visitor chat's text (buttons, notices, error messages) uses Laravel's lang files,
in English and Indonesian. A form speaks its own language setting (Form settings →
Language) or, set to follow the site, the app's current locale (`App::setLocale()`).
Change the wording, or add a language, by publishing the files:

```bash
php artisan vendor:publish --tag=chatflow-lang
```

and editing `lang/vendor/chatflow/{locale}/runtime.php`. Wording set on a form in the
builder wins over the lang files.

To add a language, for example Chinese, copy the English file to a new locale folder and
translate it:

```bash
mkdir -p lang/vendor/chatflow/zh
cp vendor/littleboy130491/chatflow-laravel/lang/en/runtime.php lang/vendor/chatflow/zh/runtime.php
```

The builder then offers it under Form language, and a form set to follow the site uses it
whenever the app's locale is `zh`. Phrases missing from the file show in English.

## Queue and scheduler

Email notifications are queued jobs (`ChatFlow\Laravel\Notifications\DeliverNotification`).
Run a worker:

```bash
php artisan queue:work
```

Schedule the maintenance commands (e.g. in `routes/console.php`):

```php
use Illuminate\Support\Facades\Schedule;

Schedule::command('chatflow:sweep')->hourly()->withoutOverlapping();
Schedule::command('chatflow:retry-deliveries')->everyFiveMinutes();
```

- `chatflow:sweep` marks idle sessions abandoned (firing `chatflow.submission_abandoned`),
  deletes submissions past their retention period, and prunes expired rate-limit,
  idempotency, session and export rows. Retention is off by default; enable it
  site-wide with `defaults.retention` (`enabled`, `days`, `partialDays`) or per form
  under Form settings → Privacy and retention. A form in the trash keeps its own setting.
- `chatflow:retry-deliveries` re-queues deliveries whose retry is due and releases
  deliveries interrupted by a crashed worker.

A submission and its notifications are stored together, so a saved submission always has
them. A delivery that fails is tried again for about a day (nine attempts, with waits
growing from one minute to eight hours) and is then marked failed. Its history is shown in
the submission's activity panel, where it can be retried or resent.

`GET {admin API}/notifications/summary` tells how many submissions have emails that
were not sent: `{"failed": 2, "retrying": 1, "days": 7}` (`failed`: gave up in the last seven
days; `retrying`: failed and will be tried again). The inbox API lists them with
`?delivery=failed` or `?delivery=retrying`. **Send a test** sends at once, without the queue,
and reports whether the mail server took the email.

In the Sunrice panel, the dashboard and the inbox say when emails were not sent and link to
those submissions; **Retry** on a submission's **Emails** tab sends one right away, also
while it waits for its next automatic attempt.

## Email notifications

Forms can send admin notifications and autoresponders. Subjects and bodies support
merge tags: `{{field_key}}`, `{{form_title}}`, `{{submission_id}}`, `{{site_name}}`,
`{{date}}`, `{{all_answers}}`, `{{meta_table}}`, `{{admin_link}}` (admin emails only)
and `[cff_button url="https://…"]Label[/cff_button]`. In an autoresponder `{{all_answers}}` leaves
out hidden fields; name one by its own tag to show it. Choices show
the option's label and yes/no answers the form's own words for them; an address in a button keeps
the stored values. Bodies are limited to a small HTML allowlist. Override the email views by publishing them:

```bash
php artisan vendor:publish --tag=chatflow-views
```

(`resources/views/vendor/chatflow/emails/{layout,admin,autoresponder}.blade.php`).

## Events and filters

Lifecycle actions are Laravel events with positional payloads:

| Event | Payload |
| --- | --- |
| `chatflow.session_started` | `array $session` (sessionId, formId, version, startedAt) |
| `chatflow.submission_partial_saved` | `Submission $submission, Form $form` |
| `chatflow.submission_completed` | `Submission $submission, Form $form` |
| `chatflow.submission_completed_async` | `Submission $submission, Form $form` (from the queue, after the visitor's request; retried when a listener fails) |
| `chatflow.submission_abandoned` | `Submission $submission, Form $form` |
| `chatflow.submission_deleted` | `Submission $submission, Form $form` |
| `chatflow.form_published` | `Form $form` |

```php
Event::listen('chatflow.submission_completed', function ($submission, $form) {
    // …
});
```

A listener that throws never breaks the visitor's request. For
`chatflow.submission_completed_async` it also means "try again": the event is fired again on
the same schedule as a failed email, for all its listeners, so make them safe to run twice
(the submission's `uuid()` identifies it). Use it to pass leads on to a CRM, for example.

Filters change values; register them with `ChatFlow\Laravel\ChatFlow::filter()`:

```php
use ChatFlow\Laravel\ChatFlow;

ChatFlow::filter('email_args', function (array $args, $submission, $form) {
    $args['headers'][] = 'X-Priority: 1';
    return $args;
});
```

| Filter | Value |
| --- | --- |
| `email_args` / `autoresponder_args` | `['to', 'subject', 'message', 'headers', 'attachments']` before sending |
| `submission_payload` | Payload used by notifications |
| `submission_meta` | Stored submission metadata |
| `validate_answer` | Per-answer validation result |
| `redirect_url` | Ending redirect URL (see Endings that send the visitor somewhere) |
| `public_schema` | Form definition sent to visitors |
| `field_types` | Available field types |

## Not in this version

File uploads, magic links, analytics dashboards and event storage, AI assist,
the MCP server, captchas other than Cloudflare Turnstile, Akismet, connectors and webhooks, purge tools, XLSX export,
media library images (bot avatar, option images, email attachments), a global settings
screen (use the config file), and translations of the admin screens.

## Testing

```bash
composer test          # PHP: PHPUnit with Orchestra Testbench (SQLite)
npm test               # TypeScript: Vitest
npm run e2e            # Browser: Playwright
```

`npm run e2e` serves the package in a throwaway Laravel app (Testbench workbench,
see `testbench.yaml`) on port 8123 (`CHATFLOW_E2E_PORT` changes it). It walks one
form through the builder, the visitor chat, the inbox and CSV export, and an
admin email. It needs a Chromium for Playwright (`npx playwright install chromium`).

`composer test` runs two suites: `ChatFlow`, the package itself, and `Sunrice`, the
panel plugin, which needs `sunrice/admin` and so PHP 8.4. On PHP 8.3, leave the panel
out (`composer remove --dev sunrice/admin`) and run `vendor/bin/phpunit --testsuite ChatFlow`.

To run PHPUnit on a database server, give it an empty database and run one suite at a
time (`CHATFLOW_TEST_CONNECTION` is `mariadb`, `mysql` or `pgsql`; the tables in that
database are dropped):

```bash
CHATFLOW_TEST_CONNECTION=pgsql DB_HOST=127.0.0.1 DB_PORT=5432 DB_DATABASE=chatflow_test \
  DB_USERNAME=... DB_PASSWORD=... vendor/bin/phpunit --testsuite ChatFlow
```

CI (`.github/workflows/tests.yml`) runs on every pull request: PHPUnit with SQLite, on
PHP 8.3 without the panel and on 8.4 with it, the typecheck, Vitest and both builds
(failing when the committed `dist/` isn't what the sources build), and Playwright.

## License

GPL-3.0-or-later, see [LICENSE](LICENSE).
