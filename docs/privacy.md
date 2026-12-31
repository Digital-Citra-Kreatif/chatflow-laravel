# Visitor details and privacy

With each submission ChatFlow can keep where the visitor came from: the page, the referrer, the first page and campaign of
their visit, UTM and ad click ids, and the page's query string. The submission shows them under **Details**, and the CSV
has a column for each.

| Key under `defaults` | Default | |
| --- | --- | --- |
| `privacy.storeMeta` | `true` | Store these details at all. |
| `privacy.ip` | `anonymized` | The IP address: `anonymized`, `full` or `none`. |
| `privacy.storeUserAgent` | `false` | Also store browser and device. |
| `privacy.respectDnt` | `true` | Store nothing for a visitor whose browser sends Do Not Track. |
| `privacy.waitForConsent` | `false` | [Wait for consent](#only-with-consent). |
| `tracking.days` | `30` | How long the browser remembers a visitor's first page and campaign, 1 to 90 days. |

The first four can be set per form, under Settings → Privacy and retention. Whatever you choose:

- `storeMeta` off means none of this is stored, the IP address and device included.
- Nothing is stored for a visitor who sends Global Privacy Control.
- Parameters that look like a login, a signed link or a person (token, password, code, signature, email and the like) are never
  stored, and the rest is cut at 2,000 characters.
- Hidden questions and conditions that read the page's address always get their value: they are part of the form.

## Only with consent

Turn on `privacy.waitForConsent` (in the Sunrice panel: Settings → ChatFlow), and let your cookie banner run this on
every page once the visitor agrees, before the chat starts:

```js
window.cffTracking = Object.assign(window.cffTracking || {}, { consentGranted: true });
```

Until then the form works as usual and the details stay empty.

## Retention

Off by default: submissions stay until someone deletes them. Site-wide, or per form under Settings → Privacy and retention:

| Key under `defaults` | Default | |
| --- | --- | --- |
| `retention.enabled` | `false` | Delete old submissions automatically. |
| `retention.days` | `360` | How long to keep them, whatever their status. |
| `retention.partialDays` | `null` | Delete partial and abandoned ones sooner. |

`chatflow:sweep` does the deleting, so it must be [scheduled](installation.md#before-you-go-live). A form in the trash
keeps its own setting.

## What stays in the visitor's browser

With "Let visitors continue where they left off" on, the browser's local storage holds the unfinished answers, and a cookie
(`cff_s_{form id}`) the key to the session. Both go when the chat is sent, started over or expired. On shared computers, turn it off, or switch
on the notice that tells visitors about it (Settings → Sessions and resume).

The first page and campaign are kept in local storage (`cff_ft`) under the rules above. Inter, Roboto and Open Sans load from
Google Fonts when a form's design uses them; the default font makes no outside request. Cloudflare Turnstile loads from Cloudflare.

## Exports

CSV files are private: stored outside the web root, downloadable only by whoever made them, and deleted after 24 hours. Cells
that a spreadsheet would run as a formula are made harmless with a leading `'`.
