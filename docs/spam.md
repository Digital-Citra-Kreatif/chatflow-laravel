# Spam protection

Every form starts with three quiet checks. A form can change them under Settings → Spam protection; the site's defaults are under
`defaults.spam`, and in the Sunrice panel under Settings → ChatFlow.

| Key | Default | |
| --- | --- | --- |
| `honeypotEnabled` | `true` | A field people don't see. Whoever fills it in is a bot. |
| `minSeconds` | `2` | Sent sooner than this after the chat was shown: a bot. |
| `rateLimit`, `rateWindowSeconds` | `10`, `600` | Submissions per form and visitor address in that many seconds. |
| `startLimit` | `300` | New chats per form and address per 10 minutes. Site-wide only. Many people can share one address (mobile networks, offices), so keep it high. |

The first two mark a submission as spam: it is saved under the inbox's **Spam** tab, sends no emails and fires no
`submission_completed` event. The limits refuse with a countdown until the visitor can try again. For IPv6 the address counts
per /64 network, which is what one connection gets.

## Cloudflare Turnstile

Off by default.

1. Create a widget in the Cloudflare dashboard.
2. Enter its site key and secret key under Settings → ChatFlow in the Sunrice panel (the secret is stored encrypted), or in
   `.env` as `CHATFLOW_TURNSTILE_SITE_KEY` and `CHATFLOW_TURNSTILE_SECRET_KEY`.
3. Turn it on for a form under Settings → Spam protection, or for every form that doesn't choose for itself with
   `'captcha' => 'turnstile'` under `defaults.spam`.

The check runs when the visitor sends the form, and the server confirms it with Cloudflare first. If it fails or can't load,
visitors keep their answers, read why and can try again. If Cloudflare can't be reached or refuses the secret key,
the log gets a warning. Without keys a form works as if Turnstile were off, and the panel says so before publishing.

With a Content Security Policy, allow `https://challenges.cloudflare.com` for scripts and frames.

## Behind a proxy

The limits are only fair when ChatFlow sees each visitor's own address. It finds it behind a proxy on a private network, behind
Cloudflare, and behind any proxy your app trusts, also several in a row. A load balancer with a public address must
be trusted in Laravel; without that all its visitors look like one:

```php
// bootstrap/app.php
->withMiddleware(function (Middleware $middleware): void {
    $middleware->trustProxies(at: ['203.0.113.10']);
})
```

`defaults.proxy.mode` can narrow this: `direct` uses only the connecting address, `cloudflare` only Cloudflare's header, and
`custom` only `X-Forwarded-For` from the `trustedRanges` you list.
