---
title: The PIN lock card
summary: The More tab's PIN card: set, change, turn off, lock now, and how soon it locks again.
shots: 390-light-6-more
---
@@ ^
**`lockAfterSel`**: the **Lock again after leaving the app for** menu. Its values are milliseconds: 0, 60000 (1 minute), 300000 (5) and 900000 (15).

@@ renderPinSettings
**`renderPinSettings()`** shows the card for the current state. With no PIN: "Off…" and **Set a PIN**. With one: "On…", the menu set to the saved choice, and **Lock now**, **Change PIN** and **Turn off PIN**.

@@ ".getElementById('setPinBtn')"
**Set a PIN** opens the pad to choose one ([[openPad]] in `new1`).

@@ ".getElementById('changePinBtn')"
**Change PIN** first asks for the current PIN (`verify`), then, if it's right, opens the pad to choose a new one.

@@ "document.getElementById('removePinBtn').addEventListener('cl"
**Turn off PIN** asks for the current PIN, then removes it. The check-ins aren't touched.

@@ "document.getElementById('lockNowBtn').addEventListener('clic"
**Lock now** calls [[lockNow]].

@@ "lockAfterSel.addEventListener('change', () => {"
Changing the menu saves the new delay into the PIN setting at once.

@@ "renderPinSettings();"
The card is drawn once at start-up.
