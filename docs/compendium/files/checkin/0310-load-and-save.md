---
title: Filling the form and saving as you type
summary: loadForm puts a saved day into the boxes; every change is saved a moment later without a Save button.
shots: 390-light-5-editing-past-day
---
The heart of the worksheet. The chapter [[saving-as-you-type|Saving as you type]] follows one keystroke from the box to the phone's storage.

@@ ^
**`fields`**: every box and checkbox in the Check-In tab that has a `data-field` path, found once at start-up. The rating buttons aren't among them; they have their own handling in [[checkin/0300-form-state-and-ratings.js]].

@@ loadForm
**`loadForm()`** shows the day in `current`:

- Each box gets its saved answer, or is emptied; each checkbox is ticked or not. Emptying matters: moving from a filled day to an empty one must not leave the old words showing.
- The rating rows are lit with [[paintRatings]].
- The date bar says **Today**, **Yesterday**, or the weekday, with the full date under it in small print.
- The **›** arrow is greyed out on today: there's no filling in tomorrow.
- The finished card turns green or not ([[paintDone]]).
- Under the last card: "Saved Dec 24, 8:41 PM" for a day saved before, or "Answers save automatically" for a fresh one.

It runs at start-up, on the day arrows, on the Check-In tab, after **Edit this day**, after a restore, and at midnight.

@@ paintDone
**`paintDone()`** gives step 8's card its green border and background (`complete`) when "We finished today's check-in" is ticked.

@@ commit
**`commit()`**: save now. If the open day has something in it, it gets a fresh `updated` time stamp; if everything in it has been cleared, the day is **deleted** rather than saved empty, so the calendar shows it as "No entry" again. Then [[saveAll]] writes it all, and the note under the form says **Saved**.

@@ typingTimer
**`typingTimer`**: the pending save while someone is typing.

@@ "fields.forEach(el => {"
**Each box saves itself.** On every change the new value goes straight into `data[current]` with [[set]], so the app's copy is always current. Writing to the phone's storage is what waits:

- **Text boxes** save 350 milliseconds after the last keystroke. Each new keystroke restarts the wait, so typing a sentence saves once at the end, not once per letter.
- **Checkboxes** save at once, and repaint the finished card. Ticking **We finished** shows the streak message from [[streakMessage]].

@@ "window.addEventListener('pagehide', () => {"
**Leaving the app.** If the app is closed or the phone switches away within those 350 milliseconds, the pending save would be lost; so on `pagehide` (the page is going away) and when the page is hidden (switching apps), any pending save is done straight away.

These save the app's own copy over what's in storage. That's right with one copy of the app open, but see the [review list](#/issues) about two tabs.
