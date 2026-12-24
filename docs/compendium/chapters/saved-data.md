---
title: What's saved
summary: One object per day, under its date, in the phone's browser storage, and what makes a day started or finished.
---
Everything the app remembers is in the browser's **localStorage**, a small store each website gets on the phone. It survives closing the app and restarting the phone. It's lost if the browser's data for the site is cleared, or the phone is replaced without a backup.

| Key | What it holds | Code |
|---|---|---|
| `dailyCouplesCheckin.v1` | every check-in | [[core/0100-storage.js]] |
| `dailyCouplesCheckin.pin` | the PIN's salt and hash, and how soon it locks again | [[app/0600-pin-storage.js]] |
| `dailyCouplesCheckin.pinTries` | wrong PIN tries and the end of any wait | [[app/0620-pin-lockout.js]] |

## One day

The check-ins are one object, `data`, with a property per day, named by its day key ([[days-and-dates|Days and dates]]). A day holds only what's been filled in:

```json
"2026-12-24": {
  "settled": true,
  "appreciation": { "him": "Thanks for packing my lunch…", "her": "You fixed the porch light…" },
  "day":       { "him": 7, "her": 6 },
  "connected": { "him": 8, "her": 9 },
  "high": { "him": "Finished the fence repair." },
  "low":  { "her": "Long wait at the clinic." },
  "need": { "her": "Twenty quiet minutes after dinner." },
  "plans": "Grocery run at 5, call Mom at 7.",
  "closed": true,
  "updated": 1798149600000
}
```

Each box in the page names where its answer goes with a path like `high.him`, and [[get]] and [[set]] read and write by that path. That's why adding a box to the worksheet needs no new code to save it.

```try
id: paths
title: Saving answers by path
kind: logic
show: get, set
ideas: Add `set(entry, 'ahead.her', 'Seeing friends Sunday.')` and see a new step appear | Try `get(entry, 'repair.him')` before anything is set there: it's undefined, not an error | Set `'day.him'` to `null`, the way tapping a lit rating clears it
---
const entry = {};
set(entry, 'appreciation.him', 'Thanks for packing my lunch.');
set(entry, 'day.him', 7);
set(entry, 'appreciation.her', 'You fixed the porch light.');
set(entry, 'closed', true);
print(JSON.stringify(entry, null, 2));
table(['appreciation.him', 'day.him', 'day.her', 'high.her'].map(p => [p, String(get(entry, p))]), ['Path', 'get gives']);
```

## Empty, started, finished

A day can be in one of three states, which the calendar colours:

- **finished** when step 8, *We finished today's check-in*, is ticked;
- **started** when anything else has something in it;
- **empty** otherwise. An emptied day is deleted rather than kept, so it goes back to white.

"Something in it" is [[hasContent]]: any text, number or tick, at any depth, not counting the time stamp.

```try
id: day-status
title: Finished, started or empty?
kind: rules
show: hasContent, status
ideas: Give the last day `closed: true` and watch it turn finished with nothing else in it | Make a day with only `updated` set: still empty | Change `v === ''` to `v === ' '` in hasContent, and the day with only an empty box counts as started
---
data = {
  '2026-12-20': { appreciation: { him: 'Coffee', her: 'Listening' }, closed: true },
  '2026-12-21': { settled: true },
  '2026-12-22': { day: { him: null }, high: { her: '' } },
  '2026-12-23': { low: { him: 'Long day' } },
  '2026-12-24': { closed: true },
};
const keys = [...Object.keys(data), '2026-12-25'];
table(keys.map(k => [k, JSON.stringify(data[k] || null), hasContent(data[k]) ? 'yes' : 'no', status(k)]),
  ['Day', 'Saved', 'Anything in it?', 'status']);
```

## Saving

Every change goes through [[saveAll]], which writes all of `data` as one piece of JSON text. If the phone refuses (storage full, private browsing), it says "Could not save on this device".
