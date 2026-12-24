---
title: The build
summary: Joins src/ into index.html, minified, and writes the standalone copy.
---
See [[build-and-tools|The build and the tools]].

@@ ^
The comment lists what goes in and how to run it: plain, `--dev` (unminified), `--check` (for CI), `--copies` (the standalone file), `--out=FILE`.

@@ "export function numbered("
**`numbered(dir, ext)`**: every `NNNN-name` file under a folder and its subfolders, sorted by number. Two files with the same number would make the order ambiguous, so that's an error. **`jsFiles`** and **`cssFiles`** use it.

@@ "export function version("
**`version()`** reads the version from `VERSION = "checkin-vN"` in [[sw.js]]. **`sources()`** reads the template, joins the stylesheets and the scripts, and puts the version in wherever `@@VERSION@@` appears (this app doesn't show its version on the page yet).

@@ "async function esbuild()"
**Minifying.** `esbuild()` finds the esbuild package. **`minify(js, css)`** removes spaces, line breaks and comments, and shortens syntax, but keeps every name, so the console can still reach the app's functions. The script is wrapped in an arrow function only while esbuild works on it (so it's treated as one block) and unwrapped afterwards; the page template then wraps it again for real (see [[src/index.template.html]]). A space Prettier adds after a custom property's colon (`--bg: #fff`) means nothing, and is dropped. Without esbuild, it writes the page unminified rather than failing.

@@ "export const page ="
**`page(S, js, css)`**: the template with the stylesheet and script put in.

@@ "function standalone("
**The standalone copy**: the manifest link removed (a file opened from the phone's storage can't be installed), and each icon put inside the page as `data:` text so it needs no other files. Other apps also make a "blank" copy with the PIN switched off; this one needs none, because the PIN is optional and the code holds no history.

@@ "async function main("
**`main()`**: with `--check`, builds in memory and compares with `index.html` (accepting either the minified or the `--dev` form), exiting with an error if they differ. Otherwise writes `index.html`, and with `--copies` also `dist/CoupleCheckIn.html`.
