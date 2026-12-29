# ChatFlow

ChatFlow adds conversational, chat-style forms to the panel: a builder, a submissions inbox,
CSV export, email notifications and Settings → ChatFlow. It is the `chatflow-laravel`
package's panel plugin (`ChatFlow\Laravel\Sunrice\ChatFlowPlugin`).

## Permissions

| Permission | Allows |
| --- | --- |
| `chatflow.manage-forms` | Forms, the builder, templates, publishing |
| `chatflow.view-submissions` | The inbox, submission details, the dashboard tiles |
| `chatflow.edit-submissions` | Status, read/star, notes, resending emails |
| `chatflow.delete-submissions` | Trashing and deleting submissions |
| `chatflow.export-submissions` | CSV export |
| `chatflow.settings.chatflow` | Settings → ChatFlow |

Inside the panel only these permissions grant access.

## Embedding forms

Each form's **Share** tab gives its link, a QR code and its Blade embed code:

```blade
<x-chatflow::form :id="5" mode="inline" />
```

Modes: `inline`, `fullpage`, `launcher` (a floating button) and `popup`. Full-page forms
live at `/{fullpage_base}/{slug}` (`config/chatflow.php`).

### Choosing the pages

A launcher or pop-up placed once in the layout shows on every page, or on the ones chosen under
**Settings → General → Show on**: "Only these pages" or "All pages except these", with one address per line:

```text
/
/pricing
/en/pricing
/blog/*
```

- `/` is the homepage, `/pricing` one page, `/blog/*` is `/blog` and everything under it. A pasted link keeps
  only its path; the query string, `#` part and trailing slash make no difference.
- Each language has its own address: list `/pricing` and `/en/pricing`.
- Inline forms and the full page always show. `data-cff-open="5"` and `ChatFlow.open(5)` open the chat on any page.
- **On other pages** shows nothing, or a custom button in the chat button's place: a label, a link
  (`https://wa.me/6281234567890`, `tel:`, `mailto:`, another `https://` address or a page such as `/contact`),
  an icon, and whether it opens in a new tab.
- For your own markup there, choose Nothing and use the element's `hidden` state:
  `body:has(cff-chat[hidden]) .my-button { display: block }`.
- The browser decides from the address, so cached pages and sites that change pages without a reload
  (Barba.js, Turbo, `wire:navigate`) work, as long as the element stays outside the part that is swapped
  (`@persist` in Livewire, `data-turbo-permanent` in Turbo).
- In Blade instead: `@unless (request()->is('checkout')) … @endunless` around the component.

The package's README has the details.

## Site defaults

Settings → ChatFlow holds the defaults forms start from. Empty fields follow
`config/chatflow.php`; saved values override it. In code:
`ChatFlow\Laravel\Support\Settings::get()`.

## Maintenance

Schedule `chatflow:sweep` hourly (abandoned sessions, retention, expired rows and exports)
and `chatflow:retry-deliveries` every five minutes, and run a queue worker for emails.

## AI tools

Read-only: `chatflow_list_forms`, `chatflow_list_submissions`, `chatflow_get_submission`.
They use the token's user's permissions.
