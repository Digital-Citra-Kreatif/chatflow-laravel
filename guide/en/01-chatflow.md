# Chat forms (ChatFlow)

ChatFlow forms ask their questions one at a time, like a chat. You find them under
**ChatFlow** in the sidebar: **Chat forms** to build them and **Chat submissions** to read the answers.

## Creating a form

1. Open **Chat forms** and click **New form**.
2. Start blank, pick a template, or import a form someone exported.
3. The builder opens. Your changes save themselves every few seconds; the badge next to
   the title says **Saved** when they have.

## Building the conversation

- **Questions**: click **Add field** to add a question after the one you selected, drag
  the handles to reorder, and edit the selected question on the right: what the bot says,
  whether an answer is required, the choices.
- **Endings**: what the visitor sees at the end, or a page they go to. Type the page's full
  address, starting with `https://`. If visitors can't be sent there, the ending says why.
- **Rules** (on a question): switch on **Show this question only if…** and pick the earlier
  answer it depends on; everyone else skips it. Below it, **After the answer** can jump to
  another question or end the chat. **Logic** lists every rule in words and can choose the
  ending from the answers. A choice can also lead to a question of its own (option → **More**).
- **Design**: colours and style, with the chat beside it as visitors will see it.
- **Settings**: where the form shows, saving and resuming, privacy, spam protection and
  the chat's built-in texts.
- **Emails**: emails to your team and to the visitor after a submission. **Send a test** shows
  right away whether the email was sent.

Nothing reaches visitors until you click **Publish**. If something would not work, it is listed there first: a question nobody gets, a `{{tag}}` that
matches no question, a redirect with an incomplete address, or no email to your team. You can
publish anyway. After that, edits stay in the draft
until you publish again; the badge says **Unpublished changes** meanwhile.

## Sharing

The **Share** tab has the form's link, a QR code and the code a developer pastes into the
website.

## Choosing the pages the chat shows on

A chat button or pop-up normally shows on every page of the website. To limit it, open
**Settings → General** and find **Show on**:

- **All pages**: everywhere.
- **Only these pages**: just the pages you list.
- **All pages except these**: everywhere but the pages you list.

Write one page address per line. You can also paste the full link from your browser.

| You write | The page |
| --- | --- |
| `/` | the homepage |
| `/pricing` | the page yoursite.com/pricing |
| `/blog/*` | yoursite.com/blog and everything under it |

If your site has two languages, each has its own address: add both `/pricing` and `/en/pricing`.

**On other pages** decides what visitors see where the chat isn't shown: **Nothing**, or a
**Custom button** in the same corner. For a WhatsApp button:

1. **Button label**: `Ask us on WhatsApp`.
2. **Button link**: `https://wa.me/` followed by your number with the country code, such as
   `https://wa.me/6281234567890`. An email (`mailto:`), phone (`tel:`) or page link works too.
3. **Button icon**: WhatsApp. Choose **No icon, show the label** to show the text instead.
4. Switch on **Open the link in a new tab** if visitors should keep your page open.

Then click **Publish**. Good to know:

- A developer places the chat in the website's layout once; after that you choose the pages here.
- A visitor who leaves for a page without the chat keeps their answers and can carry on later.
- A form placed inside a page, and the form's own link, always show.
- A button on your site made to open the chat works on every page.

## Reading submissions

**Chat submissions** lists the answers, newest first. Unread ones have a dot. Use the tabs for
partial and abandoned conversations, and the filters to find someone. Open a submission to
read the answers or the whole conversation, add a private note, change its status or send
its emails again. If an email could not be sent, the dashboard and this
page say so: click **Show the ones not sent**, open a submission and choose **Retry** under
**Emails**. The answers are always saved, whatever happens to the email. **Details** shows where the visitor came from: the page, the campaign and the
parameters in the address. **Export CSV** downloads one form's submissions for a spreadsheet.
