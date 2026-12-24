---
title: The lock screen
summary: Hiding the content, the plum lock screen, the dots, the shake and the round buttons.
shots: 390-light-7-pin
---
@@ ^
**Hiding the content.** While the page has the `locked` class, the header, the content and the tabs are `visibility: hidden`: they keep their place but aren't drawn. [[unlockUI]] removes the class.

@@ ".lock {"
**The lock screen** covers the whole window (`position: fixed; inset: 0`) above everything else (`z-index: 50`), plum, with its parts stacked in the middle. It's `display: none` until opened (`.lock.open`). The safe-area padding keeps it clear of a notch.

@@ ".lock img {"
The app's icon at 72 pixels, the title, and the message line (pale pink and bold for an error). The message line keeps its height when empty, so the pad doesn't jump when a message appears.

@@ ".dots {"
**The four dots**: white rings, filled white when a digit is typed. **The shake** on a wrong PIN: 9 pixels left, 9 right, and back, in 0.35 s.

@@ ".keypad {"
**The pad**: three columns of 74-pixel round buttons, translucent white, a little brighter while pressed; **Delete** as plain text; greyed while a wait is on.

@@ ".lock .lock-links {"
**Cancel** and **Forgot PIN?** as underlined text links.

@@ "select.inline {"
The **Lock again after** menu on the More tab. It belongs with the PIN settings rather than the lock screen, so it's here; see the [review list](#/issues).
