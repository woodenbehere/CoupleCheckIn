---
title: Bumping the version
summary: One command to raise the version in sw.js and rebuild.
---
@@ ^
Reads the current version from [[sw.js]] (such as `checkin-v4`), raises it by one (or to the number given, which must be higher), writes it back, and runs the build. A new version name gives the service worker a new cache, which is how phones learn there's an update.
