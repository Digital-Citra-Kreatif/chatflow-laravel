# Emails

A form can send any number of emails to your team, and to the visitor at the address they typed. What they say and when
they go out is set per form, under **Emails**; the [sender and look](configuration.md#defaults-for-every-form) are
site-wide.

## Merge tags

In subjects and bodies:

| Tag | |
| --- | --- |
| `{{name}}` | The answer to the question with that key. `{{name|there}}` says "there" when there is none. |
| `{{all_answers}}` | Every answer, as a table. In an email to the visitor without the hidden questions. |
| `{{form_title}}`, `{{site_name}}`, `{{date}}`, `{{submission_id}}` | About the submission; the id is its UUID. |
| `{{meta_table}}`, `{{meta:utm_source}}` | [Visitor details](privacy.md): all of them, or one. |
| `{{admin_link}}` | A link to the submission in the admin. Only in emails to the team. |

Choices show their label, and yes/no answers the chat's own words for them. A button:

```text
[cff_button url="https://example.com/offer?ref={{submission_id}}"]View your offer[/cff_button]
```

Its address must start with `https://`; answers in it use the stored values. Of the tags above it takes answers and
`{{meta:…}}`.

Bodies take a small set of safe HTML. To change the frame around them, publish the views and edit
`resources/views/vendor/chatflow/emails/{layout,admin,autoresponder}.blade.php`:

```bash
php artisan vendor:publish --tag=chatflow-views
```

To change one message in code, see [`email_args`](customizing.md#filters).

## Sending

Emails are jobs on the queue (`ChatFlow\Laravel\Notifications\DeliverNotification`), so they need a
[worker and the scheduler](installation.md#before-you-go-live). They are stored in the same transaction as the submission: a saved
submission always has its emails.

One that fails is tried again up to eight more times over about a day, with waits growing from one minute to eight hours, and
is then marked failed. The panel's dashboard and inbox say so, and **Retry** on the submission sends it right away.
Submissions marked as spam send nothing.

**Send a test** skips the queue and reports whether the mail server took the message. It uses the published version of the
email, with sample answers.

For your own monitoring, the admin API answers `GET /chatflow/admin/api/admin/notifications/summary` with
`{"failed": 2, "retrying": 1, "days": 7}`: submissions with an email given up on in the last seven days, and with one that
will be tried again.
