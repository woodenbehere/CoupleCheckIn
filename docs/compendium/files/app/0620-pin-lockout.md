---
title: Waiting after wrong PINs
summary: After five wrong PINs the pad is disabled for a while, longer each time.
---
@@ ^
**`lockedOutFor()`**: how many milliseconds are left of the current wait, or 0. The count of wrong tries and the end of the wait are saved under `TRIES_KEY`, so closing and reopening the app doesn't skip the wait.

@@ cooldownTimer
**`cooldownTimer`**: the twice-a-second countdown while a wait is on.

@@ showCooldown
**`showCooldown()`** checks the wait now and every half second: while it lasts, every pad button is disabled and the message counts down ("Too many tries. Wait 27s"); when it's over, the buttons come back and the message clears.

How long the waits are is set in [[press]]; the chapter [[pin-lock|The PIN lock]] has a table.
