---
title: A JavaScript primer
summary: The handful of JavaScript ideas this app uses, each shown with a line from its own code.
---
Enough JavaScript to read every file, using the app's own lines.

## Names: const, let, and functions

```js
const KEY = 'dailyCouplesCheckin.v1';   // const: never reassigned
let current = todayKey();               // let: changes (the open day)
function saveAll() { … }                // a named function
const pad = n => String(n).padStart(2, '0');   // an arrow function: takes n, gives back the text
```

An **arrow function** with one expression gives back that expression's value: `pad(7)` is `"07"`.

## Objects and paths

A day's check-in is an **object**, written in braces, holding named values, which can be objects too:

```js
{ appreciation: { him: 'Thanks for…', her: 'You fixed…' }, day: { him: 7, her: 6 }, closed: true }
```

`entry.day.him` reads 7. If `entry.day` doesn't exist, `entry.day.him` is an error; [[get]] avoids that by going one step at a time. `a ?? b` means "`a`, unless it's null or undefined, then `b`"; `a ??= b` sets `a` to `b` only if it's null or undefined, which is how [[set]] creates a missing step.

## Template text

Back-quoted text can hold values in `${…}`:

```js
`Check-in done — ${cur} days in a row`
```

## The page

`document.getElementById('dateLabel')` finds an element by its `id`. Setting `.textContent` puts plain text in it; `.innerHTML` puts HTML in it, which is why typed answers go through [[esc]] first. `classList.toggle('on', yes)` adds or removes a class, and the stylesheets decide what the class looks like.

## Events

Nothing in the app runs in a loop waiting for taps. Instead it asks to be told:

```js
document.getElementById('prevDay').addEventListener('click', () => { … });
```

The function runs each time **‹** is tapped. Other events: `input` (a box's text changed), `change` (a tick), `visibilitychange` (the app was hidden or shown), `keydown`.

## Timers

`setTimeout(f, 350)` runs `f` once, 350 milliseconds later; `clearTimeout` cancels it. That pair is how typing saves once at the end rather than on every letter ([[saving-as-you-type|Saving as you type]]). `setInterval(f, 60000)` runs `f` every minute ([[app/0520-midnight-rollover.js]]).

## try and catch

```js
try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
```

If anything in `try` fails, `catch` runs instead of the app stopping. The app uses it wherever the phone might refuse: reading storage, saving, damaged backup files.

## async and await

Some browser features answer later, like the PIN's hash. A function marked `async` can `await` such an answer, pausing just that function while the rest of the app carries on ([[hashPin]], [[press]]).
