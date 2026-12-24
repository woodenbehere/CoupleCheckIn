---
title: Forgot PIN
summary: The only way past a forgotten PIN: reset the app, which deletes every check-in.
---
@@ ^
**Forgot PIN?** under the pad. Since the PIN isn't saved anywhere (only its hash), it can't be shown or recovered. The only way in is to start again. It asks twice, saying plainly that every check-in on the phone will be deleted, and that a backup file can be restored afterwards.

Then it empties `data`, removes the PIN and the wrong-try count, closes the pad, opens the app, and redraws the form and the PIN card.

The link also shows when **verifying** before Change PIN or Turn off PIN. There, someone who has just opened the app with the PIN can still wipe everything by tapping it; see the [review list](#/issues).
