---
title: jsconfig.json
summary: Tells VS Code which files make up the app, so autocomplete and go-to-definition work across them.
---
@@ ^
VS Code treats every file in `src/js` and the types in `src/types` as one project, so hovering over `data` in any file shows its shape, and F12 on a function jumps to it in whichever file defines it. The built `index.html`, the compendium and the tools are left out. `checkJs` is off: VS Code helps but doesn't underline type mismatches.
