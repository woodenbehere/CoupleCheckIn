---
title: Saved check-ins
summary: The storage key, the month and weekday names, and loading and saving every check-in.
---
The first file to run. It loads everything saved on the phone into `data`, and holds [[saveAll]], which every change goes through. The chapter [[saved-data|What's saved]] shows the shape of one day.

@@ ^
**`KEY`** is where the check-ins live in the browser's `localStorage`: `dailyCouplesCheckin.v1`. The `.v1` is there so a future change to the format can move to `.v2` and convert the old data, rather than misreading it.

@@ MONTHS
**`MONTHS`** and **`DOW`** (days of the week, Sunday first) are the calendar's heading and column labels, used by [[renderCalendar]]. They're English, while the dates elsewhere come from the phone's own language through `toLocaleDateString`; on a phone set to another language the two would disagree (see the [review list](#/issues)).

@@ loadAll
**`loadAll()`** reads the saved text and turns it back into an object with `JSON.parse`. Anything that goes wrong (nothing saved yet, damaged text, storage switched off) gives an empty object `{}`, so the app always opens.

@@ data
**`data`** is every check-in, one property per day, keyed by date: `{ "2026-12-24": { … }, "2026-12-23": { … } }`. It's the single copy the app works on; the screen is always drawn from it. The `/** @type {CheckIns} */` comment gives VS Code its shape from [[src/types/app.d.ts]], for autocomplete; it changes nothing when the app runs.

@@ saveAll
**`saveAll()`** writes the whole of `data` back as one piece of JSON text, and says whether it worked. It can fail if the phone's storage is full or the browser refuses (some private-browsing modes); then [[toast]] shows "Could not save on this device" and it returns `false`, so [[commit]] doesn't claim "Saved".

Writing everything on each save is simple and fast at this size: a year of check-ins is a few hundred kilobytes.
