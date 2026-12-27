# Changes

Newest first. Each version matches the cache name in sw.js.

## v5 — 2026-12-27

- An update to this app no longer clears the other Parden apps' offline copies. All the apps share one address (woodenbehere.github.io) and so one set of caches; the service worker now clears only this app's own old caches.

## v4 — 2026-12-24

- The **Code Compendium** (`compendium/`): every line of the app explained, in 6 parts and 15 chapters, with 12 live examples you can edit and run, screenshots made with made-up sample entries, search, and a review list of 13 things that could be better (none changed yet). It installs as its own app, with a CC seal on the hearts.
- The app's service worker leaves the compendium to its own service worker. The built app is otherwise unchanged.

## v3 — 2026-12-24

- The code is now organised for VS Code: 22 script files and 8 style files in `src/`, built into `index.html` by `tools/build.mjs`, with a code map, lint, a smoke test at three widths in light and dark, and a GitHub check on every push.
- The built app is the same program as v2: the script, stylesheet and page were compared after minifying and match exactly. Only the version changed.

## v2 — 2026-11-22

- A 4-digit PIN lock: set it on the More tab; the app asks for it when it opens and again after you leave it (right away, or after 1, 5 or 15 minutes). Change or turn it off with the current PIN; a short wait after 5 wrong tries; Forgot PIN resets the app.

## v1 — 2026-11-22

- The Daily Couples Check-In: eight steps with Him and Her answers and 1–10 ratings, saved as you type; a calendar of finished and started days with streaks; tap a day to review it and edit it; download and restore a backup.
