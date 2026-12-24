---
title: The build and the tools
summary: The commands that build the page, check it, test it in a browser, and release it.
---
Edit files in `src/`, never `index.html`: the build writes it, and the GitHub check fails if the two disagree.

| Command | What it does | File |
|---|---|---|
| `node tools/build.mjs` | Joins `src/` into `index.html`, minified (spaces and comments removed, names kept) | [[tools/build.mjs]] |
| `node tools/build.mjs --dev` | The same, unminified, for debugging in the browser | |
| `node tools/build.mjs --copies` | Also writes `dist/CoupleCheckIn.html`, which opens straight from the phone's files | |
| `node tools/version.mjs` | Raises the version in `sw.js` and rebuilds | [[tools/version.mjs]] |
| `node tools/codemap.mjs` | Rewrites CODEMAP.md and the linter's list of names | [[tools/codemap.mjs]] |
| `npx eslint src/js` | Catches misspelled names, duplicate keys and the like | [[eslint.config.mjs]] |
| `node tools/smoke.mjs` | Uses the app in a real browser at three widths, light and dark | [[tools/smoke.mjs]] |
| `node tools/compendium.mjs` | Rebuilds this book; `--status` lists what needs explaining | [[tools/compendium.mjs]] |

In VS Code, **Ctrl+Shift+B** builds, and **Terminal › Run Task** has the rest.

## Proving the restructure changed nothing

When the single file was split into these, the original script and stylesheet and the new built ones were each minified the same way and compared: they matched exactly, and so did the HTML around them. Minifying strips comments and formatting, so what's left is what the browser actually runs. The released app (v3) was the same program as v2, with only the version changed.

## Releasing

1. Edit `src/`.
2. `node tools/version.mjs`.
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/smoke.mjs`, and look at the screenshots.
4. `node tools/compendium.mjs --status`: re-read and update any explanation whose code changed.
5. Add a line to `CHANGELOG.md`, commit and push. GitHub runs the same checks ([[.github/workflows/check.yml]]).

## The version

The version lives in one place, `VERSION = 'checkin-v4'` in [[sw.js]]. A new number gives the service worker a new cache, which is how phones know to fetch the new page.
