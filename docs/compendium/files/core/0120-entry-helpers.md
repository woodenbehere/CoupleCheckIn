---
title: Reading and writing answers
summary: get and set by a path like "high.her", and whether a day is finished, started or empty.
---
The form's boxes each carry a **path** in their `data-field` attribute, such as `appreciation.him` or `bigTopic`. These helpers read and write a day's answers by that path, so one piece of code serves every box. The chapter [[saved-data|What's saved]] has a live example.

@@ ^
**`get(obj, path)`** follows the path one step at a time: `get(entry, "day.him")` is `entry.day.him`. If a step is missing (`entry.day` doesn't exist yet) it gives `undefined` instead of an error.

@@ set
**`set(obj, path, val)`** writes a value at the path, making any missing step on the way: setting `"high.her"` on an empty day makes `{ high: { her: "…" } }`. The `??=` operator means "assign only if it's null or undefined", so an existing `high` object (with `him` in it) is kept.

@@ hasContent
**`hasContent(entry)`**: is there anything in this day at all? It walks every value inside, at any depth. Empty text, `false` (an unticked box), `null` (a rating tapped off) and missing values don't count; the `updated` time stamp doesn't count either, since it's only bookkeeping. One ticked box or one typed letter does.

[[commit]] uses it to remove a day that has been emptied, and [[renderReview]] to say "No check-in saved for this day".

@@ status
**`status(k)`**: the three states the calendar colours a day by:

| `status` | When | Calendar |
|---|---|---|
| `complete` | "We finished today's check-in" is ticked | green |
| `partial` | anything else is filled in | pale plum |
| `none` | nothing saved | white |

A finished day stays finished even if every answer is blank: ticking the last box is what counts. Ticking only "Settle in" makes a day **started**, which shows on the calendar as pale plum.
