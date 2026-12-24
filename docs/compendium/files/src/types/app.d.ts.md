---
title: The shape of the saved data
summary: Describes one day's check-in and the PIN setting, for autocomplete in VS Code.
---
@@ ^
TypeScript's way of describing data, used here only so VS Code can suggest names and show what a value holds when you hover over it. The build ignores it and the app never loads it.

**`Pair`** is one answer from each of you (`him`, `her`); for the ratings, a number. **`Entry`** is one day: a field per step, as listed in [[saved-data|What's saved]], plus `updated`. **`CheckIns`** is all of them by day key, the type of `data`. **`PinConfig`** is the PIN setting: salt, hash and how long before it locks again.
