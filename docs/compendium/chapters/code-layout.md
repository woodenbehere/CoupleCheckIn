---
title: How the code is laid out
summary: Twenty-two small script files and eight stylesheets, joined into one page.
---
The app the phone loads is a single file, `index.html`, with its styles and script inside. That's easy to host and to open offline, but hard to read. So the code is kept in small files, each about one thing, and a build joins them ([[build-and-tools|The build and the tools]]).

```
src/
  index.template.html   the page: head, every word of the worksheet, the three tabs, the lock screen
  css/                  8 stylesheets, joined in number order
  js/core/              saved check-ins, dates, reading and writing answers
  js/ui/                the tabs, the pop-up message
  js/checkin/           the worksheet: the open day, rating buttons, saving, day arrows
  js/calendar/          streaks, the month grid, reviewing and editing a day
  js/app/               backup, midnight, the PIN lock, start-up
  types/app.d.ts        the shape of the saved data, for VS Code
sw.js, manifest.json    offline and installing
tools/                  the build, version, code map, smoke test, and this book's tools
```

## Numbers set the order

Every file starts with a number: `core/0100-storage.js`, `checkin/0310-load-and-save.js`. The build joins all the script files **in number order, across folders**, into one script. The numbers go up in tens in the order the code runs, so a new file can slot in between two others (`0315-…`).

All the files share **one scope**: a name defined at the top of any file can be used in any other, with no `import`. That's exactly how the original single script worked, which is why splitting it changed nothing. The page then wraps the joined script in one function, `(() => { … })();`, so none of the app's names leak out to the browser's global scope.

Order matters only for code that **runs** when the page loads. Defining a function doesn't run it, and a function can be used before the line that defines it. But a line like `let data = loadAll();` runs at once, so `loadAll` must exist by then. That's why start-up, which uses everything, is the last file: [[app/0680-start-up.js]].

## Which file runs when

| Numbers | Folder | What runs at load |
|---|---|---|
| 0100–0120 | [[core]] | load `data` |
| 0200 | [[ui]] | wire the tabs |
| 0300–0320 | [[checkin]] | build the rating buttons, wire the boxes and arrows |
| 0400–0420 | [[calendar]] | wire the month arrows and Edit this day |
| 0500–0520 | [[app]] | wire backup; start the midnight check (0510 is [[ui/0510-toast.js]]) |
| 0600–0680 | [[app]] | build the PIN pad, wire the PIN card; then start-up |

**[CODEMAP.md](https://github.com/woodenbehere/couplecheckin/blob/main/CODEMAP.md)** in the repo lists every file and every name, with links to their lines.
