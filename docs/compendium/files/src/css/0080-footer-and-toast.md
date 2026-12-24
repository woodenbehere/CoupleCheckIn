---
title: The footer and the message
summary: The small credits line, and the dark pop-up message that fades in above the tabs.
---
@@ ^
**The footer**: small grey text, centred, with its links in plum.

@@ ".toast {"
**The message box**: dark grey, rounded, centred 86 pixels above the bottom (clear of the tab bar). It's always there but transparent; `.show` fades it to 95% over a quarter of a second, and back. It never catches taps.
