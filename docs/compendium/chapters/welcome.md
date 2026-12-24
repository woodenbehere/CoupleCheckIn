---
title: Welcome to the compendium
summary: What this book is, how it's organised, and the quickest ways to find your way around.
shots: 390-light-3-calendar
---
This compendium is a companion to the **Daily Couples Check-In**. It holds every line of the app's code and explains what it does, from the first tick of *Settle in* to opening a day from three weeks ago and changing what you wrote.

It's built from the app's own source files each time the app is released, so the code you read here is the code running on your phone. When a file changes, any explanation written for the old version is flagged **needs review** until it has been re-read and updated.

## How the book is organised

The book follows the app, not the folders on disk, though the two mostly line up:

| Part | What's in it |
|---|---|
| 📖 **Start here** | What the app does, how the code is laid out, how it's built, and a short primer on the JavaScript it uses. |
| 🧱 **Foundations** | What's saved for each day, and how a day is named and counted. |
| ✎ **The worksheet** | The eight steps of the Check-In tab: the boxes, the 1–10 buttons, saving as you type, and the day arrows. |
| 📅 **The calendar of past days** | The month grid, reviewing a past day and editing it, and streaks. |
| 🔒 **Around the app** | The PIN lock, backups, the midnight rollover, working offline and start-up. |
| 🎨 **The look** | The colours, the layout and every stylesheet. |

Each part opens with **chapters** that explain how that area works overall, followed by its **folders**. Each folder lists its files in the order they run, and every file has its own page.

## Reading a file

A file's page shows the code on the left (or on top, on a phone) and the explanation beside it. Each explanation block covers the lines from where it starts to where the next one begins; tap a block to jump to its lines. Names in the code are links: tap `loadForm` anywhere to see where it's defined and who uses it. The ☰ button above the code lists a file's functions.

Screenshots from the smoke test sit beside the code that draws them. Every answer in them is **made up** for the test; none is anyone's real check-in.

## Live examples

Some chapters have **live examples**: a piece of the app's real code in an editor, with what it does shown underneath. Change a number or a rule, and the result updates as you type.

- **The top part** is the app's own code, copied from its file on every release. **Below `Try it`** is a little code that uses it and shows the result: a drawing, a table or text. You can change either part.
- **Your edits are kept** on this device until you press **Reset**. The **Live examples** page in the appendices lists them all.
- **Mistakes are safe.** Each run happens in a sealed-off worker that can't touch the app, this page or your saved check-ins, and is stopped after a few seconds.
- **Things to try** under each example suggests edits worth making.

Here's one to start with. Every check-in is filed under its date written as `YYYY-MM-DD`; these two small functions make those keys and move between days.

```try
id: first-edit
title: Your first edit: day keys
kind: rules
show: keyOf, addDays
ideas: Change `pad(d.getMonth() + 1)` to `pad(d.getMonth())` and watch every month come out one too low | In the table, change `-1` to `-365` to go back a year | Add `['2100-03-01', -1]`: 2100 isn't a leap year, though it divides by 4
---
const rows = [
  ['2026-12-24', 1],
  ['2026-12-31', 1],
  ['2027-03-01', -1],
  ['2028-03-01', -1],
  ['2027-03-14', 1],
  ['2026-12-24', -1],
];
table(rows.map(([k, n]) => [k, n > 0 ? '+' + n : n, addDays(k, n)]), ['Day', 'Move', 'Lands on']);
print('Today is ' + keyOf(new Date()));
```

2027-03-14 is the Sunday the clocks go forward in the US: the day still has a tomorrow.

## Finding things

- **Search** (⌕ at the top) finds files, functions, chapters and any word in the explanations or the code.
- **The index** in the appendices lists every function and value the app defines, A to Z.
- **What's explained so far** shows how much of each file has an explanation, and which ones need review.
- **Optimizations & corrections** lists what could be better, found while writing this book. Nothing on it has been changed yet.
