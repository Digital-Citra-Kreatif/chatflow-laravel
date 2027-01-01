# Putting a form on the site

Publish the form, then place it in a Blade view by its id. The forms list and the **Share** tab have the code ready to
copy.

```blade
<x-chatflow::form :id="5" />
```

The same in other forms:

```blade
@chatflow(5)
@chatflow(5, ['mode' => 'popup'])
{!! chatflow(5, ['mode' => 'inline', 'bottom_offset' => 80]) !!}
```

A form that isn't published, or is in the trash, shows nothing. The page and the chat's API must be on the same site:
the chat can't be embedded on another domain.

## A conversation inside your own page

For a contact page that already has a header, use the inline conversation presentation.
Keep the logo, reply channel and restart control in that header. For example, if you reply by email,

```blade
<section id="contact">
    <header>
        <strong>Studio</strong> Kami balas lewat email.
        <button type="button" id="restart">Mulai ulang</button>
    </header>
    <x-chatflow::form :id="5" mode="inline" presentation="conversation" />
</section>
<script>
    document.querySelector('#restart').addEventListener('click', () => {
        document.querySelector('#contact cff-chat')?.dispatchEvent(new Event('cff:restart'));
    });
</script>
```

The equivalent renderer option is `'presentation' => 'conversation'`. It emits
`data-presentation="conversation"` on the inline `cff-chat`. Other modes ignore the option.
The built-in conversation uses site colors and typography in place of the form’s appearance settings.

```css
#contact { display: grid; grid-template-rows: auto minmax(0, 1fr); height: 100dvh; }
#contact cff-chat {
    --cff-height: 100%;
    --cff-surface: #edf8ff;
    --cff-incoming: #fff;
    --cff-ink: #211a52;
    --cff-accent: #211a52;
    --cff-on-accent: #fff;
    --cff-font: system-ui, sans-serif;
}
```

Without `--cff-height`, the embed uses its configured pixel height. Give percentage heights a
definite parent height. If the keyboard overlays your layout, size the page to
`window.visualViewport.height` on viewport resize. The thread follows its latest prompt when
the host resizes. The composer includes bottom safe-area padding.

Choosing a topic opens the corresponding form. The pencil edits an answer or returns to topic
selection. Restart asks before clearing a draft, then returns to the topic picker when present.
The send arrow answers one question. Visitors confirm submission explicitly even when automatic
submission is configured. A file uploads on selection. Its name appears only in the current chat
and optional files can be removed by editing the reply.

## What visitors see

The first step shows its configured messages and controls together. A welcome with a start button
still waits for that button. Later steps follow the form’s message speed. The header shows the
configured name. It makes no claim about staff availability.

In a corner chat, choose **Minimize chat** (−) or press Escape while the chat has focus. Open it
again on the same page to continue with the current draft. The page keeps the same chat mounted.
Minimizing adds no browser storage. After a reload, the form’s existing resume settings apply.
Once an answer is recorded, **Start over** asks for confirmation before clearing it.

The corner panel grows upward from the reply bar, then scrolls within the panel. Ordinary text and
email questions use a send arrow. An explicit button label takes priority, and a review step keeps
its Submit button. Visitors can select a previous answer to edit it.

Enter sends a text answer. Shift+Enter adds a line in a longer answer. The chat confirms a successful
submission alongside any configured ending message. Customize the new labels with the
`minimizeChat`, `submitted`, `sendAnswer`, `replyHint`, `messageHint` and `emailHint` runtime translations.

## Options

What you leave out follows the form's own settings (Settings → Where it shows), so the owner can change it without you.

| Component | Directive and function | |
| --- | --- | --- |
| `mode` | `mode` | `inline` in the page, `launcher` a button in the corner, `popup` a button that opens a centred window, `fullpage` |
| `height` | `height` | Inline height in pixels, 200 to 2000 (600) |
| `theme` | `theme` | `light`, `dark` or `auto` |
| `position` | `position` | `left` or `right`, for the button |
| `auto-open` | `auto_open` | Opens by itself after this many seconds, 0 to 3600 |
| `scroll-percent` | `scroll_percent` | Opens by itself after scrolling this much of the page, 0 to 100 |
| `bottom-offset` | `bottom_offset` | Extra space below the button in pixels, 0 to 400, such as above a cookie bar |

```blade
<x-chatflow::form :id="5" mode="inline" height="640" theme="dark" />
<x-chatflow::form :id="5" mode="launcher" position="left" bottom-offset="80" />
```

On a page with only launchers or pop-ups the chat's script loads when it is needed: when the visitor reaches for the
button, or a timer or scroll trigger comes due.

## A page of its own

Every published form is also at `/chat/{slug}`; the **Share** tab has the link and a QR code. To give those pages your
site's header and footer, name a layout that has a `content` section:

```php
// config/chatflow.php
'fullpage_layout' => 'layouts.app',
```

Search engines are asked not to index these pages; see [`fullpage_noindex`](configuration.md).

## Your own buttons and links

