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

## Site-wide emails

In a Sunrice panel with [`sunrice/notifications`](https://github.com/Digital-Citra-Kreatif/sunrice-notifications), a new submission
is also an event in the shared editor, **Settings → Email notifications**. A rule there covers all forms, or those that match its
conditions. [Set it up](sunrice.md#site-wide-emails). Without the package nothing changes.

| | A form's own emails | Site-wide rules |
| --- | --- | --- |
| For | Everything about one form, and every email to the visitor | One alert to the same people for all or several forms |
| Tags | Every answer by itself, links, buttons | The list below, plain text |
| When mail fails | Tried again by itself for about a day | [Not tried again by itself](#sending-by-a-rule) |

Important leads belong in a form's own email.

There is no built-in rule: nobody gets a second email until someone makes and activates one. After that, a person who is in both a
form's own email and a rule gets both. Turn one of them off.

### Tags and conditions

| Tag | |
| --- | --- |
| `{form_id}` | The form's number, for conditions. It never changes. |
| `{form}` | The form's name |
| `{submission_number}`, `{date}` | The submission's number in the inbox, and when it was started, in the app's time zone |
| `{name}`, `{email}`, `{phone}` | The first answer of that kind; empty when the form does not ask. `{name}` is a short text question with a key or label such as `name`, `Your name`, `full_name`, `Nama Anda` or `nama_lengkap`. |
| `{answers}` | All answers, one per line, without hidden questions. Cut after 9,900 bytes. Use it in the message, not in the subject. |
| `{page}` | The page the chat was on, without its query string |
| `{source}` | The campaign (`google / cpc / spring`), else the site the visitor came from |
| `{panel_address}` | The submission's address in the panel, as text. It has no key in it: opening it takes a login. |

`{page}` and `{source}` follow the form's [privacy settings](privacy.md). For one form, use a condition on **Form** (`form_id`) and choose it
from the list. A condition on **Form name** (`form`) stops matching when the form gets another name.

The email is in the form's language, English or Indonesian, so fill in both.

### Recipients

**Staff who can see chat submissions** (`submission_viewers`) are the panel's users who may view submissions, super admins included, up to 100. Someone with
`notifications.route` can also choose roles and type addresses. No recipient ever comes from what a visitor typed.

### Sending by a rule

ChatFlow stores the hand-over to the rules with the submission and does it on its own queue. When that fails, because a rule is broken or
the package's tables are missing, it is tried again like an email, and the visitor and the form's own emails never notice. The
package then sends each email from the app's default queue, so a worker has to run that one too.

What happens then is under **Delivery history** in the editor. *Pending* and *Failed* emails can be retried there by hand. When the
mail server gives an error the email is *Unconfirmed*: it may have arrived, so the package never sends it again. The submission is in
the inbox either way.

Each rule sends one email per submission and address, however often the event is repeated. Spam sends nothing, and a submission that is
deleted, in the trash or marked as spam before the email goes out is skipped. The package's delivery records hold no answers.
