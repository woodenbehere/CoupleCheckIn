---
title: The check-in form
summary: Which day is open, the 1–10 buttons, filling the form and saving as you type, and the day arrows.
---
The Check-In tab. The worksheet's words and boxes are in the page itself ([[src/index.template.html]]); these files bring them to life. See [[the-worksheet|The worksheet]] and [[saving-as-you-type|Saving as you type]].

| File | What it does |
|---|---|
| [[checkin/0300-form-state-and-ratings.js]] | `current` (the open day) and the four rows of rating buttons |
| [[checkin/0310-load-and-save.js]] | [[loadForm]], [[commit]], and saving a moment after typing |
| [[checkin/0320-day-arrows.js]] | ‹ and › beside the date |
