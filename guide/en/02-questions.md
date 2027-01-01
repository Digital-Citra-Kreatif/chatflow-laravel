# Questions

Select a question under **Questions**. On a phone, the editor scrolls into view. Use **Back to questions** to return to the list.
The first card holds the bot’s message. Expand **Validation**
(which answers are accepted), **Rules** ([when it is asked, and what follows](03-rules.md)) and **Advanced**.

## Let visitors choose a form

When routing is on, use **Edit opening question** on the Questions tab. Each arrow connects the answer visitors see to the form it opens.
Expand **Regular questions** to edit the questions visitors skip. Switching off the opening question makes them available again.

Publish the destination forms first. For example, create one for quotes and one for support.
Open the form you want to put on your site. Under **Settings → Opening question**, turn on **Let visitors choose a form**.
Write the question. For each choice, enter a **Visitor answer** and select a different published form under **Opens form**. You can add up to ten choices.
Forms with an opening question cannot be destinations.

Publish and share the opening form. Visitors skip its regular questions. They can select **Edit** on their choice
to change it before submitting. Each form keeps its own saved progress and receives its own submissions.
If you remove a destination, replace it in the opening question and publish again.

## Which kind to use

| Basic | Use it for |
| --- | --- |
| **Statement** | Something the bot says without asking, such as a welcome or a short explanation. |
| **Short text** | One line: a name, a company, an order number. |
| **Long text** | A story: a question, a complaint, a wish. |
| **Email** | An email address. Needed to email the visitor. |
| **Phone** | A phone number, checked and stored with its country code (`+62…`). |
| **Number (amount)** | An amount or a count. **Unit suffix** shows `kg` or `people` after it. |
| **Date** | A day, from a calendar. |

| Choices | Use it for |
| --- | --- |
| **Single choice** | One answer from a list. |
| **Multiple choice** | Several answers from a list. |
| **Yes / No** | A simple question. The easiest one to build [rules](03-rules.md) on. |
| **Consent** | Permission, for example for your privacy policy. It must be given to continue, and the exact text is kept with the submission. |

| Ratings | Use it for |
| --- | --- |
| **Rating (1–5)** | How satisfied someone is. |
| **Scale (1–10)** | A finer score. |
| **NPS (0–10)** | "How likely are you to recommend us?" |
| **Slider** | A rough number, such as a budget. Set **Minimum**, **Maximum** and **Increment**. |

| Advanced | Use it for |
| --- | --- |
| **Address** | Street, city, postcode and country in one question. Choose which under **Address parts**. |
| **Media** | An image, a video or a GIF in the chat, by its `https://` address. Write an **Alternative text** for people who can't see it. |
| **Calculated number** | A number the form works out, such as a price. [How it works](03-rules.md). |
| **Hidden field** | A value visitors don't see, such as the campaign in the page's address. |
| **Summary** | All answers so far, to check before going on. |

When your site enables **File upload**, you can add up to six file questions per form.
Visitors can attach one PNG, JPEG or PDF up to 5 MiB per question.
Your server may set a lower limit. Leave **Required** off to let visitors skip the question.
They can edit the answer to replace or remove the file. Open a completed submission and choose
**Download attached file**. Files stay out of emails and exports.

## What the bot says

**Bot message** is the question itself. **Add message** gives you up to twenty bubbles in a row; two or three short ones
read better than a long one. In a message you can use:

| You write | Visitors see |
| --- | --- |
| `{{name}}` | their answer to the question with the field key `name` |
| `{{name\|there}}` | the same, or "there" if they skipped it |
| `**important**` | **important** |
| `*really*` | *really* |
| `[our prices](https://example.com/prices)` | a link |

**Help text** is a small line of explanation, **Placeholder** a grey example in the empty field.

## Choices

Type the choices one by one, or use **Add several (one per line)**. **Choice layout** shows them as **Chips** (short answers), **Cards**
(longer ones) or a **Dropdown** (a long list).

**More** on a choice has:

- **Emoji** in front of it.
- **Reaction text**: what the bot answers to this choice, such as `Great, that is our specialty!`
- **Stored value**: what exports and rules use. Leave it alone unless you need a certain code.
- **Exclusive (none of the above)**, for a multiple choice: choosing it clears the others.
- **When chosen, continue to**: jump to another question.

With **"Other": lets the visitor type an answer** on a single choice, visitors can type an answer that isn't in your list.

## Which answers are accepted

Switch on **Required** if visitors can't go on without answering. Use it sparingly: every required question costs you a few visitors.
Email addresses, phone numbers, dates and numbers are always checked. Under **Validation** you can add:

- **Minimum length** and **Maximum length** for text.
- **Minimum** and **Maximum** for numbers, **Minimum selections** and **Maximum selections** for a multiple choice.
- **Earliest date** and **Latest date**, and **Minimum age (years)** for a date of birth.
- **Format**: text that must be a web address or an email address.
- **Custom pattern (regular expression)** for a code with a fixed form, for example `^[A-Z]{2}[0-9]{4}$` for `AB1234`.

Someone whose answer doesn't fit is told so and can try again.

## Advanced

- **Label**: the question's name in the inbox, exports and emails. It follows the first message until you change it.
- **Field key**: its short name for `{{…}}`, rules and formulas. When you change it, they change along.
- **Hidden until a rule shows it**: the question is skipped unless a [rule](03-rules.md) shows it.
- **Autocomplete** and **Keyboard hint** help phones fill in the answer or show the right keyboard.

## Hidden fields

A hidden field takes its value from the page. Choose under **Where the value comes from**:

- **URL parameter**: with the name `promo`, the address `yoursite.com/?promo=JUNE` stores `JUNE`.
- **Default value**: always the same text, for example to tell two copies of a form apart.
- **Cookie**, **Page metadata** and **Merge tag** are for special cases.

You don't need one to see where visitors came from: [that is stored already](08-privacy-spam.md).
