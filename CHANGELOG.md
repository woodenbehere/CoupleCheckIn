# Changes

Newest first. Each version matches the cache name in sw.js.

## v3 — 2026-12-24

- The code is now organised for VS Code: 22 script files and 8 style files in `src/`, built into `index.html` by `tools/build.mjs`, with a code map, lint, a smoke test at three widths in light and dark, and a GitHub check on every push.
- The built app is the same program as v2: the script, stylesheet and page were compared after minifying and match exactly. Only the version changed.

## v2 — 2026-11-22

- A 4-digit PIN lock: set it on the More tab; the app asks for it when it opens and again after you leave it (right away, or after 1, 5 or 15 minutes). Change or turn it off with the current PIN; a short wait after 5 wrong tries; Forgot PIN resets the app.

## v1 — 2026-11-22

- The Daily Couples Check-In: eight steps with Him and Her answers and 1–10 ratings, saved as you type; a calendar of finished and started days with streaks; tap a day to review it and edit it; download and restore a backup.
