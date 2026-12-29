# Working on ChatFlow

The PHP is in `src/`, the standalone admin and the visitor's chat in `resources/js/`, and the Sunrice panel's pages in
`sunrice/` ([how that is built](SUNRICE.md)). Building the frontend needs Node.js 24 or newer:

```bash
npm install
npm run build
npm run build:sunrice   # after npm --prefix sunrice install
```

`dist/` is committed, so that installing the package needs no Node.js: commit the build with the change.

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

`composer test` runs three suites: `ChatFlow`, the package itself; `Mcp`, the tools for AI agents, which
needs `laravel/mcp`; and `Sunrice`, the panel plugin, which needs `sunrice/admin` and so PHP 8.4.
`sunrice/admin` brings `laravel/mcp`. On PHP 8.3, leave the panel out (`composer remove --dev sunrice/admin`)
and run `vendor/bin/phpunit --testsuite ChatFlow`; for the tools too, `composer require --dev laravel/mcp`
and run `Mcp` as well.

The tests of the site-wide emails (`tests/Sunrice/SiteEmailsTest.php`) are skipped without `sunrice/notifications`. It needs a newer panel
than the one the SDK copy is from, so install both for the run and undo the change to `composer.json` afterwards:

```bash
composer require --dev -W sunrice/admin:^0.8.22 sunrice/notifications:^0.1.1
vendor/bin/phpunit tests/Sunrice/SiteEmailsTest.php
```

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

## Documentation

One source per topic: the [user guide](guide/en) for people who make forms (English and Indonesian, `guide/`), and the
[developer docs](docs) for people who install and extend ChatFlow. The Sunrice panel shows both under Help. A change
that people notice also gets a line in [CHANGELOG.md](CHANGELOG.md).
