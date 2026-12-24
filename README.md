# Daily Couples Check-In

A 10–15 minute daily check-in for a couple, on one phone: eight short steps (settle in, appreciation, temperature, highs and lows, one small need, clear the air, look ahead, close) with a place for each of you to answer. A calendar shows which days you finished, your streak, and lets you open any past day to read or edit it. Everything stays on the phone. It works offline, installs to the home screen, and can be locked with a 4-digit PIN.

Use it: https://woodenbehere.github.io/couplecheckin/

Parden Web Apps

**Code Compendium:** https://woodenbehere.github.io/couplecheckin/compendium/ explains every line of the code, with live examples you can edit and run. It installs as its own app (the hearts with a CC seal).

## Working on the code

The app is one page, `index.html`, but that file is **built** from the sources in `src/`. Edit `src/`, never `index.html`.

```
src/
  index.template.html      the page: head and all the markup
  css/NNNN-name.css        the styles, one file per part of the page
  js/core/                 saved check-ins, dates, reading and writing answers
  js/ui/                   switching tabs, the pop-up message
  js/checkin/              the daily form: which day is open, rating buttons, saving as you type, day arrows
  js/calendar/             streaks, the month grid, reviewing a past day
  js/app/                  backup, midnight rollover, PIN lock, start-up
  types/app.d.ts           the shape of the saved data, for autocomplete
tools/                     build, code map, version bump, smoke test
CODEMAP.md                 every file and every function, with links (generated)
compendium/                the Code Compendium app (built; its data is generated)
docs/compendium/           the compendium's chapters and explanations (written by hand)
```

The script files all run in order of their numbers, in one shared scope, exactly as if they were one script; the page wraps that script in one function, `(() => { … })();`, as the original did, so none of its names leak into the page. A function in `calendar/` can call one in `checkin/` with no imports. Numbers go up in tens, so a new file can slot in between two others.

**[CODEMAP.md](CODEMAP.md)** lists every file and every top-level name with a link to its line. In VS Code, Ctrl+P and a file name, or Ctrl+Shift+O and a function name, gets you anywhere fast.

### In VS Code

Open the folder and accept the recommended extensions (Prettier and ESLint). Then:

- **Ctrl+Shift+B** builds `index.html`.
- **Terminal › Run Task** has the rest: unminified build for debugging, the standalone copy, lint, code map, and a local server.
- Saving a `.js` or `.css` file formats it with Prettier.
- `index.html` and `CODEMAP.md` open read-only, as a reminder that they're generated.

### Commands

| Command | What it does |
|---|---|
| `node tools/build.mjs` | Build `index.html` (minified, names kept) |
| `node tools/build.mjs --dev` | Build it unminified, easier to debug in the browser |
| `node tools/build.mjs --copies` | Also write `dist/CoupleCheckIn.html` (standalone, opens from the phone's files) |
| `node tools/version.mjs` | Bump the version in `sw.js` and rebuild |
| `node tools/codemap.mjs` | Refresh CODEMAP.md and the linter's list of names |
| `npx eslint src/js` | Lint: undefined names, duplicate keys and the like |
| `node tools/compendium.mjs` | Rebuild the Code Compendium (`--status` lists what needs explaining, `--check` for CI) |
| `node tools/smoke.mjs` | Open the app at 344, 390 and 884 px in light and dark, fill in a day, seed made-up history, check the calendar, edit a past day, set and use a PIN |

### Releasing a change

1. Edit `src/`.
2. `node tools/version.mjs` (bumps `sw.js` and rebuilds).
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/smoke.mjs`, and look at the screenshots in `smoke-out/`.
4. Update the compendium: `node tools/compendium.mjs --status` lists explanations to review; see CLAUDE.md.
5. Add a section to `CHANGELOG.md`, commit and push. GitHub runs the same checks on every push.

### Where to change things

- **The steps' wording and hints:** the markup in `src/index.template.html` (the `#view-checkin` section).
- **The rating rows:** `ratingDefs` in `src/js/checkin/0300-form-state-and-ratings.js`.
- **What a day's review shows:** `renderReview` in `src/js/calendar/0420-day-review.js`.
- **Streak rules:** `streaks` in `src/js/calendar/0400-streaks.js`.
- **PIN length and lockout:** `PIN_LEN` in `src/js/app/0600-pin-storage.js`, the wait in `src/js/app/0640-pin-entry.js`.
- **Colours:** the `:root` block in `src/css/0020-theme-and-page.css`.
