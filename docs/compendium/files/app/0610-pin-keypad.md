---
title: The PIN pad
summary: The pad's state, its twelve buttons, typing digits on a keyboard, the dots and the messages.
shots: 390-light-7-pin
---
@@ ^
The pad's state, shared by the files after it:

| Name | What it holds |
|---|---|
| `mode` | what the pad is for: `unlock` (opening the app), `verify` (checking the current PIN before a change), `new1` and `new2` (choosing a PIN, then typing it again), or `null` when closed |
| `entry` | the digits typed so far |
| `firstPin` | the first time a new PIN was typed, to compare with the second |
| `onOk` | what to do after `verify` succeeds |
| `busy` | true while the fourth digit is being checked, so extra taps are ignored |

@@ keypad
**`keypad`**: the box the buttons go in.

@@ "['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫']."
**Building the pad**: twelve cells in a 3-column grid, like a phone's. The empty string makes an invisible cell, so `0` sits in the middle of the bottom row; `⌫` becomes a plain-text **Delete** button. Each button sends its digit to [[press]].

@@ "document.addEventListener('keydown', e => {"
**A keyboard works too** while the pad is open: number keys type, Backspace deletes. Handy on a tablet or computer.

@@ paintDots
**`paintDots()`** fills one dot per digit typed.

@@ setMsg
**`setMsg(t, err)`** sets the line under the title; with `err`, it's pink and bold (`.lock-msg.err` in [[src/css/0010-pin-lock.css]]).

@@ fail
**`fail(t)`**: a wrong or mismatched PIN. It clears the digits, shows the message, **shakes the dots** sideways (the `shake` animation: 9 pixels left, 9 right, back, in 0.35 s), and gives a short buzz where the phone allows it. Removing and re-adding the `shake` class restarts the animation; reading `offsetWidth` in between makes the browser notice the class was gone, otherwise a second shake wouldn't play.
