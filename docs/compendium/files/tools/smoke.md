---
title: The smoke test
summary: Opens the app in a real browser at three phone widths, light and dark, and uses it the way a couple would.
---
Run it with `node tools/smoke.mjs` before every release; GitHub runs it on every push. It fails on any script error or any step that doesn't do what it should. Its screenshots are the ones in this book.

@@ ^
It finds Playwright (a library for driving a browser) and Chrome, and makes the folder for screenshots.

@@ "const server = http.createServer"
**A tiny web server** for the project folder, so the page, its service worker and its manifest load the way they do on GitHub Pages rather than from a file.

@@ "const browser = await"
**For each width and theme**, a fresh browser with empty storage: 344 pixels (a folded Samsung), 390 (an iPhone) and 884 (an unfolded Samsung), each in light and dark. Script errors and console errors are collected; failed font or network requests are ignored, since the test machine may have no internet.

@@ "await ctx.addInitScript"
**Made-up sample history** (generic text only, never anyone's real answers): three weeks before today, with two days skipped and two started but not finished. It's put into storage before the app's own script runs. Writing it while the app is open wouldn't work: the app saves its own copy when the page is left ([[checkin/0310-load-and-save.js]]), which would overwrite it on reload.

@@ "const shot = async"
**Screenshots.** For full-page pictures the sticky header is made static first; otherwise it would be drawn partway down the image.

@@ "await step('opens unlocked on today'"
**The walk-through**, each step checked:

1. The app opens unlocked, on **Today**, with an empty form.
2. Fill in today: two appreciations, four ratings, a high, a low, a need, plans, both ticks. Check it was saved as a finished day with *my day* = 7.
3. The Calendar: the day streak must be 3 (today and the two finished days before it) and at least 17 check-ins.
4. Tap the day before yesterday: the review must open.
5. **Edit this day**: the form must show that day's answers; type an apology in "Clear the air".
6. The More tab.
7. Set the PIN `1234` (twice), check it's saved, tap **Lock now**: the pad must open.
8. Unlock with `1234`: the pad must close.

@@ "if (problems.length) {"
At the end, every problem is listed and the test fails, or it reports that all six runs passed.
