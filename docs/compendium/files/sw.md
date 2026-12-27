---
title: The service worker
summary: Makes the app open with no signal, and picks up a new version when there is one.
---
A service worker is a small script the browser keeps beside the app. It sits between the page and the internet, and can answer requests from its own cache. See [[backup-and-offline|Backups, midnight and working offline]].

@@ ^
**`VERSION`** names the cache, and is the one place the app's version is written ([[tools/version.mjs]] raises it). **`ASSETS`** are the files kept for offline use: the page, the manifest and the icons.

@@ "self.addEventListener('install'"
**Installing** a new version downloads every asset into a cache named for it, and takes over at once (`skipWaiting`) rather than waiting for every copy of the app to close.

@@ "self.addEventListener('activate'"
**Activate**: delete this app's own older caches (names starting `checkin-v`, checked by **`OWN_CACHE`**), and take charge of open pages straight away (`clients.claim`). All the Parden Web Apps share one address, `woodenbehere.github.io`, and so one set of caches; clearing only its own means an update to this app no longer deletes the other apps' offline copies, or the Code Compendium's.

@@ "self.addEventListener('fetch'"
**Answering requests:**

- Only this site's own `GET` requests; anything else goes to the internet untouched.
- The **Code Compendium** in `compendium/` has its own service worker, so its requests are left alone.
- **The page** is fetched fresh when there's a signal (so a new version shows on the next open), and the fresh copy is saved for later; with no signal, the saved copy is used.
- **Everything else** (icons, the manifest) comes from the cache if it's there.
