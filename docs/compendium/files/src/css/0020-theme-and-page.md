---
title: Colours and the page
summary: The colour palette, the page, the sticky header and the tabs' sections.
---
@@ ^
**The palette**, as CSS variables every other stylesheet uses:

| Variable | Colour | Used for |
|---|---|---|
| `--plum` | #7a3b52 | header, chosen ratings, buttons, names, lock screen |
| `--plum-dark` | #5e2c3f | "Ground rules:", the selected day's ring |
| `--plum-soft` | #f3e7ec | ground rules box, started days |
| `--done` / `--done-soft` | #3f7d58 / #dcefe3 | finished days, the finished card |
| `--bg`, `--card` | #faf7f5, #fff | page, cards |
| `--ink`, `--muted`, `--line` | #222, #666, #ddd | text, hints, borders |

There's only this one, light palette; the app doesn't change for a phone in dark mode (see the [review list](#/issues)).

@@ "* {"
`box-sizing: border-box` makes widths include padding and border, so a box set to 100% wide stays 100% wide. The page's font is the phone's own system font. The bottom padding leaves room for the tab bar, plus the phone's bottom safe area.

@@ "header.top {"
**The header**: plum, `position: sticky` so it stays at the top while scrolling, with extra top padding under a notch.

@@ "main {"
**The content** is centred and no wider than 680 pixels, so on an unfolded phone or tablet the boxes don't stretch to awkward widths. Each tab's section is hidden until it's `.active` ([[show]]).
