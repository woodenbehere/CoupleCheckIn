---
title: Where the PIN is kept
summary: The PIN's storage keys, the lock screen's parts, and the salted hash that's saved instead of the PIN.
---
The chapter [[pin-lock|The PIN lock]] explains the whole lock, with a live example of how quickly a 4-digit PIN could be found.

@@ ^
**`PIN_KEY`** holds the PIN setting, **`TRIES_KEY`** the count of wrong tries (kept in storage so reloading the page doesn't reset it), and **`PIN_LEN`** is 4: the pad checks the PIN as soon as the fourth digit is in.

@@ lockEl
The parts of the lock screen in [[src/index.template.html]], found once: the screen itself, the four dots, the message line, the title, and the **Cancel** and **Forgot PIN?** links.

@@ readJSON
**`readJSON(k, d)`**: read a saved setting as JSON, or the default `d` if it's missing or damaged.

@@ pinCfg
**`pinCfg()`**: the PIN setting, or `null` when no PIN is set. That `null` is how every other part asks "is there a PIN?".

@@ writePin
**`writePin(cfg)`** saves the setting, or removes it when given `null` (turning the lock off).

@@ hashPin
**`hashPin(pin, salt)`**: the PIN is never saved. What's saved is a **hash**: SHA-256 of the salt, a colon, and the PIN, written as 64 hex characters. To check a PIN, it's hashed the same way and the two hashes compared. `crypto.subtle` is the browser's built-in cryptography; it's asynchronous, hence `async` and `await`.

@@ newSalt
**`newSalt()`**: 16 random bytes as 32 hex characters, made fresh each time a PIN is set. With a salt, the same PIN gives a different hash on every phone, so a hash can't be looked up in a ready-made table.

Honestly, with only 10,000 possible PINs, the salt and hash can't stop someone who has the phone unlocked and copies the stored setting: they can try every PIN in well under a second. And the check-ins themselves aren't encrypted. The lock keeps the app closed to someone who picks up the phone; it isn't a safe.
