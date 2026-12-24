---
title: VS Code settings
summary: Format on save, a ruler at 120, and the generated files opened read-only.
---
@@ ^
Saving a `.js` or `.css` file formats it with Prettier. A faint line at column 120 matches Prettier's width. `index.html`, the compendium's page and `CODEMAP.md` open **read-only**, as a reminder they're generated, and the built files are left out of searches so a search finds each thing once, in `src/`. The page template is treated as HTML, and ESLint uses its newer settings format. Comment headers show in the minimap.
