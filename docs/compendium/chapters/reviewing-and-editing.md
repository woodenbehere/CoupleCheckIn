---
title: Reviewing and editing a past day
summary: Tap a day to read what you both wrote; tap Edit this day to change it, with the same form and the same saving.
---
## Reading a day

Tapping a past day in the grid selects it: it gets a dark ring, and the card under the calendar fills with that day's answers ([[renderReview]]), then scrolls into view.

!shot 390-light-4-day-review | A made-up day, as the review shows it

The review follows the worksheet's order: the date with **✓ Finished** or *(started)*; appreciation; both ratings for each of you on one line ("Day 7/10 · Connected 8/10"); high; low; one small need; clear the air; the bigger issue and the plans if there were any; looking forward to. A missing answer is a grey dash. A day with nothing saved says so, and the button reads **Fill in this day** instead.

Everything typed is passed through [[esc]] before it's put in the page, so whatever was written shows as written:

```try
id: escape
title: Showing typed text safely
kind: rules
show: esc
ideas: Remove `'<': '&lt;',` and `<` from the pattern, and see why the angle bracket matters | Add your own row with an ampersand and quotes: `Tom & Jerry's "show"`
---
const answers = [
  'Fed the goats in the rain.',
  'Dinner <b>was</b> great',
  'Fish & chips, then "the usual"',
  '<img src=x onerror=alert(1)>',
];
table(answers.map(a => [a, esc(a)]), ['What was typed', 'What goes into the page']);
print('The browser shows the right-hand text exactly as it was typed; none of it becomes bold, a picture or code.');
```

## Editing a day

**Edit this day** sets the form's day, `current`, to the selected day, fills the form with it ([[loadForm]]), and switches to the Check-In tab. The date bar shows that day's weekday and date. From there it's the ordinary worksheet: every change saves itself into that day, exactly as on today ([[saving-as-you-type|Saving as you type]]).

!shot 390-light-5-editing-past-day | Editing that day: an apology added under Clear the air

A few details:

- A flag, `editingFromCalendar`, stops the tab handler from snapping back to today on the same tap. Tapping the **Check-In** tab later does return to today.
- Ticking **We finished** on a past day makes it finished, and the streaks are worked out again next time the calendar opens. The message that pops up speaks of the current streak, not of that day ([[streakMessage]]).
- Clearing every answer on a past day deletes it, and it goes back to white.
- The **‹ / ›** arrows also reach past days, one at a time, without the calendar.

When you go back to the Calendar tab it's redrawn, so the edit shows straight away. The day you edited is no longer selected.
