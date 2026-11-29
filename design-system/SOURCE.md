# Source

This folder is a copy of the Truemeds Design System (built on SALT) kept inside the pm-agent repo so every session can read it.

- Upstream: https://github.com/apurvashetty-tm/pm-agent/tree/main/design-system
- Copied from commit `b9a552afb0b04d8deb1968d0ba3aa4362ed1145c` (2026-11-01, "Merge pull request #21 from apurvashetty-tm/project/truemeds-doctor-portal-prototype")
- Owner of changes: Apurva. Do not edit anything here by hand. To refresh, re-copy the `design-system/` folder from upstream and update this file.
- Published copy: the "Truemeds Design System" Claude artifact, https://claude.ai/artifact/UVVHsnfEERVJ2GZ5yHXLQL

Read `RULES.md` first. Claude artifacts cannot load local files, so build them with `scripts/ds_bundle.py` (see CLAUDE.md, section "Design system").

## Local additions (Tejas's repo, 2026-11-29)

This copy has additions that are NOT in Apurva's upstream design system. The PM chose to keep them in this repo only, without sending them upstream. They are all marked `[PROPOSED]` in `beyond-salt.md` (section "Added 2026-11-29 for the Trip Flow design") and rendered in `preview.html`, section "Trip Flow additions".

| Where | What |
|---|---|
| `src/components.css` (end of file) | `.tm-tag--outline`, tag icons, `.tm-tile`, `.tm-card-list` and `.tm-item`, `.tm-title-row`, `.tm-state`, `.tm-spinner--brand`, `.tm-scroll-quiet`, `.tm-swipe` |
| `icons/icons.txt` | `snowflake` (Tabler 3.49.0, the version the existing icons came from; no existing icon changed) |
| Generated, rebuilt with the above | `truemeds.css`, `icons/icons.js`, `native/` (build date and the icon), `preview.html`, `src/preview.template.html` |

Nothing existing was changed. The additions were applied from `archives/in-house-dms/reviews/design-system-trip-flow-additions.patch`.

**When you refresh from upstream** (re-copying the folder), these additions are overwritten. Re-apply them with `git apply archives/in-house-dms/reviews/design-system-trip-flow-additions.patch` (it applies to commit `b9a552a`; if upstream has moved, redo the steps in the README: add the CSS block, add `snowflake` to `icons/icons.txt`, run `node scripts/build-icons.mjs` with Tabler 3.49.0 and `python3 scripts/build.py`), or ask Apurva to take them in.
