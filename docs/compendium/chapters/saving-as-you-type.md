---
title: Saving as you type
summary: There's no Save button. How one keystroke reaches the phone's storage, and why it waits a third of a second.
---
Paper doesn't need saving, so neither does the worksheet. Every answer is kept the moment it's typed, and written to the phone's storage a moment later.

## One keystroke, step by step

1. You type a letter in **Him** under *One small need*. The box's `input` event fires.
2. Its handler ([[checkin/0310-load-and-save.js]]) puts the box's whole text into `data[current]` at its path, `need.him`, with [[set]]. If the day had nothing yet, it's created first. The app's copy is now current.
3. It cancels any save already waiting, and sets a new one for **350 milliseconds** later.
4. If you type another letter within 350 ms, step 3 happens again. When you pause, [[commit]] runs: it stamps the day with the time, or deletes it if everything in it is now empty, and [[saveAll]] writes it all to storage. The note at the bottom says **Saved**.

Ticks (*Settle in*, *We finished*) and rating buttons save straight away: one tap is one change.

## Why wait at all

Writing all the check-ins to storage takes a little time; doing it for every letter of a long answer would be wasted work. Waiting for a pause turns a typed sentence into one save. Programmers call this **debouncing**.

```try
id: debounce
title: How many saves a sentence takes
kind: logic
inputs: Steady typing = 180 | Fast typing = 90 | Hunting for keys = 400
ideas: Change `wait = 350` to `wait = 1000` and see fewer saves, but a longer window where closing the app could lose words | Set `wait = 0`: one save per letter | Add a long pause in the middle of the sentence: `if (i === 20) t += 2000;`
---
const wait = 350, text = 'Twenty quiet minutes after dinner.';
let t = 0, pending = null, saves = [];
for (let i = 0; i < text.length; i++) {
  t += input + (i % 5 === 0 ? 60 : 0);          // when each key is pressed, in ms
  if (pending !== null && t - pending.at >= wait) saves.push(pending);   // the wait ran out before this key
  pending = { at: t, text: text.slice(0, i + 1) };
}
saves.push(pending);                             // the pause at the end
print(`${text.length} keys over ${(t / 1000).toFixed(1)} s → ${saves.length} save(s)`);
table(saves.map(s => [s.at + wait + ' ms', s.text]), ['Saved at', 'What was saved']);
```

## Leaving before the wait is over

Closing the app, or switching away, within those 350 ms would lose the last words. So when the page is hidden or going away, any waiting save is done at once (`pagehide` and `visibilitychange`). [[lockNow]] does the same before covering the screen.

## What can go wrong

- If the phone refuses to save, [[saveAll]] shows "Could not save on this device" and the note doesn't say Saved.
- Those last-moment saves write the app's whole copy. With the app open in two tabs, the tab closed last wins, and could undo the other's changes, or a restore done in it. See the [review list](#/issues).
