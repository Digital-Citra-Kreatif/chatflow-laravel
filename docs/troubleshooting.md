# Troubleshooting

**The form doesn't appear on the page.** It must be published and not in the trash. For a launcher or pop-up, check
[Show on](embedding.md#choosing-the-pages-a-launcher-or-pop-up-shows-on). If the page shows "Loading chat…" and nothing more, the
browser couldn't load the script: run `php artisan vendor:publish --tag=chatflow-assets --force` and check that
`/vendor/chatflow/runtime/runtime.js` opens.

**Changes to a form don't show.** Edits stay in the draft until you publish. After that, clear your
[page cache](embedding.md#page-caching).

**`/chatflow/admin` says 403.** Define [`viewChatFlow`](installation.md#let-people-in); outside `local`, nobody is let in without it.

**`/chatflow/admin` says 404.** Is `CHATFLOW_ADMIN_ENABLED` `false`, or are the routes cached from before the install? Run
`php artisan route:clear`.

**The chat says "We could not save your progress".** Look at the failing request to `/chatflow/api/v1` in the browser's
network tab.

| Answer | Cause |
| --- | --- |
| 403 `cff_origin_rejected` | The page's address and `APP_URL` differ: `www` or not, `http` or `https`. Fix `APP_URL`, or trust your [proxy](spam.md#behind-a-proxy) so Laravel knows the visitor uses https. |
| 429 | A [limit](spam.md) was reached. When many visitors get it at once, they probably all seem to have your proxy's address. |
| 404 | The form isn't published any more. |
| 409 `cff_form_limit`, `cff_form_closed` | The form reached its number of submissions or its closing date (Settings → Limits). |
| 419 | Something added CSRF protection to the API. It needs none; keep `web` out of `api.middleware`. |

**Emails don't arrive.** Open the submission's **Emails** tab.

- *No emails listed*: the form has no email switched on whose conditions match, or the submission is spam.
- *pending*: no [queue worker](installation.md#before-you-go-live) is running.
- *failed*: the mail server refused it. The Laravel log has the reason; **Send a test** in the form shows whether it is fixed.
- *sent*: the mail server took it. Check the spam folder and the sender domain's SPF and DKIM.

**Real submissions land in Spam.** They were sent faster than `minSeconds`, or a browser extension filled the hidden field. Lower or
switch off the check for that form under Settings → Spam protection, and mark the submission **Not spam**.

**Unfinished chats never become abandoned, or old submissions stay.** `chatflow:sweep` isn't scheduled. Abandoned
means idle for the form's "Mark unfinished as abandoned after", 30 days by default.

**A redirect doesn't happen.** The log says "ChatFlow left out the ending's redirect" when the
[address isn't allowed](forms.md#endings-that-go-somewhere).

**Exports fail with "Export unavailable".** Make `storage/app/private` writable for PHP.

**An AI agent only gets five tools.** Its token is [read-only](ai-agents.md#tools).
