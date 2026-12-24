---
title: Start-up
summary: The last lines to run: fill today's form, ask for the PIN if there is one, and register the service worker.
---
Every other file has only defined things and wired buttons. These lines are last because they use all of it.

@@ ^
**Today's form** is filled with [[loadForm]].

@@ "if (pinCfg()) openPad('unlock', { title: 'Enter PIN' });"
**The PIN.** If one is set, the unlock pad opens. The content has been hidden since before the page first appeared, by the small script in the page's `<head>` ([[src/index.template.html]]) that adds `locked` as soon as it sees a PIN is saved; without that, the answers could flash on screen for a moment while the rest loaded. With no PIN, the content is shown.

@@ "if ('serviceWorker' in navigator) {"
**The service worker** ([[sw.js]]) is registered once the page has finished loading, so it doesn't slow the first screen. It's what makes the app open with no signal. Any failure (an old browser, a page opened from a file) is ignored: the app works without it, just not offline.
