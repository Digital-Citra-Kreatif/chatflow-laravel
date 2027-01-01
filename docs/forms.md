# How a form is stored

The builder writes this for you. Read on when you make forms in code or through an [AI agent](ai-agents.md), or want to
know what a rule does exactly. The complete definition is in two JSON schemas in the package, `resources/schema/form.schema.json`
(the conversation) and `resources/schema/settings.schema.json` (everything around it); both are checked on every save.

A form has a **draft**, which the builder edits, and numbered **published versions**, which never change. Visitors get the
newest version. Submissions remember which version they answered.

## Opening a different form

An optional `settings.purpose` turns a form into a menu in the built-in chat. For example, with two published forms on this installation, use

```json
{
  "purpose": {
    "question": "How can we help?",
    "choices": [
      { "label": "Request a quote", "formId": 12 },
      { "label": "Get support", "formId": 18 }
    ]
  }
}
```

Publishing requires 2–10 distinct labels and distinct published destinations without opening questions.
The public envelope exposes the question and labels. The chat resolves a zero-based choice against the current
published version with `GET forms/{id}/purpose/{choice}?version={version}`. A stale menu or unavailable destination
returns 404. Refresh the page after republishing a menu. A destination uses its own sessions, validation, tracking,
spam checks and completion actions. The menu receives a view but no answers or submission. The built-in chat
handles routing even when a custom frontend is registered. Form file imports require choosing local destinations again.

## In code

```php
use ChatFlow\Laravel\Forms\FormRepository;
use ChatFlow\Laravel\Support\Error;

$forms = new FormRepository();
$form  = $forms->create('Newsletter', [
    'schemaVersion' => 1,
    'bot'           => ['name' => 'Rina'],
    'steps'         => [
        [
            'id' => 'step_email', 'key' => 'email', 'type' => 'email', 'required' => true,
            'label' => 'Email', 'messages' => ['Where can we send the newsletter?'],
        ],
    ],
    'endings'       => [
        ['id' => 'end_thanks', 'type' => 'message', 'messages' => ['Thank you!']],
    ],
]);

if ($form instanceof Error) {
    report($form->message()); // $form->data()['errors'] says what is wrong, and where
    return;
}

$forms->publish($form->id(), $form->draftRevision());
```

Every change names the `draftRevision` it is based on and is refused with `cff_revision_conflict` when the draft has moved on.

An `id` never changes and is never used again for something else, so old submissions keep their meaning. A `key` is the
name of an answer in conditions, merge tags and exports.

## Conditions

A condition is one comparison, or a group with `all` or `any`:

```json
{"all": [
  {"field": "topic", "op": "eq", "value": "sales"},
  {"field": "employees", "op": "gte", "value": 50}
]}
```

| `op` | True when the answer |
| --- | --- |
| `eq`, `neq` | is, or is not, the value |
| `contains`, `not_contains` | contains the text, or for a question with several answers has that choice |
| `starts_with`, `matches` | starts with the text, or matches a simple pattern |
| `in`, `not_in` | is, or is not, in the list of values |
| `gt`, `gte`, `lt`, `lte`, `between` | is a number that is more, at least, less, at most, or between two values |
| `date_before`, `date_after` | is a date (`YYYY-MM-DD`) before or after the value |
| `age_gte` | is a birth date at least this many years ago |
| `is_empty`, `is_not_empty` | is missing, or given |

Text comparisons mind upper and lower case. Compare choices with the option's stored `value`, not its label, and yes/no
questions with `true` or `false`. `field` names an answer; with `"source": "variable"`, `"hidden"` or `"url"` it names a
variable, a hidden question or a parameter in the page's address.

Conditions decide three things:

- **`showIf`** on a question: ask it only when the condition is met as the visitor gets there. If an edited answer changes
  that later, the question's own answer is dropped.
- **`logic`** on a question or an option: after the answer, `{"if": …, "then": …}`: show, hide or jump to a question, make one
  required or optional, set a variable, or go to an ending.
- **`outcomes`** on the form: which ending the visitor gets. The first that matches wins, else
  `settings.completion.defaultEndingId`. An email's `conditions` decide in the same way whether it is sent.

The browser and the server work through the same rules, and the server has the last word. `hiddenByDefault`, `showIf`
and `show`/`hide` rules add up: a question is asked only when all of them allow it.

## Endings that go somewhere

A `redirect` ending, or a link button in an ending, opens any `https://` address typed in the form, or a path on your own site.
Answers can fill in what comes after the website's name, never the website itself:

```text
https://shop.example.org/thanks?name={{name}}
```

When an answer or a [`redirect_url` filter](customizing.md#filters) does decide the website, it must be your own site,
WhatsApp (`wa.me`, `api.whatsapp.com`) or a host in the form's `completion.allowedRedirectHosts`.

An address that isn't allowed never costs you the submission: it is saved, the visitor reads the ending's message, and the
log gets a warning. The panel also points it out before publishing.
