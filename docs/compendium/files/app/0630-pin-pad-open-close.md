---
title: Opening and closing the PIN pad
summary: One pad serves four jobs; openPad sets it up for each.
---
@@ ^
**`openPad(m, opts)`** opens the lock screen in a mode, with its own title and message:

| Mode | Used for | Cancel? | Forgot PIN? |
|---|---|---|---|
| `unlock` | opening the app | no | yes |
| `verify` | **Change PIN** and **Turn off PIN** check the current one first | yes | yes |
| `new1`, `new2` | **Set a PIN**: type it, then again | yes | no |

There's no Cancel when unlocking: the only ways past are the PIN or Forgot PIN. When checking a PIN, [[showCooldown]] runs at once, so a wait still running is shown straight away; when choosing a new one, the buttons are simply enabled.

@@ closePad
**`closePad()`** hides the lock screen and stops any countdown. It doesn't unlock the page: hiding the app's content is the `locked` class, removed by [[unlockUI]].

@@ "cancelBtn.addEventListener('click', () => {"
**Cancel** closes the pad and redraws the PIN card on the More tab, unchanged.
