---
title: Dates and days
summary: Day keys like 2026-12-24, and moving forward and back by days.
---
Every check-in is filed under a **day key**: the date written as `YYYY-MM-DD` in the phone's own time zone. The chapter [[days-and-dates|Days and dates]] explains why it's built this way and has a live example.

@@ ^
**`pad(n)`** writes a number with at least two digits: `7` becomes `"07"`. It keeps keys the same length, so they sort in date order as plain text.

@@ keyOf
**`keyOf(d)`** turns a JavaScript `Date` into its day key, using the **local** year, month and day. (`getMonth()` counts from 0, hence the `+ 1`.) The obvious shortcut, `d.toISOString().slice(0, 10)`, gives the date in UTC, which in Louisiana is already tomorrow from 6 pm in winter and 7 pm in summer.

@@ fromKey
**`fromKey(k)`** goes the other way: it splits `"2026-12-24"` into numbers and makes a `Date` at midnight that day, local time.

@@ todayKey
**`todayKey()`**: today's key, worked out fresh each time it's asked, so it's right after midnight too.

@@ addDays
**`addDays(k, n)`** moves a key by `n` days (negative for back). It goes through a `Date` and lets JavaScript roll over months and years: `addDays("2026-12-31", 1)` is `"2027-01-01"`, and `addDays("2027-03-01", -1)` is `"2027-02-28"`. Because the date is set by calendar day rather than by adding 24 hours, the clocks changing in spring and autumn can't skip or repeat a day.

@@ longDate
**`longDate(k)`**: the date written out in full in the phone's language, such as "Thursday, December 24, 2026". The calendar's review card and the day buttons' spoken labels use it.
