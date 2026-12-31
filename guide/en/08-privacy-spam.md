# Visitor details, privacy and spam

## What is stored about visitors

Besides the answers, a submission's **Details** can show which page the visitor was on, which site or campaign brought them, and
their shortened IP address. It helps you see which advertisement works.

You decide per form under **Settings → Privacy and retention**. A field you leave alone follows the site's own setting.

- **Store tracking details**: the page, the website they came from, and the campaign.
- **IP addresses**: in full, shortened (**Store anonymized**) or not at all.
- **Store browser and device**: off, unless you switch it on.
- **Respect Do Not Track**: store nothing for visitors whose browser asks for that.

Passwords, codes and email addresses in a page's address are never stored.

If your site has a cookie banner, ChatFlow can wait for permission before it stores these details. A developer connects the two.

## Delete old answers

Don't keep personal data longer than you need it. With **Delete old submissions automatically** you choose after how many days; unfinished
chats can go sooner. This is permanent, so export first what you want to keep.

## Ask permission

Add a **Consent** question when you want to use answers for something else, such as a newsletter. Write in plain words what you
will do and link to your privacy policy with **Privacy policy URL**. A submission keeps the exact text the visitor agreed to.

Ask only what you need. A short form gets more answers, too.

## Spam

These work from the start, and visitors don't notice them. They are under **Settings → Spam protection**:

- **Hidden honeypot field**: a field only bots fill in.
- **Minimum seconds to answer**: nobody finishes a form in under two seconds.
- **Submissions per visitor IP per window**: a limit on how often one visitor can send the form.

What the first two catch goes to the **Spam** tab, without emails. Have a look there now and then. If a real one is among them, tick it and
click **Not spam**.

Still getting spam? Switch on **Cloudflare Turnstile**. It checks that the visitor is a person, usually without a puzzle. Your
developer or administrator first enters the keys under **Settings → ChatFlow** in the sidebar.
