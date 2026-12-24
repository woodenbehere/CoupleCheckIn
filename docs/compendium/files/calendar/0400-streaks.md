---
title: Streaks
summary: The day streak, the best streak and the number of finished check-ins on the Calendar tab.
shots: 390-light-3-calendar
---
The chapter [[streaks|Streaks]] has a live example with made-up histories.

@@ ^
**`streaks()`** counts only **finished** days (step 8 ticked); started days don't count toward anything.

- **Best streak**: the finished days in date order. Walking through them, a day that is exactly the day after the one before continues the run; anything else starts a new run of 1. The longest run is the best.
- **Day streak** (`cur`): counting back from today while each day is finished. If **today isn't finished yet**, it counts from yesterday instead, so the streak doesn't drop to 0 every morning before you've had the chance to check in.
- **Check-ins**: how many days are finished in all.

Each call works it out afresh from `data`. With a few hundred days that's instant.

@@ streakMessage
**`streakMessage()`**: the words shown when **We finished** is ticked: "Check-in done — 3 days in a row", or "Check-in done — nice work" for a streak of 1. It always speaks of the current streak, even when the box ticked was on a past day.
