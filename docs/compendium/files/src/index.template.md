---
title: The page
summary: The head, the three tabs' markup with every word of the worksheet, the tab bar, the lock screen, and where the code goes.
shots: 390-light-1-today-empty
---
The page the build fills in: the stylesheet goes where `/*@@CSS@@*/` is, and the script where `/*@@JS@@*/` is ([[tools/build.mjs]]). The worksheet's wording lives here, not in the script.

@@ ^
**The head.** The phone-friendly viewport (`viewport-fit=cover` lets the page reach under a notch; the CSS keeps content clear of it with `env(safe-area-inset-…)`), the title and description, the plum `theme-color` for the browser bar, the manifest for installing, the icons, and the settings iPhones read when it's added to the home screen.

@@ "<script>"
**Hiding before the first paint.** If a PIN is saved, this tiny script marks the page `locked` before anything is drawn, so the answers never flash on screen before the PIN pad covers them. It's in the head, before the body exists, on purpose. The main script, at the end of the page, would be too late.

@@ "<style>"
The stylesheet goes here.

@@ "<header class="top">"
**The header**: the app's name and its one-line promise, *10–15 minutes together, phones down, face to face*. It stays at the top while the page scrolls.

@@ "<section id="view-checkin" class="view active">"
**The Check-In tab**, the worksheet itself. The date bar with its arrows, the ground rules, then a card per step. Every box that saves has a `data-field` path saying where its answer goes ([[get]] and [[set]] read and write by it):

| Step | Boxes (`data-field`) |
|---|---|
| 1. Settle in | `settled` (a tick) |
| 2. Appreciation | `appreciation.him`, `appreciation.her` |
| 3. Temperature | the `#ratings` box, filled with buttons by [[checkin/0300-form-state-and-ratings.js]] |
| 4. Highs and lows | `high.him`, `low.him`, `high.her`, `low.her` |
| 5. One small need | `need.him`, `need.her` |
| 6. Clear the air | `repair.him`, `repair.her`, and `bigTopic` (one line, shared) |
| 7. Look ahead | `ahead.him`, `ahead.her`, and `plans` (shared) |
| 8. Close | `closed` (the tick that makes the day **finished**) |

To reword a step or a hint, change it here. To add a box, give it a new `data-field`; it will save itself with no other change, though the calendar's review ([[renderReview]]) won't show it until it's added there.

@@ "<section id="view-calendar" class="view">"
**The Calendar tab**: the three streak tiles, the month heading with its arrows, the empty grid that [[renderCalendar]] fills, the legend (its swatch colours are set right here, in `--c`), and the review card, hidden until a day is tapped.

@@ "<section id="view-more" class="view">"
**The More tab**: a note that answers stay on the phone, the PIN card ([[app/0670-pin-settings.js]]), backup and restore ([[app/0500-backup.js]]) with its hidden file picker, how to install on iPhone and Android, and **Delete all check-ins**.

@@ "<footer class="app-foot">"
**The footer**: Parden Web Apps, an email link (with the app's name filled in as the subject) and the Venmo link.

@@ "<nav class="tabs">"
**The tab bar**, fixed to the bottom. Each button's `data-view` names the tab it opens ([[show]]).

@@ "<div class="toast" id="toast"></div>"
**The pop-up message** box ([[toast]]), and **the lock screen**: the icon, the title, the message line, four dots, the empty pad that [[app/0610-pin-keypad.js]] fills, and the **Cancel** and **Forgot PIN?** links. It sits over everything when open.

@@ "(() => {"
**The script.** The build puts every script file, joined in number order, between `(() => {` and `})();`. That wraps the whole app in one function that runs at once, exactly as the original single-file app was written, so none of its names (`data`, `current`, `show`, …) become globals another script on the page could trip over.
