---
title: Locking, and locking again
summary: Hide the app now, and lock it again when you come back after being away.
---
@@ ^
**`unlockUI()`** shows the app: removes the `locked` class from the page, which ([[src/css/0010-pin-lock.css]]) hides the header, the content and the tabs while it's there.

@@ lockNow
**`lockNow()`** (the **Lock now** button, and coming back to the app): only with a PIN set, it hides the content, saves anything typed but not yet saved, and opens the pad to unlock.

@@ hiddenAt
**`hiddenAt`**: when the app was last hidden (switched away from, or the screen turned off).

@@ "document.addEventListener('visibilitychange', () => {"
**Coming back.** With a PIN set:

- **On leaving**, it notes the time. If the setting is **Right away**, it hides the content at once, so the phone's app switcher shows a blank plum page rather than your answers.
- **On returning**, if you were away at least as long as the setting (right away, 1, 5 or 15 minutes), it locks, unless the unlock pad is already showing. If not, it shows the content again.

With a delay set, the app switcher can show the last screen; only **Right away** hides it.
