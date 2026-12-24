---
title: The look
summary: The plum palette, cards on a warm page, a layout that fits any phone, and how the stylesheets are ordered.
---
The app is calm on purpose: a warm off-white page, white cards, plum for anything that's yours to tap or that you've chosen, and green only for **finished**.

| | Colour | |
|---|---|---|
| plum | #7a3b52 | header, buttons, chosen ratings, Him/Her, the lock screen |
| pale plum | #f3e7ec | the ground rules, started days |
| green | #3f7d58 | finished days, the finished card |
| page / cards | #faf7f5 / #fff | |

They're CSS variables at the top of [[src/css/0020-theme-and-page.css]]; change one there and it changes everywhere. There's no dark version: the app looks the same with the phone in dark mode.

## Fitting every phone

- The content is centred and stops at 680 pixels wide, so an unfolded phone or tablet shows the same column with space either side, not stretched boxes.

!shot 884-light-3-calendar | The calendar on an unfolded Samsung (884 pixels)

- The rating buttons and calendar days are **grids of equal columns**, so they shrink to fit a folded phone (344 pixels) without wrapping.
- The header sticks to the top and the tab bar to the bottom. Both pad themselves with `env(safe-area-inset-…)`, the space the phone reserves for a notch or home bar.
- Rows of buttons wrap onto a second line when there isn't room.

## Order matters

The eight stylesheets ([[css]]) are joined in number order into one. When two rules set the same thing, the more specific one wins (`.cal-day.selected`, two classes, beats `.cal-day`, one, which is how the selected day's ring replaces the faint shadow every day has); when they're equally specific, the later one wins. So splitting the stylesheet kept every rule in its original order, and a rule shouldn't be moved to another file without checking what comes after it.
