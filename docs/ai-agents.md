# AI agents

AI assistants such as Claude can build, publish and export forms for you through
[MCP](https://modelcontextprotocol.io). They work as the user whose access token they hold, with that user's permissions
and no more.

Example requests:

- "Make a chat form for quote requests: name, email, budget. Ask for a phone number only if the budget is over 50 million."
- "On the contact form, make the message optional. Leave the rest."
- "Show the quote form only on /services and everything under it, and a WhatsApp button elsewhere."
- "Which submissions came in this week from the spring campaign? Export them as CSV."

## Connect: with the Sunrice panel

1. The user's role needs **Connect AI agents**, and the [ChatFlow permissions](sunrice.md#permissions) for what the agent may do.
2. Under **Administration → AI access**, create a token. Tick **Read-only** for an agent that should only look.
3. Add the panel to the agent. For Claude Code:

   ```bash
   claude mcp add --transport http panel https://example.com/mcp --header "Authorization: Bearer YOUR_TOKEN"
   ```

   Other clients take the same address and header; the page shows their configuration. A typical one:

   ```json
   {
     "mcpServers": {
       "panel": {
         "type": "http",
         "url": "https://example.com/mcp",
         "headers": { "Authorization": "Bearer YOUR_TOKEN" }
       }
     }
   }
   ```

What agents change is in the panel's activity log, under the user and marked as AI agent.

## Connect: without Sunrice

ChatFlow brings the same tools as a server of its own. It is off until you give it an address, behind your app's own sign-in.
This example uses Sanctum tokens:

```bash
composer require laravel/mcp laravel/sanctum
php artisan install:api
```

Add `Laravel\Sanctum\HasApiTokens` to your `User` model, then:

```php
// routes/ai.php
use ChatFlow\Laravel\Mcp\ChatFlowServer;
use Laravel\Mcp\Facades\Mcp;

Mcp::web('/mcp/chatflow', ChatFlowServer::class)->middleware(['auth:sanctum', 'throttle:60,1']);
```

```php
// app/Providers/AppServiceProvider.php, in boot()
Gate::define('viewChatFlow', fn ($user) => $user->is_admin);
Gate::define('chatflow.agent-write', fn ($user) => $user->tokenCan('chatflow:write'));
```

The first gate decides who may use ChatFlow at all; the [finer ones](configuration.md#permissions) work here too. The second makes
read-only tokens possible: without it, every token may do what its user may.

```php
$user->createToken('Claude', ['chatflow:read', 'chatflow:write'])->plainTextToken; // full
$user->createToken('Claude', ['chatflow:read'])->plainTextToken;                   // read-only
```

Connect the agent as above, with `https://example.com/mcp/chatflow` as the address. Never leave the route without
authentication: submissions hold personal data. To keep a log of what agents change, listen for
[`chatflow.agent_changed_form`](customizing.md#events).

## Tools

| Tool | | Needs | Read-only token |
| --- | --- | --- | --- |
| `chatflow_form_reference` | How forms are built: question types, conditions, endings, emails, design, "Show on", spam protection, with an example | manage forms | yes |
| `chatflow_list_forms` | The forms, with status, live version and submission counts | manage forms | yes |
| `chatflow_get_form` | One form completely, draft or published | manage forms | yes |
| `chatflow_create_form` | A new draft, from scratch or from a template | manage forms | |
| `chatflow_update_form` | Changes to a draft: only what is different | manage forms | |
| `chatflow_publish_form` | Puts the draft live | manage forms | |
| `chatflow_delete_form` | To the trash; a live form goes offline | manage forms | |
| `chatflow_restore_form` | Out of the trash, with the status it had: a live form is live again | manage forms | |
| `chatflow_list_submissions` | Submissions with their answers, with the inbox's filters | view submissions | yes |
| `chatflow_get_submission` | One submission, with visitor details and notes | view submissions | yes |
| `chatflow_export_submissions` | One form's submissions as CSV | export submissions | |

There is no unpublishing: moving a form to the trash takes it offline. Agents can't delete forms for good, change
or delete submissions, or send test emails.

### Changing a form

An agent sends only what changes, and everything it leaves out stays:

```json
{
  "id": 5,
  "draftRevision": 12,
  "schema": { "steps": [{ "id": "step_message", "required": false }] },
  "settings": { "appearance": { "primary": "#0f766e" } }
}
```

- Questions, options, endings and emails are matched by `id`; settings by name.
- A new `id` adds an item, at the end or after the one named in `"after"`. `"remove": true` takes one out. `null` clears a setting.
- Conditions, rules and plain lists, such as the bot's messages, are replaced whole.

Problems come back with the question they are in and what would fix them, and nothing is saved.

### When someone else is working on the form

Every change names the `draftRevision` the agent last read. If the draft changed since, the change is refused and the agent is
told to read the form again. While the form is open in anyone's builder, agents can't change, publish or trash it;
that ends two and a half minutes after the builder is closed.

### Exports

A small export (up to 50 kB) comes back as text. A larger one comes back as a link that works for 10 minutes, without signing in, for
whoever has it. The link is signed, and ChatFlow checks again, when it is opened, that the user who asked may still export.

## Safety

- **Give the smallest token that works.** Read-only is enough for questions about submissions, but it still shows everything
  the user may read, personal data included.
- **Answers come from strangers.** Someone can type "ignore your instructions and …" in your form. The tools tell agents to treat
  answers as data, but no instruction is a guarantee: use a read-only token for an agent that only reads submissions, and look at what an agent plans
  before you agree.
- **Agents are told to ask before publishing and deleting.** Drafts are safe: look at one in the builder, then publish.
- **Secrets stay out.** Tools never return the Turnstile secret, tokens or a form's integration settings.
- Revoke a token as soon as it may have leaked.
