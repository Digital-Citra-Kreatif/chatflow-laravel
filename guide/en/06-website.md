# The chat on your website

## Four ways to show it

Choose the **Display mode** under **Settings → Where it shows**:

| Display mode | Good for |
| --- | --- |
| **Inside the page content** | A contact page: the chat is simply there. |
| **Floating chat button** | Every page: a round button in the corner. |
| **Pop-up** | Something important: a window in the middle of the page. |
| **Its own full page** | Links from email, social media and QR codes. |

For the button and the pop-up you can also choose the side, let the chat **Open by itself after (seconds)** or after scrolling, and use
**Space below the button (px)** if something else is in that corner. Don't let it open too soon: give people time to read first.

## Put it on the site

1. **Publish** the form.
2. Open **Share**, then **For developers**, and copy the **Embed code**.
3. Give it to whoever builds your website. It takes one line, in the page or in the layout that all pages share.

> [!TECHNICAL]
> All options are in the developer docs: [Putting a form on the site](docs:chatflow/embedding).

This is needed once. After that you change the form, and even where the button shows, by yourself.

## A link or a QR code

**Share → Form link** always works, without a developer. **Download QR code** gives you an image to print.

With **Prefill answers in the link** some answers are filled in already, for example the branch in the link you send from that
branch. Visitors can change them. Never put personal details in a link.

## Show on: choose the pages

A chat button or pop-up normally shows on every page. To change that, open **Settings → Where it shows** and find **Show on**:

- **All pages**
- **Only these pages**: just the ones you list.
- **All pages except these**: everywhere else.

![Show on, with a list of pages and a WhatsApp button for the other pages](../images/show-on-en.webp)

Write one address per line, or paste the link from your browser:

| You write | Where |
| --- | --- |
| `/` | the homepage |
| `/pricing` | that page only |
| `/blog/*` | the blog and everything under it |

If your site has two languages, add both addresses: `/pricing` and `/en/pricing`.

A form inside a page and the form's own link always show.

## On other pages: a WhatsApp button

**On other pages** decides what visitors see where the chat isn't shown: **Nothing**, or a **Custom button** in the same
corner. For WhatsApp:

1. **Button label**: `Ask us on WhatsApp`
2. **Button link**: `https://wa.me/6281234567890`, with your own number
3. **Button icon**: **WhatsApp**
4. Switch on **Open the link in a new tab**, so that your page stays open.

A phone number (`tel:+6281234567890`), an email address (`mailto:hello@example.com`) and a page of your site (`/contact`) work too.

**Publish** to put the change live.

## Coming back later

Visitors who leave halfway can carry on where they were, for 30 days. **Settings** has the choices under **Sessions and
resume**. Switch off **Let visitors continue where they left off** for forms on a shared computer, such as a tablet at your desk.

Under **Limits** a form can close by itself, on a date and time or after a number of submissions.
