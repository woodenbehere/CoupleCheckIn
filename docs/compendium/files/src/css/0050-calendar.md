---
title: The calendar's grid
summary: Seven columns of square day buttons, coloured by status, and the legend.
shots: 390-light-3-calendar
---
@@ ^
**The month heading** between its arrows.

@@ ".cal-grid {"
**The grid**: seven equal columns, with the weekday names in small grey bold across the top.

@@ ".cal-day {"
**A day**: a square (`aspect-ratio: 1 / 1`), white, rounded.

@@ ".cal-day.blank {"
How each kind of day looks:

- **blank** (before the 1st): invisible.
- **future**: grey number, can't be tapped.
- **partial** (started): pale plum.
- **complete** (finished): green with a bold white number.
- **today**: a 2-pixel plum outline drawn inside the square, so it doesn't overlap its neighbours. It combines with the colours: a finished today is green with a plum edge.
- **selected**: a 3-pixel dark plum ring, from a `box-shadow`, which replaces the faint shadow every day has.

@@ ".legend {"
**The legend** under the grid: a small square before each word, coloured from the `--c` value set on it in the page.
