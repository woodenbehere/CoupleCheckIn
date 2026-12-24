---
title: The day arrows
summary: ‹ and › beside the date step through the days, saving first.
---
@@ ^
**‹** saves the open day ([[commit]]), moves `current` back one day with [[addDays]], and fills the form with [[loadForm]]. There's no limit going back; any day can be filled in late.

@@ "document.getElementById('nextDay').addEventListener('click',"
**›** does the same forward, but never past today. The button is also greyed out on today by [[loadForm]]; the check here is a second guard. Keys compare correctly as text because they're all `YYYY-MM-DD` (see [[core/0110-dates.js]]).
