---
title: The pop-up message
summary: The short message that appears above the tabs for a couple of seconds.
---
@@ ^
**`toast(msg)`** shows a short message ("PIN set", "Check-in done — 3 days in a row") in the dark rounded box above the tab bar. It fades in, stays 2.2 seconds, and fades out; the fade is the `opacity` transition in [[src/css/0080-footer-and-toast.css]].

A new message replaces the old one and restarts the 2.2 seconds (`clearTimeout`), so two quick messages don't cut each other short. The box ignores taps (`pointer-events: none`), so it never blocks a button under it.

It's numbered 0510, among the `app` files, but it's in the `ui` folder by what it is. Functions can be used before the line that defines them, so [[saveAll]] can call it from the first file.
