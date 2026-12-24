---
title: The open day and the 1–10 buttons
summary: Which day the form is showing, and the four rows of rating buttons in step 3.
shots: 390-light-2-today-filled
---
@@ ^
**`current`** is the day key of the day the form is showing: today when the app opens, another day after the arrows ([[checkin/0320-day-arrows.js]]) or **Edit this day** in the calendar. Every save goes to `data[current]`.

@@ editingFromCalendar
**`editingFromCalendar`** is set while a past day was opened from the calendar, so the tab handler in [[ui/0200-view-switching.js]] doesn't jump back to today.

@@ ratingDefs
**`ratingDefs`**: the four rows of step 3, **Temperature**. Each is a path to save into and the label above the row. Two rows each: *my day* and *how connected I feel*, for him and for her. Adding a row here adds it to the form; [[renderReview]] shows only `day` and `connected`, so a new one would need adding there too.

@@ ratingsEl
**`ratingsEl`** is the empty `#ratings` box in step 3 that the rows are built into.

@@ "ratingDefs.forEach(([field, label]) => {"
**Building the rows** once, when the app starts. Each row is a label and a `.pills` grid holding ten buttons, `1` to `10`; the grid's `data-rating` attribute remembers which path the row saves to.

Tapping a number saves it at once with [[commit]], with no wait. **Tapping the lit number again clears it** (saves `null`), so a rating tapped by mistake can be taken back. `data[current] ??= {}` creates the day the first time anything is entered.

The chapter [[the-worksheet|The worksheet]] has a live example that draws these rows.

@@ paintRatings
**`paintRatings()`** lights the chosen button in every row (the `on` class, plum in [[src/css/0040-check-in-steps.css]]). It runs after each tap and whenever [[loadForm]] fills the form for another day. Saved values are numbers and the button's `data-val` is text, hence `Number(...)` before comparing.
