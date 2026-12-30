# Your first chat form

A chat form asks its questions one at a time, like a conversation. This page takes you from nothing to a working form in about
ten minutes: a visitor leaves a name, an email address and a question, and you get an email.

You find everything under **ChatFlow** in the sidebar: **Chat forms** to make them, **Chat submissions** to read the answers.

## 1. Create the form

Open **Chat forms** and click **New form**. You can:

- **Start blank**: a welcome message and an ending, ready for your questions. Choose this one now.
- **Use template**: a finished example, such as a contact request or an appointment, to change as you like.
- **Choose a file**: a form that someone exported from ChatFlow.

The builder opens. Under **Form name**, call it `Contact`.

## 2. Add the questions

![The builder: the questions on the left, the settings of the selected question on the right](../images/builder-en.webp)

On the left are the questions in order, on the right the settings of the one you selected.

1. Click **Add field** and choose **Short text**. Under **Bot message** write `Hi! What is your name?` and switch on **Required**.
2. Click **Add field** again and choose **Email**. Write `Nice to meet you, {{name}}. What is your email address?` and
   switch on **Required**.
3. Add a **Long text** with `How can we help?`

`{{name}}` repeats an earlier answer. The word between the braces is that question's **Field key**, under **Advanced**: select the
first question and change its key to `name`.

New questions go below the one you selected. Drag the handle next to a question to move it. There is no save button: the top of
the page says **Saved** when your changes are stored.

## 3. Write the ending

Open **Endings** and write what visitors read when they are done, for example `Thank you! We reply within one working day.`

## 4. Get an email

Open **Emails**. Under **Admin notifications** click **Add admin email** and fill in **To** with your address. The
subject and message are ready to use: the message lists all the answers.

## 5. Try it

Open **Preview** and walk through the chat as a visitor. Nothing you answer there is sent or saved.

## 6. Publish

Click **Publish**. First you see what might not work, such as an email without an address. Then confirm. The badge at the top now
says **Live · v1**.

Visitors only ever see what you published. When you change something later, the badge says **Unpublished changes** until
you publish again. Someone in the middle of a chat finishes the version they started.

## 7. Share it

Open **Share**. **Form link** is the form on a page of its own: send it, or print the QR code. To show the chat on
your website, see [The chat on your website](06-website.md).

Fill in your form once through the link. The answers are in **Chat submissions**, and in your mail.

## Working on a form later

- **Undo** and **Redo** at the top take back changes.
- In the list of forms, the menu at the end of a row can **Duplicate** a form, **Export JSON** to use it on another site, or
  **Move to trash**.
- In the trash, a form is offline at once and its submissions are kept. **Restore** brings it back, live again if it was live.
- While a colleague has the form open, you can look but not change anything. It opens up again by itself a few minutes after they
  close it.

Next: [Questions](02-questions.md), all the kinds and when to use them.
