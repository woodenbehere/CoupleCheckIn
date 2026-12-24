---
title: Backups, midnight and working offline
summary: Keeping the history safe in a file, what happens at midnight, and how the app opens with no signal.
---
## Backups

All the check-ins live in the phone's browser, and only there. Clearing the browser's data, uninstalling, or changing phones loses them, unless there's a backup.

!shot 390-light-6-more | The More tab

**Download backup** ([[app/0500-backup.js]]) saves every check-in to one JSON file, dated in its name. **Restore from backup** reads such a file back, after asking how many days it will restore. Restoring **merges**: days in the file replace the same days on the phone, and days only on the phone stay. Only keys that look like dates are taken:

```try
id: backup-keys
title: Which entries a restore takes
kind: rules
ideas: Loosen the pattern to `/^\d{4}-\d{1,2}-\d{1,2}$/` and see 2026-1-5 accepted (it would never match a day the app writes) | Add a key with spaces: `' 2026-12-24'`
---
const keys = ['2026-12-24', '2026-1-5', '2026-12-24x', 'app', 'version', '20261224', '2026-13-40'];
table(keys.map(k => [k, /^\d{4}-\d{2}-\d{2}$/.test(k) ? 'restored' : 'ignored']), ['Key in the file', '']);
print('2026-13-40 passes: the pattern checks the shape, not that the date exists. It would sit unseen, since no calendar day has that key.');
```

The PIN isn't in a backup, so a restore never brings a lock with it. The file isn't protected either: keep it somewhere private.

**Delete all check-ins** asks first, then empties everything. The PIN stays.

## Midnight

If the app is left open over midnight with yesterday's form showing, [[app/0520-midnight-rollover.js]] moves it to the new day within a minute, so the morning's first answer doesn't go into yesterday.

## Working offline

The **service worker** ([[sw.js]]) keeps a copy of the page, the manifest and the icons on the phone. When the app opens:

- with a signal, it fetches the page fresh (so an update shows at once) and keeps the new copy;
- with no signal, it uses the kept copy, and the app works as usual, since everything it needs is on the phone.

Each version has its own cache, named by `VERSION`; installing a new one deletes the old caches. This book, in `compendium/`, has its own service worker, and the app's leaves it alone.

## Installing

[[manifest.json]] gives the phone the name (**Check-In** under the icon), the plum colour and the icons, including one with a margin Android can crop to its own shape. On iPhone, Safari's Share › Add to Home Screen; on Android, Chrome's ⋮ › Install app.
