---
title: The project folder
summary: The page template, the service worker, the manifest, the tools, and the settings files.
---
Everything around the app's own code. See [[code-layout|How the code is laid out]] and [[build-and-tools|The build and the tools]].

- **The app's shell**: [[src/index.template.html]] (the page and all its words), [[sw.js]] (offline), [[manifest.json]] (installing), [[src/types/app.d.ts]] (the shape of the saved data).
- **Tools**: [[tools/build.mjs]], [[tools/version.mjs]], [[tools/codemap.mjs]], [[tools/smoke.mjs]], and the four that build this book.
- **Settings**: linting, formatting, VS Code, and the GitHub check.
