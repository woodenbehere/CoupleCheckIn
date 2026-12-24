---
title: Days and dates
summary: Why each day is a YYYY-MM-DD key in the phone's own time zone, and how the app moves between days.
---
A check-in belongs to an evening, and that evening's date is the one on the kitchen calendar, not the one in Greenwich. So every day is named by its **day key**, the local date written `YYYY-MM-DD` ([[core/0110-dates.js]]).

| Function | Gives | Example |
|---|---|---|
| [[keyOf]] | a date's key | `keyOf(new Date())` → `2026-12-24` |
| [[fromKey]] | the key back as a date, at local midnight | |
| [[todayKey]] | today's key, fresh each time | |
| [[addDays]] | a key moved by days | `addDays('2026-12-31', 1)` → `2027-01-01` |
| [[longDate]] | the date in words, in the phone's language | Thursday, December 24, 2026 |

## Why not the computer's usual date

JavaScript's quickest way to write a date, `toISOString()`, writes it in **UTC**. In Louisiana that's six hours ahead in winter and five in summer, so a check-in done at 8 pm would be filed under tomorrow. The app builds the key from the local year, month and day instead.

```try
id: evening-keys
title: Local day key or UTC date, through one evening
kind: rules
show: keyOf
inputs: Christmas Eve = '2026-12-24' | A summer evening = '2027-07-04'
ideas: Change the hours to run past midnight, `[22, 23, 24, 25]`: the local key turns over at midnight | Swap `keyOf(d)` for `d.toISOString().slice(0, 10)` and see the app file late check-ins under tomorrow
---
const [y, m, dd] = input.split('-').map(Number);
const rows = [17, 18, 19, 20, 21, 22, 23].map(h => {
  const d = new Date(y, m - 1, dd, h, 30);
  return [`${h}:30`, keyOf(d), d.toISOString().slice(0, 10)];
});
table(rows, ['Local time', 'App\'s key', 'UTC date']);
print('These run on your device, in your time zone. In Louisiana the two columns part at 6 pm in winter and 7 pm in summer.');
```

## Keys sort as dates

Because every key has four digits, then two, then two, comparing keys as plain text puts them in date order: `'2026-12-09' < '2026-12-24'`. The app relies on this: the **›** arrow stops at today (`current >= todayKey()`), the calendar greys out days after today (`k > t`), and the streaks sort finished days with a plain `.sort()`.

## Moving by days

[[addDays]] moves a key through a JavaScript date and lets it carry over months and years. It moves by **calendar days**, not by 24 hours, so the two Sundays a year when the clocks change, which last 23 or 25 hours, can't skip or repeat a day. The first live example, in [[welcome|Welcome]], tries it on month ends and leap years.

## When the date changes with the app open

If the app is left open past midnight, [[app/0520-midnight-rollover.js]] notices within a minute and moves the form from yesterday to today, as long as it was showing yesterday.
