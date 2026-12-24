---
title: Backup, restore and delete all
summary: The three buttons on the More tab that save your history to a file, bring it back, or wipe it.
shots: 390-light-6-more
---
The chapter [[backup-and-offline|Backups, midnight and working offline]] explains when a backup matters.

@@ ^
**Download backup** writes every check-in to a file named like `couples-checkin-backup-2026-12-24.json` and has the browser download it. The file is plain JSON, readable in any text editor:

```json
{ "app": "daily-couples-checkin", "version": 1, "exported": "2026-12-24T15:02:11.000Z",
  "entries": { "2026-12-23": { "appreciation": { "him": "…", "her": "…" }, "closed": true } } }
```

The PIN isn't in it, so restoring a backup on another phone doesn't carry a lock over.

The download works by wrapping the text in a `Blob` (a file held in memory), giving it a temporary address, and clicking an invisible link to it. The address is released a second later.

@@ importFile
**Restore from backup.** `importFile` is a hidden file picker; the visible button opens it.

@@ "importFile.addEventListener('change', async () => {"
When a file is chosen, it's read and parsed. It accepts either a backup file (with `entries`) or a bare object of days. It counts the keys that look like dates (`/^\d{4}-\d{2}-\d{2}$/`: four digits, dash, two, dash, two) and asks: *Restore 12 day(s) from this backup? Days in the backup will replace the same days on this phone.*

Restoring **merges**: each day in the file replaces that day on the phone, and days only on the phone are kept. Keys that aren't dates are ignored. Anything that isn't valid JSON, or isn't an object, shows "That file is not a valid backup" and changes nothing.

Clearing the picker afterwards (`importFile.value = ''`) lets the same file be chosen again; see the [review list](#/issues) for the one path that skips it.

@@ "document.getElementById('clearBtn').addEventListener('click'"
**Delete all check-ins** asks first, then empties `data`, saves, and redraws the form. The PIN stays as it was.
