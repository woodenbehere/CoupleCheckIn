---
title: Streaks
summary: Day streak, best streak and the number of check-ins: what counts, and why an unfinished today doesn't break a streak.
---
The three tiles above the calendar come from [[streaks]]. Only **finished** days count: step 8 ticked.

| Tile | Rule |
|---|---|
| **Day streak** | finished days in a row, ending today, or ending yesterday if today isn't finished yet |
| **Best streak** | the longest run of finished days in a row, ever |
| **Check-ins** | how many days are finished |

The "or yesterday" matters: in the morning, before you've checked in, the streak still shows last night's number. It only drops to 0 if a whole day goes by unfinished.

```try
id: streak-cases
title: Counting days in a row
kind: logic
show: streaks
inputs: Finished today = 0 | Not yet today = 1 | Missed yesterday = 2
ideas: Make day 3 only started, `{ settled: true }`, and watch the streak stop there | Remove the line `if (!(data[k] && data[k].closed)) k = addDays(k, -1);` and see the streak drop to 0 every morning | Add a long run in the past to change the best streak
---
// finished days, counted back from today, starting `input` days ago
const t = todayKey(), finishedAgo = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 15, 16];
data = {};
for (const ago of finishedAgo) if (ago >= input) data[addDays(t, -ago)] = { closed: true };
data[addDays(t, -5)] = { settled: true };   // day 5 only started
const s = streaks();
table([[s.cur, s.best, s.total]], ['Day streak', 'Best streak', 'Check-ins']);
print('Finished: ' + Object.keys(data).filter(k => data[k].closed).sort().join(', '));
```

## How it's worked out

- **Best**: the finished days in date order (day keys sort as dates). Walking through them, each day that is exactly the day after the one before adds one to the run; anything else starts again at 1.
- **Current**: start at today, or yesterday if today isn't finished; count back one day at a time while each is finished.

It's worked out from scratch each time; with a few hundred days, that's instant.
