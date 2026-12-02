# Trip Flow Experiments

A fork of the Trip Flow Prototype (artifact Version 40, built on PRD v51), made 2026-12-02 for experiments. Nothing changed here is in the PRD, and the main prototype is not touched.

- Sources: `src/` (core.js, cases.js, the CSS files, build.py, the browser checks test*.js).
- Build: `python3 src/build.py index.html`. It writes one self-contained page.
- Checks: serve the folder with `python3 -m http.server`, open `index.html`, and run each `src/test*.js` in the browser console with `eval(await fetch('/src/test.js').then(r => r.text()))`. `test.js` takes about a minute: start it without awaiting and read the result later.
- Differences from the main prototype so far: the title "Trip Flow Experiments" and the note at the top of the cases pane.
