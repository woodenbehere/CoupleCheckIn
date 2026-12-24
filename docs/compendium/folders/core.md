---
title: Core
summary: Saved check-ins, dates, and reading and writing answers.
---
The foundations every other file uses. The chapters [[saved-data|What's saved]] and [[days-and-dates|Days and dates]] explain the ideas.

| File | What it does |
|---|---|
| [[core/0100-storage.js]] | loads `data` from the phone and holds [[saveAll]] |
| [[core/0110-dates.js]] | day keys like `2026-12-24`, and [[addDays]] |
| [[core/0120-entry-helpers.js]] | [[get]] and [[set]] by path, and a day's [[status]] |
