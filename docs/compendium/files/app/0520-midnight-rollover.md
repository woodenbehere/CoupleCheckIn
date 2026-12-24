---
title: The midnight rollover
summary: If the app is left open past midnight, the form moves on to the new day.
---
@@ ^
Once a minute, it asks for today's key. When it changes (midnight has passed while the app was open), and the form was showing the day that just ended, the form moves to the new day with [[loadForm]]. If you were looking at an older day on purpose, it stays.

Without this, a phone left on the kitchen counter overnight would still be on yesterday's form in the morning, and the first answers typed would go into yesterday.

The calendar isn't redrawn here; it catches up the next time it's opened.
