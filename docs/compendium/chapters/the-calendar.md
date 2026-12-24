---
title: The calendar of past days
summary: The month grid: how it's laid out, how each day is coloured, and the three numbers above it.
---
The Calendar tab shows the worksheet's history a month at a time. Each day is a button: green if you finished that day's check-in, pale plum if you started it, white if nothing's there, grey if it hasn't happened yet. Tap any past day to read it underneath ([[reviewing-and-editing|Reviewing and editing a past day]]).

!shot 390-light-3-calendar | Three weeks of made-up history: two days skipped, two only started

The whole tab is drawn by [[renderCalendar]] each time it's opened, a day is tapped or the month changes. Nothing about the calendar is saved: it's worked out from `data` every time.

## Laying out a month

Two facts about the month are enough:

- **Which weekday the 1st falls on**: `new Date(year, month, 1).getDay()`, 0 for Sunday. That many blank cells go before it.
- **How many days it has**: `new Date(year, month + 1, 0).getDate()`. Day 0 of next month is the last day of this one, so this is 28, 29, 30 or 31, with leap years handled by JavaScript.

Then seven columns do the rest ([[src/css/0050-calendar.css]]): the buttons fill the grid row by row.

```try
id: month-grid
title: Drawing a month
kind: art
show: status
inputs: This month = 0 | Last month = -1 | February 2028 = '2028-1'
ideas: Make the week start on Monday: use `(new Date(y, m, 1).getDay() + 6) % 7` and reorder `DOW` | Colour every Sunday as started: add `if (new Date(y, m, d).getDay() === 0) cls = 'partial';` just after the `let cls` line | Change `days` to always be 31 and see where the grid goes wrong
---
const now = new Date();
let y = now.getFullYear(), m = now.getMonth();
if (typeof input === 'string') [y, m] = input.split('-').map(Number);
else { m += input; if (m < 0) { m += 12; y--; } }
// made-up history: most days finished, a few started or skipped
data = {};
for (let d = 1; d <= 31; d++) {
  const k = `${y}-${pad(m + 1)}-${pad(d)}`;
  if (d % 9 === 0) continue;
  data[k] = d % 7 === 3 ? { settled: true } : { closed: true };
}
const first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate(), t = todayKey();
const S = 40;
let out = DOW.map((w, i) => `<text x="${i * S + S / 2}" y="12" class="cd-dow">${w}</text>`).join('');
for (let d = 1; d <= days; d++) {
  const i = first + d - 1, x = (i % 7) * S, yy = 20 + Math.floor(i / 7) * S;
  const k = `${y}-${pad(m + 1)}-${pad(d)}`;
  const st = k > t ? 'future' : status(k);
  let cls = st === 'none' || st === 'future' ? '' : st;
  out += `<rect x="${x + 2}" y="${yy + 2}" width="${S - 4}" height="${S - 4}" rx="7" class="cd ${cls}${k === t ? ' today' : ''}"/>`;
  out += `<text x="${x + S / 2}" y="${yy + S / 2}" class="cd-t ${st}">${d}</text>`;
}
const rows = Math.ceil((first + days) / 7);
svg(`<svg viewBox="0 0 ${7 * S} ${20 + rows * S}">${out}</svg>`, { width: 300, caption: `${MONTHS[m]} ${y}: the 1st is a ${DOW[first]}, ${days} days, ${rows} rows` });
```

## How a day is coloured

Each button gets classes from [[status]] and the date:

| Looks | Class | When |
|---|---|---|
| green, bold white number | `complete` | step 8 ticked |
| pale plum | `partial` | something else saved |
| white | (none) | nothing saved |
| grey number, can't tap | `future` | after today |
| plum outline | `today` | today, with any colour |
| dark ring | `selected` | the day being reviewed |

The **›** above the grid stops at the current month; **‹** goes back as far as you like.

## The three numbers

**Day streak**, **Best streak** and **Check-ins** come from [[streaks]]; the chapter [[streaks|Streaks]] explains the rules.
