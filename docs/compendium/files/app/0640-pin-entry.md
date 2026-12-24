---
title: When the fourth digit is in
summary: press() takes each digit, and on the fourth checks the PIN or saves a new one.
---
@@ ^
**`press(k)`** takes one key from the pad or the keyboard. It ignores keys when the pad is closed or busy. **Delete** removes the last digit. A digit is added and its dot filled; nothing more happens until there are four.

Then it marks itself busy and waits 120 milliseconds, so the fourth dot is seen filled before anything changes.

@@ press / if (mode === 'unlock' || mode === 'verify') {
**Checking a PIN** (opening the app, or before a change):

- During a wait, the digits are just cleared.
- If no PIN is set any more (turned off in another tab, say), the pad closes and the app opens.
- The digits are hashed with the saved salt ([[hashPin]]) and compared with the saved hash.
- **Right**: the wrong-try count is cleared. When unlocking, the pad closes and the app shows ([[unlockUI]]). When verifying, the pad closes and the next step runs (`onOk`: choose a new PIN, or turn the lock off).

@@ press / const t = readJSON(TRIES_KEY
**Wrong**: one more wrong try is counted. The first four just shake ("Wrong PIN. 4 tries left before a short wait."). From the fifth, **every** wrong try starts a wait, doubling each time:

| Wrong tries | Wait |
|---|---|
| 1–4 | none |
| 5 | 30 seconds |
| 6 | 1 minute |
| 7 | 2 minutes |
| 8 | 4 minutes |
| 9 | 8 minutes |
| 10 or more | 16 minutes each |

The count only goes back to zero after a right PIN (or Forgot PIN).

@@ press / } else if (mode === 'new1') {
**Choosing a PIN.** The first four digits are kept in `firstPin`, and the pad asks for them again. If the second try doesn't match, it starts over from the first. If it matches, a new salt is made, the hash saved, and the "lock again after" setting carried over from any old PIN. The pad closes, the PIN card on the More tab updates, and "PIN set" pops up.

@@ press / } finally {
`finally` clears `busy` however the check ended, even through an early `return`, so the pad can never get stuck ignoring taps.
