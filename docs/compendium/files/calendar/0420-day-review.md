---
title: Reviewing a day, and opening it to edit
summary: The card under the calendar with a day's answers, Edit this day, and moving between months.
shots: 390-light-4-day-review
---
The chapter [[reviewing-and-editing|Reviewing and editing a past day]] walks through it from the tap to the saved change.

@@ ^
**`esc(s)`** makes typed text safe to put into the page's HTML. `<`, `>`, `&` and quotes become `&lt;`, `&gt;`, `&amp;`, `&quot;` and `&#39;`. Without it, an answer containing `<b>` would turn bold, and one containing a `<img onerror=…>` could run code. Every answer shown in the review goes through it.

@@ renderReview
**`renderReview()`** fills the review card for `selected`, or hides it if no day is selected.

Two small helpers write the lines: **`ans(who, v)`** gives "**Him:** the answer", or a grey dash when there's no answer (a `0` would still show, though ratings start at 1); **`pair(title, path)`** gives a heading with both answers under it.

A day with nothing saved says **No check-in saved for this day**, and the button becomes **Fill in this day**.

@@ renderReview / const rate = who => {
**What it shows**, in the order of the worksheet: the full date with **✓ Finished** or *(started)*; appreciation; the two ratings for each of you on one line ("Day 7/10 · Connected 8/10", with "–" for a missing number); high; low; one small need; clear the air; the bigger issue and the plans only if they were filled in (they're shared, not one each); and looking forward to.

Step 1 (settle in) isn't shown: it's a tick, not an answer.

@@ "document.getElementById('editDayBtn').addEventListener('clic"
**Edit this day** sets `current` to the selected day, sets `editingFromCalendar` (so the tab handler in [[ui/0200-view-switching.js]] doesn't return to today), fills the form with [[loadForm]], and switches to the Check-In tab. From there it's the ordinary form: every change saves itself into that day.

@@ "document.getElementById('prevMonth').addEventListener('click"
**‹ and › above the grid** move a month back or forward, wrapping December to January and changing the year. Changing month clears the selection, since the selected day is no longer on screen.
