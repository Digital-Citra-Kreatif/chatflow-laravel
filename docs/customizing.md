# Events, filters and your own frontend

## Events

Laravel events with positional arguments. Listen in a service provider's `boot()`:

```php
use Illuminate\Support\Facades\Event;

Event::listen('chatflow.submission_completed_async', function ($submission, $form) {
    Http::post('https://crm.example.com/leads', [
        'id'    => $submission->uuid(),
        'form'  => $form->title(),
        'email' => $submission->answers()['email'] ?? null,
    ])->throw();
});
```

| Event | Arguments | |
| --- | --- | --- |
| `chatflow.session_started` | `array $session` | `sessionId`, `formId`, `version`, `startedAt` |
| `chatflow.submission_partial_saved` | `$submission, $form` | After each answer, when the form saves unfinished chats |
| `chatflow.submission_completed` | `$submission, $form` | During the visitor's request: keep it quick |
| `chatflow.submission_completed_async` | `$submission, $form` | From the queue, after the visitor's request |
| `chatflow.submission_abandoned` | `$submission, $form` | |
| `chatflow.submission_deleted` | `$submission, $form` | Deleted for good, by a person or by retention |
| `chatflow.form_published` | `$form` | For [page caches](embedding.md#page-caching) |
| `chatflow.agent_changed_form` | `string $action, $form, array $details` | An [AI agent](ai-agents.md) created, updated, published, trashed or restored a form, or exported its submissions |

A listener that throws is reported and never breaks the visitor's chat. For `submission_completed_async` it also means "try
again": the event is fired again for all its listeners, on the same schedule as a failed email. Make them safe to
run twice; the submission's `uuid()` identifies it.

`$submission` is a `ChatFlow\Laravel\Submissions\Submission` (`id()`, `uuid()`, `status()`, `answers()`, `meta()`,
`createdAt()`), `$form` a `ChatFlow\Laravel\Forms\Form` (`id()`, `title()`, `slug()`, `version()`, `schema()`, `settings()`).

## Filters

A filter gets a value and returns it, changed or not:

```php
use ChatFlow\Laravel\ChatFlow;

ChatFlow::filter('email_args', function (array $args, $submission, $form) {
    $args['headers'][] = 'X-Priority: 1';

    return $args;
});
```

| Filter | Value | Also gets |
| --- | --- | --- |
| `email_args`, `autoresponder_args` | `to`, `subject`, `message`, `headers`, `attachments` of an email to the team, or to the visitor. Attachments are paths inside `storage/app`. | `$submission, $form` |
| `validate_answer` | A list of problems with an answer, empty at first | `$step, $answer, $form` |
| `submission_meta` | The [visitor details](privacy.md) about to be stored | `$form` |
| `submission_payload` | The answers and details emails are made from | `$submission, $form` |
| `redirect_url` | Where a redirect ending goes; [the rules](forms.md#endings-that-go-somewhere) still apply | `$submission, $form` |
| `public_schema` | The form as visitors' browsers get it | `$form` |
| `field_types` | The question types, a list of `ChatFlow\Laravel\Fields\FieldType` | |

Refusing an answer:

```php
ChatFlow::filter('validate_answer', function (array $problems, array $step, $answer, $form) {
    if ($step['key'] === 'email' && str_ends_with((string) $answer, '@example.com')) {
        $problems[] = [
            'path' => '/answers/email', 'code' => 'work_email', 'fieldKey' => 'email',
            'message' => 'Please use your work address.',
        ];
    }

    return $problems;
});
```

The server refuses the answer; the chat marks it as not accepted in its own words, not with your message.

With `field_types` you can replace a built-in type's checks with your own class, or leave types out; to only leave types
out, the [`field_types` setting](configuration.md) is simpler. A form can't use a type of its own making: the schema
only knows the built-in ones.

## The chat's words and languages

The chat speaks English and Indonesian: the form's language (Settings → Where it shows), or the app's current locale when the form follows
the site. Change words for one form under Settings → Chat texts, or for the whole site in language files:

```bash
php artisan vendor:publish --tag=chatflow-lang
```

Edit `lang/vendor/chatflow/{locale}/runtime.php`. Words set on a form win.

To add a language, copy the English file and translate it. Missing phrases show in English:

```bash
mkdir -p lang/vendor/chatflow/zh
cp vendor/littleboy130491/chatflow-laravel/lang/en/runtime.php lang/vendor/chatflow/zh/runtime.php
```

The builder then offers it, and forms that follow the site use it whenever the app's locale is `zh`.

## Your own frontend

The chat's look has a form's Design tab, and **Custom CSS** for the rest. To replace the chat altogether, register a frontend:
you draw, ChatFlow keeps the sessions, validation, rules, spam checks and saving.

Mark the form with `data-frontend="theme"` and register your function when the chat's script is there:

```blade
{!! str_replace('<cff-chat ', '<cff-chat data-frontend="theme" ', chatflow(5, ['mode' => 'inline'])) !!}

<script type="module">
const frontend = ({ api, root }) => {
    const draw = () => {
        const { phase, activeStep, completion, fieldError } = api.getState();
        root.replaceChildren();
        const text = phase === 'done' ? completion.messages : activeStep?.messages ?? [];
        for (const message of text) {
            const line = document.createElement('p');
            line.innerHTML = api.html(phase === 'done' ? message : api.markdown(message)); // safe: escaped by ChatFlow
            root.append(line);
        }
        if (phase !== 'ready') return;
        const form = document.createElement('form');
        form.innerHTML = activeStep ? '<input name="answer"><button>Send</button>' : '<button>Submit</button>';
        form.onsubmit = (event) => {
            event.preventDefault();
            activeStep ? api.answer(form.answer.value) : api.submit();
        };
        if (fieldError) form.append(api.phrase(fieldError));
        root.append(form);
    };
    draw();

    return api.subscribe(draw); // runs when the chat is removed
};

const wait = setInterval(() => {
    if (!window.ChatFlow?.registerFrontend) return;
    clearInterval(wait);
    window.ChatFlow.registerFrontend(frontend);
}, 50);
</script>
```

This example treats every question as text; yours should look at `activeStep.type`. Without an `activeStep` all questions are
answered and the form waits to be sent. Register within four seconds, or the
built-in chat takes over; it also does when your function throws. The types in
[`frontend.ts`](../resources/js/runtime/frontend.ts) (`FrontendApi`, `FrontendState`) list everything the API has.
