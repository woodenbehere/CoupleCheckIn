---
title: Around the app
summary: Backup and restore, the midnight rollover, the PIN lock, and start-up.
---
See [[pin-lock|The PIN lock]] and [[backup-and-offline|Backups, midnight and working offline]].

| File | What it does |
|---|---|
| [[app/0500-backup.js]] | download, restore, delete all |
| [[app/0520-midnight-rollover.js]] | moves the form to the new day at midnight |
| [[app/0600-pin-storage.js]] | the salted hash, and where the PIN setting lives |
| [[app/0610-pin-keypad.js]] | the pad's buttons, dots and messages |
| [[app/0620-pin-lockout.js]] | the wait after wrong PINs |
| [[app/0630-pin-pad-open-close.js]] | [[openPad]] in its four modes |
| [[app/0640-pin-entry.js]] | [[press]]: checking or setting the PIN on the fourth digit |
| [[app/0650-forgot-pin.js]] | Forgot PIN: reset the app |
| [[app/0660-lock-and-relock.js]] | **Lock now**, and locking again after being away |
| [[app/0670-pin-settings.js]] | the PIN card on the More tab |
| [[app/0680-start-up.js]] | the last lines: fill the form, ask for the PIN, start the service worker |
