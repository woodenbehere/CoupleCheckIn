# Daily Couples Check-In — working notes

The app's source is `src/` (see CODEMAP.md). `index.html` is built from it; **never edit index.html by hand** — a hand edit is overwritten by the next build, and CI fails while index.html and src/ disagree.

The script files run in number order in one shared scope. `src/index.template.html` wraps them in `(() => { … })();`, exactly as the original single script was wrapped, so keep that wrapper.

## Releasing a change

1. Edit `src/`. New files: `src/js/<folder>/NNNN-name.js`, numbered to run in the right place, starting with a one-line `/* title */` comment.
2. `node tools/version.mjs` bumps `VERSION` in `sw.js` (the only place the version lives) and rebuilds.
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/build.mjs --check`, `node tools/smoke.mjs` (all must pass), then look at the screenshots in `smoke-out/`.
4. Add a section to `CHANGELOG.md`.
5. Commit and push to `main`. CI runs the build check, lint and the smoke test.
6. `node tools/build.mjs --copies` writes the standalone copy to `dist/` for JD. The app holds no history in its code and the PIN is optional, so there is no separate blank copy.

Saved data must never break: check-ins are in localStorage `dailyCouplesCheckin.v1` (shape in `src/types/app.d.ts`), the PIN in `dailyCouplesCheckin.pin`. Smoke tests and screenshots use made-up sample entries only.
