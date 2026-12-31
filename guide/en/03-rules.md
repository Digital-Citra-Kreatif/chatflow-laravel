# Rules: a different chat for each answer

Without rules everyone gets the same questions in the same order. With rules, a chat only asks what matters. Rules are on the
**Rules** tab of a question. **Logic** shows all of them together in plain words, and warns about problems.

## Ask a question only when it matters

*Ask for a company name only if the visitor is a business.*

1. Add a **Yes / No** question: `Is this for a company?`
2. Below it, add a **Short text**: `What is the company called?`
3. Select the second question, open **Rules** and switch on **Show this question only if…**
4. Choose the question `Is this for a company?`, then **is**, then **Yes**.

![A question that is asked only after a certain answer](../images/rules-en.webp)

Everyone else goes straight to the next question. You can only choose questions that come earlier: the chat can't look ahead.

This one setting covers most forms. If a visitor goes back and changes the answer to No, the company name is dropped as well.

## More than one condition

*Offer a visit only to companies with at least 50 people.*

Click **Condition** to add a second line, and choose what counts:

- **All of these are true**: company **is** Yes, *and* number of people **is at least** 50.
- **Any of these is true**: one of them is enough.

**Group** puts conditions between brackets, for "A, and either B or C".

Good to know:

- For a multiple choice use **contains**, not **is**: "interests contains Garden".
- For text, capitals count: `Jakarta` isn't `jakarta`. If you can, make it a choice instead.
- **is empty** and **is answered** tell whether a question was skipped.
- **is at least (years old)** works on a date of birth.

## Do something after an answer

**After the answer** runs when a question has been answered. Click **Add rule**: **If** something is true, **Then** do this:

| Action | |
| --- | --- |
| **Go to** | Jump ahead to a question, and skip what is between. |
| **End with** | Finish now, with the ending you choose. |
| **Show**, **Hide** | Show or hide a question further on. |
| **Make required**, **Make optional** | Change whether a question must be answered. |
| **Set variable** | Remember something, see below. |

*Stop politely when you can't help.*

1. Ask `Which city are you in?` as a **Single choice**, with the choice `Somewhere else`.
2. Under **Endings**, add an ending: `Sorry, we don't work there yet.`
3. On the question, open **Rules** and click **Add rule**: if the answer **is** `Somewhere else`, then **End with** that ending.

For a jump that depends on one choice there is a shortcut: **More** on the choice, then **When chosen, continue to**.

## Keep a score

*Advise a package based on several answers.*

1. Under **Logic**, click **Add variable**: key `score`, type **Number (amount)**, starting value `0`.
2. On each question, add rules such as: if the answer **is** `Every day`, then **Set variable** `score` **plus** `3`.
3. Make an ending for each advice.
4. Under **Logic → Outcomes**, click **Add outcome**: **End with** "Premium" when the variable `score` **is at least** 6.

Outcomes are checked from top to bottom and the first match wins. If none matches, visitors get the default ending.

## Calculate a price

A **Calculated number** works out a formula from earlier answers:

```text
answer.people * 150000 + variable.extra
```

`answer.people` is the answer to the question with the field key `people`, `variable.extra` a variable. You can use `+ - * /` and
brackets. The result can be shown in later messages with its own key, such as `{{total}}`, and is saved with the submission.

## When it doesn't do what you expect

- Look at **Logic**: it lists questions nobody can get, and conditions without a value.
- Walk through every route in **Preview**. **Start over** begins again.
- Two things can hide a question: **Show this question only if…** and **Hidden until a rule shows it**. It is asked only if both allow it.
