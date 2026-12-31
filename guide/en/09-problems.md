# Common problems

## The chat doesn't show on my website

- Is the form published? The badge must say **Live**.
- Does **Show on** under **Settings → Where it shows** include this page? Check the spelling, and the language prefix such as `/en`.
- Was the embed code placed on this page?

## My change isn't visible

Click **Publish**: edits stay in the draft until then. If it still isn't there, your site may keep saved copies of its pages. Ask your developer to
clear the page cache.

## I get no emails

1. Look under **Chat submissions** if the submission is there. If it is under **Spam**, no email was sent.
2. Open it and look at **Emails**. If the email was sent, check the spam folder of your mail.
3. If no email is listed, look in the form under **Emails**: is the switch next to it on, is **To** filled in, and does **Only when the answers match** fit?
4. Use **Send a test** to see whether the site can send email at all.

## A question is never asked

Open **Logic**: problems are listed at the top. Often a condition compares with the wrong value, or uses **is** where a multiple choice
needs **contains**. [More about rules](03-rules.md)

## A message shows an empty space instead of a name

The word in `{{…}}` must be the question's **Field key**, not its label. If the question can be skipped, give a word for that case:
`{{name|there}}`.

## Visitors aren't sent to my page

The address must be complete and start with `https://`. The ending says so if something is wrong with it.

## "The draft was not saved"

Something in a field can't be stored. The message names each field: click one to go there. The field says what to change, and its tab has a red
mark. What you typed stays, and as soon as everything is right the form saves itself.

## "Another admin is editing this form"

A colleague has the form open, so you can look but not change anything. As soon as they close it, the fields work again by
themselves. What you had already typed is still there.

## "Someone else saved this form"

A colleague, or you in another tab, saved the same form. **Load their version** drops your last changes. **Keep mine** replaces theirs. If you
aren't sure, ask first.

## A visitor says they have to wait

Too many chats came from the same address in a short time, for example from an office. It passes by itself within ten minutes. If it happens
often, raise the limits under **Settings → Spam protection**, or ask your developer.

## I can't delete a form

A form with submissions can't be deleted for good. Leave it in the trash, or delete its submissions first.
