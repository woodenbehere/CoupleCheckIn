Found by hand while writing this book. Each says where to look and what could be done. Nothing here has been changed yet.

## [medium] [Data safety] Two open copies of the app can undo each other's changes
Every save writes the app's whole in-memory copy of `data` over what's stored ([[saveAll]]), including the automatic save when a page is hidden or closed ([[checkin/0310-load-and-save.js]]). With the app open in two tabs, or in the browser and as the installed app at once, the one closed last overwrites anything the other saved, including a whole restore from backup.

**Fix:** listen for the `storage` event (fired in other tabs when storage changes) and reload `data` from storage there, or re-read storage and merge just the open day before each save.

## [medium] [Data safety] Forgot PIN shows while checking the PIN for Change or Turn off
[[openPad]] shows **Forgot PIN?** in `verify` mode as well as `unlock`. Someone who has just opened the app with the PIN, and taps it by mistake while changing the PIN, is two confirmations away from deleting every check-in ([[app/0650-forgot-pin.js]]). In `verify` it isn't needed: the app is already open, and Cancel is there.

**Fix:** show Forgot PIN only in `unlock` mode: `forgotBtn.hidden = m !== 'unlock';`.

## [low] [Data safety] No reminder to back up
The only copy of the history is in the phone's browser. Nothing prompts a backup, so it's easy to have none when a phone is replaced or the browser's data is cleared.

**Fix:** remember the date of the last download, and after a few weeks of check-ins show a small "Back up your check-ins" note on the Calendar tab, as Rose Garden of Mary does.

## [low] [Correctness] Cancelling a restore stops the same file being picked again
In [[app/0500-backup.js]], if the "Restore N day(s)?" question is answered **Cancel**, the handler returns before `importFile.value = ''`. Picking the same file again then doesn't fire `change`, and nothing happens.

**Fix:** clear the picker in a `finally` block, or before the `confirm`.

## [low] [Correctness] A restore takes each day as it is, unchecked
Restore checks that keys look like dates, but not that each day is an object, or that a key is a real date (`2026-13-40` passes). A hand-edited or damaged file could put a number or text where a day should be; the app copes with most of it, but the day would show oddly.

**Fix:** keep only values that are plain objects, and keys where `keyOf(fromKey(k)) === k`.

## [low] [Correctness] The calendar doesn't follow the date while the app stays open
[[calendar/0410-month-grid.js]] sets the month shown (`calY`, `calM`) once, when the app starts. Left open across the end of a month, the Calendar tab still opens on the old month, and today has to be reached with ›. [[app/0520-midnight-rollover.js]] moves the form, but not the calendar.

**Fix:** in the midnight check, also move `calY`/`calM` to the new month if it was showing the old current month, and redraw the calendar if it's open.

## [low] [Wording] The finished message speaks of today's streak when finishing a past day
Ticking **We finished** on a past day shows "Check-in done — N days in a row" from [[streakMessage]], which counts back from today, not from the day just finished.

**Fix:** when `current` isn't today, show "Day finished" instead.

## [low] [Wording] The review shows "Day –/10 · Connected –/10" when nothing was rated
[[renderReview]] always writes the Temperature lines; on a day with no ratings both read "Day –/10 · Connected –/10" for each of you.

**Fix:** show a grey dash, like any other missing answer, when neither rating is set.

## [low] [Look] No dark mode
The palette in [[src/css/0020-theme-and-page.css]] is light only; with the phone in dark mode, the app stays bright, which is glaring for an evening routine.

**Fix:** add a `@media (prefers-color-scheme: dark)` block that redefines the colour variables (and the few fixed `#fff` backgrounds in the buttons, boxes and tab bar).

## [low] [Release] The version isn't shown anywhere in the app
The other Parden apps show their version in the footer, and the release routine expects it. Here it exists only in [[sw.js]], so there's no way to tell on a phone which version is running. The tools' comments ([[tools/version.mjs]], [[tools/build.mjs]]) say it goes into the footer, which isn't true for this app yet.

**Fix:** add `<span>v@@VERSION@@</span>` to the footer in [[src/index.template.html]]; the build already fills it in.

## [low] [Language] Month and weekday names are English; other dates follow the phone
[[MONTHS]] and [[DOW]] are English, while the date bar and the review use the phone's language (`toLocaleDateString(undefined, …)`). On a phone set to Spanish, the calendar would say "December" over "jueves, 24 de diciembre".

**Fix:** make both from `toLocaleDateString` too (`{ month: 'long' }`, `{ weekday: 'short' }`), or fix every date to `'en-US'`.

## [low] [Accessibility] The Him and Her labels aren't tied to their boxes
In [[src/index.template.html]], each `<label class="who">` sits next to its box without `for`, so a screen reader announces each box only as "text field", with no name.

**Fix:** give each box an `id` and each label a matching `for`, or put the box inside its label.

## [low] [Tidiness] Two styles in odd places
`select.inline` (the More tab's menu) is in the lock screen's stylesheet, [[src/css/0010-pin-lock.css]], and `.settle p` in [[src/css/0040-check-in-steps.css]] styles a paragraph the page doesn't have. The review card also builds two headings with inline `style=` attributes in [[renderReview]], rather than classes.

**Fix:** move `select.inline` to the buttons stylesheet, delete `.settle p`, and give the review's date heading and its Finished/started marks classes.
