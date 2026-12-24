---
title: The three tabs
summary: Check-In, Calendar and More, and which day the Check-In tab opens on.
---
The app is one page with three sections; the bar at the bottom shows one at a time.

@@ ^
**`views`** maps each tab's name to its section's `id` in the page ([[src/index.template.html]]).

@@ show
**`show(name)`** shows that section and hides the others (the `active` class; [[src/css/0020-theme-and-page.css]] hides any `.view` without it), and marks the tab button with `on`. Opening the Calendar redraws it with [[renderCalendar]], so it always shows the latest answers. Each tab starts at the top of the page.

@@ "document.querySelectorAll('nav.tabs button').forEach(b =>"
**Tapping a tab.** The Check-In tab normally comes back to **today**: if you'd stepped back to an earlier day with the arrows, tapping Check-In returns you to today's form.

The exception is `editingFromCalendar`. [[renderReview]]'s **Edit this day** button sets it, opens the form on that past day, and switches tab itself; the flag stops this handler from snapping back to today on the same tap. Any later tab tap clears it.

Every tap on Check-In reloads the form with [[loadForm]], so it shows what's saved.
