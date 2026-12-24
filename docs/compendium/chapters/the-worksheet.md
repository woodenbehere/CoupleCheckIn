---
title: The worksheet
summary: The eight steps on the Check-In tab: where the words live, the boxes, the 1–10 buttons, and the day being shown.
---
The Check-In tab is the printed worksheet, on a phone. Its **words** (step titles, hints, the ground rules, Him and Her) are plain HTML in [[src/index.template.html]], so rewording a hint needs no code. The **script** gives the boxes their memory.

!shot 390-light-1-today-empty | A fresh day: the date bar, the ground rules and the first step

## Which day is showing

The form always shows the day in `current`. It starts as today, and changes when:

- **‹ / ›** beside the date step back or forward ([[checkin/0320-day-arrows.js]]), never past today;
- **Edit this day** opens a day from the calendar ([[calendar/0420-day-review.js]]);
- **midnight** passes with yesterday showing ([[app/0520-midnight-rollover.js]]);
- the **Check-In** tab is tapped: back to today, unless you've just come from Edit this day.

Whenever it changes, [[loadForm]] puts that day's saved answers into the boxes, lights its ratings, sets the date bar (**Today**, **Yesterday** or the weekday), and greys out **›** on today.

## The boxes

Every text box and tick names where its answer goes in a `data-field` attribute: `appreciation.him`, `low.her`, `bigTopic`, `closed`. [[checkin/0310-load-and-save.js]] wires them all the same way, so adding a box to the page is enough to have it saved. The table in [[src/index.template.html]] lists them by step.

## The 1–10 buttons

Step 3, **Temperature**, has four rows of ten buttons, built by the script from [[ratingDefs]]. Tapping a number saves it at once; tapping the lit number again clears it.

```try
id: rating-rows
title: The four rating rows
kind: art
show: ratingDefs
inputs: Some chosen = 1 | None yet = 0
ideas: Add a row: `['day.us', 'Us — our day']` (it would save as `day.us`) | Make it 1–5 instead: change both `10`s in the loop to `5` | Change the gap between buttons, `w = 26`
---
const chosen = input ? { 'day.him': 7, 'connected.him': 8, 'day.her': 6, 'connected.her': 9 } : {};
const w = 26, gap = 4, rowH = 52;
let out = '';
ratingDefs.forEach(([field, label], r) => {
  const y = r * rowH;
  out += `<text x="0" y="${y + 12}" class="cd-dow" style="text-anchor:start">${label}</text>`;
  for (let i = 1; i <= 10; i++) {
    const x = (i - 1) * (w + gap), on = chosen[field] === i ? ' on' : '';
    out += `<rect x="${x}" y="${y + 18}" width="${w}" height="28" rx="6" class="pill${on}"/>`;
    out += `<text x="${x + w / 2}" y="${y + 32}" class="pill-t${on}">${i}</text>`;
  }
});
svg(`<svg viewBox="-2 0 ${10 * (w + gap)} ${ratingDefs.length * rowH}">${out}</svg>`, { width: 330, caption: 'Step 3, as the script builds it' });
```

## Finishing

Ticking **We finished today's check-in** turns step 8's card green, shows how many days in a row that makes ([[streakMessage]]), and colours the day green on the calendar. It's the only thing that counts toward streaks: a day with every box filled but not ticked is only **started**.

!shot 390-light-2-today-filled | Filled in and finished (made-up answers)
