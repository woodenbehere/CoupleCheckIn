---
title: Drawing the month
summary: The Calendar tab's stats and month grid, with one button per day coloured by its status.
shots: 390-light-3-calendar
---
The chapter [[the-calendar|The calendar of past days]] explains the grid, with a live example that draws any month.

@@ ^
**`calY`** and **`calM`**: the year and month shown, starting at this month. `calM` counts from 0 (January is 0), as JavaScript's dates do.

@@ selected
**`selected`**: the day key tapped in the grid, whose answers show underneath; `null` when none is.

@@ renderCalendar
**`renderCalendar()`** redraws the whole tab:

1. **The three tiles** from [[streaks]].
2. **The month's name**, from [[MONTHS]], and the **›** button greyed out on the current month, since every later day is in the future.
3. **The weekday row** from [[DOW]], then one blank cell for each weekday before the 1st: `new Date(calY, calM, 1).getDay()` is the 1st's weekday, 0 for Sunday.
4. **One button per day.** The number of days is found with a JavaScript trick: day 0 of next month is the last day of this one, so `new Date(calY, calM + 1, 0).getDate()` is 28, 29, 30 or 31, leap years included.

@@ renderCalendar / for (let d = 1; d <= days; d++) {
Each day's button gets classes that [[src/css/0050-calendar.css]] colours:

| Class | When | Looks like |
|---|---|---|
| `future` | after today; the button is disabled | grey number |
| `complete` / `partial` | from [[status]] | green / pale plum |
| `today` | today | plum outline |
| `selected` | the day being reviewed | dark ring |

Tapping a past day selects it, redraws (to move the ring), and scrolls the review card into view. Each button's spoken label is the full date from [[longDate]], for screen readers.

@@ renderCalendar / renderReview();
Last, the review card for the selected day, from [[renderReview]].