Any element can open a launcher or pop-up that is on the page:

```html
<button type="button" data-cff-open="5">Chat with us</button>
```

From JavaScript, once the page has loaded:

```js
window.ChatFlow?.open(5);                          // opens it; false when it isn't on the page
window.ChatFlow?.prefill({ name: 'Rina' }, 5);     // suggested answers, by question key
```

On a page with only launchers the script waits for the visitor, so `window.ChatFlow` may not be there yet: prefer
`data-cff-open`, which works from the start. (With "Show on" set, `ChatFlow.open()` works from the start too.)

Answers can also be suggested in the address of the page: `?cff_prefill[name]=Rina`. For choices, use the stored value;
for a question with several answers, separate them with commas. Visitors can change them. Addresses end up in browser
history and logs, so never put personal data in them.

The `<cff-chat>` element sends events that bubble, for your own analytics. They hold ids, never answers:

```js
document.addEventListener('cff:complete', (event) => console.log(event.detail.formId));
```

| Event | When |
| --- | --- |
| `cff:start` | The visitor starts the chat |
| `cff:step` | A question is shown (`stepId`) |
| `cff:complete` | The chat is sent |
| `cff:contact` | The contact button in the chat's header is clicked |

## Choosing the pages a launcher or pop-up shows on

Place the component once in the layout. The owner then chooses the pages, without code: **Show on**, under
Settings → Where it shows in the Sunrice panel, or Publish & share → How the form appears in the standalone
admin. Like every setting it reaches visitors when the form is published.

| Show on | |
| --- | --- |
| All pages | The default. |
| Only these pages | The chat shows on the pages listed. |
| All pages except these | The chat shows everywhere else. |

One address per line, up to 100:

| Address | Matches |
| --- | --- |
| `/` | the homepage only |
| `/pricing` | that page only, not `/pricing/pro` |
| `/blog/*` | `/blog` itself and everything under it |
| `https://example.com/pricing?plan=pro` | the same as `/pricing`: a pasted link keeps only its path |

- The query string, the `#` part and a slash at the end make no difference. Upper and lower case do.
- Accents and other scripts work typed (`/café`) or encoded (`/caf%C3%A9`).
- A language prefix is part of the address: list `/pricing` and `/en/pricing`. `/en/*` is the whole English site, `/en`
  included.
- In an app installed in a subfolder, `/pricing` and `/shop/pricing` both work.

Inline forms and a form's own page always show: they were put there on purpose. So does a chat the visitor asks for, with
`data-cff-open` or `ChatFlow.open()`, until it is closed or the visitor goes to another page without it.

### On other pages: nothing, or your own button

With a list, **On other pages** decides what takes the button's place where the chat isn't shown: **Nothing**, or a
**Custom button** in the same corner, with the same colours and the same space below it. It is a plain link; clicking it
counts as neither a view nor a chat.

| Field | Example |
| --- | --- |
| Button label | `Ask us on WhatsApp` |
| Button link | `https://wa.me/6281234567890`, any other `https://` link, `tel:`, `mailto:`, or a page such as `/contact` |
| Button icon | WhatsApp, Phone, Email, Chat bubble, or none: then the label shows |
| Open the link in a new tab | on or off |

For your own markup, choose Nothing and follow the element's `hidden` state, which is set only while the chat isn't shown:

```css
.my-button { display: none; }
body:has(cff-chat[hidden]) .my-button { display: block; }
```

### Deciding in Blade

Leave Show on at All pages and place the component conditionally:

```blade
@unless (request()->is('checkout', 'account/*'))
    <x-chatflow::form :id="5" mode="launcher" />
@endunless
```

The server decides this, so it needs full page loads and a page cache that keeps pages apart.

## Sites that change pages without reloading

With "Show on" the browser decides from the address, also when Barba.js, Turbo, Livewire's `wire:navigate` or
`history.pushState()` changes the page. Keep the element outside the part that is swapped:

- Barba.js: outside `data-barba="container"`.
- Livewire: `@persist('chat') <x-chatflow::form :id="5" mode="launcher" /> @endpersist`
- Turbo: `<div id="chat" data-turbo-permanent><x-chatflow::form :id="5" mode="launcher" /></div>`

A visitor who goes to a page without the chat keeps their answers and carries on where they were when they return. The
auto-open time counts from when they arrive on a page the chat shows on.

## Page caching

Pages with a form can be cached in full. The form's current version is inside the page, and a visitor who opens an older
copy carries on with the current version from their first answer. A chat in progress keeps the version it started with.

To show a new version from the first screen, clear the page cache when a form is published:

```php
use Illuminate\Support\Facades\Event;

Event::listen('chatflow.form_published', fn ($form) => Cache::tags('pages')->flush()); // your page cache here
```

Leave the chat's API (`/chatflow/api/*`) out of any cache. The script tags carry `data-no-optimize` and `data-cfasync`
so that optimisers leave them alone; if yours doesn't, exclude `vendor/chatflow`.
