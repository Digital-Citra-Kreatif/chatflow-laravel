# After the form is sent

When a visitor finishes, several things can happen together: they read a message or go to a page, you get an email, and they
get one too. The answers are saved first, whatever happens next.

## Endings

An ending is the last thing visitors see. Open **Endings**; a form can have up to twenty.

**Ending type** is one of two:

- **Show a thank-you message**: write it under **Messages (one per line)**. `{{name}}` works here too.
- **Go to a page or WhatsApp**: type the full address under **Redirect URL**, starting with `https://`.

Which one a visitor gets: the ending of a [rule or an outcome](03-rules.md) if there is one, else the **Default ending**
at the top.

There you also choose what happens **After the last question**: **Submit automatically**, **Show a Submit button**, or **Show the
answers for review, then Submit**. The last one is best for orders and appointments.

### Go on in WhatsApp

Use a redirect to `https://wa.me/` and your number with country code, without `+` or `0` in front:

```text
https://wa.me/6281234567890?text=Hi, I am {{name}} and I have a question about {{topic}}
```

WhatsApp opens with the message filled in; the visitor still has to send it. Their answers are already in your inbox.

### Pass answers to the next page

Switch on **Add answers to the link** and list the field keys. The next page then gets them in its address, for example `?name=Rina`.
Leave out private answers: addresses stay in the browser's history.

If an address can't work, the ending says why, and visitors see its messages instead.

## Emails to your team

Under **Emails → Admin notifications**, click **Add admin email**:

- **To**, **Cc** and **Bcc**: separate several addresses with commas.
- **Subject** and **Message**: `{{all_answers}}` is a table of all answers, `{{name}}` one answer, `{{admin_link}}` a link to the
  submission.
- **Reply-to**: write `{{email}}`, and your reply goes straight to the visitor.
- **Delay (seconds)**: send it later, up to a day.
- **Only when the answers match**: send it only for certain answers.

**Also notify when a visitor leaves contact details but does not finish** tells you about people who stopped halfway.

## An email to the visitor

Under **Autoresponders**, click **Add autoresponder**. **Send to the address in** is the email question of your form, so the form needs one.
A confirmation with `{{all_answers}}` gives people a copy of what they sent.

With **Send only the first autoresponder that matches** you can write one for each situation and put a general one last.

## Emails for the whole site

Some sites also have **Settings → Email notifications**. A rule there can tell the same people about new submissions of every form,
so you don't have to set it up in each one.

- **A form's own emails** are best for one form, for anything to the visitor, and for leads you can't miss: one that fails is tried
  again by itself for about a day.
- **A site-wide rule** is best for one short alert about all forms. Its emails are not tried again by themselves: look under
  **Delivery history** now and then, and click **Retry** on the ones that failed. *Unconfirmed* ones can't be sent again; find those
  submissions in your inbox.

To make a rule:

1. Click **New notification** and choose the event **ChatFlow · New chat submission**.
2. Choose the recipients. `submission_viewers` is everyone who may see submissions in the panel.
3. For all forms, leave the conditions empty. For one form, click **Add condition** and set `form_id` `=` the form's number. The number is at
   the top of the form's **Emails** tab, and stays the same when you rename the form.
4. Check the message in both languages, switch on **Active** and save.

People who are in the form's own email and in a rule get two emails. Take them out of one. Don't see the page? Ask your administrator for
access.

## Everything together

*A request for a quote: sales gets the large ones, the visitor gets a confirmation, and everyone goes on in WhatsApp.*

1. **Endings**: one ending, **Go to a page or WhatsApp**, with your WhatsApp address.
2. **Emails**: an admin email to the office, without conditions.
3. A second admin email to sales, with **Only when the answers match**: budget **is more than** 50000000.
4. An autoresponder: `Thank you {{name}}, this is what you sent us:` and `{{all_answers}}`.

## Test the emails

**Preview** shows an email with sample answers. **Send a test** really sends it and says at once whether that worked. A test uses
the *published* version, so publish first.

If an email can't be sent, ChatFlow keeps trying for about a day. [What you see then](07-submissions.md).
