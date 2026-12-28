# Features

Specified for the single-file app. The implementation arrives when the owner replaces `index.html`. Do not rebuild these unless a pending item says to change them.

- Card types: CNIC, Driving Licence, Vehicle Card, Student Card, Employee Card, or a custom name
- Front and back images by file picker, drag and drop, or paste, with an Include checkbox for each side
- Fill, fit, zoom, rotate, drag to pan, swap sides
- Multiple copies, automatic fit per page, custom card size, columns, spacing, and alignment
- Front and back on the same page, or on separate mirrored pages for double-sided printing
- Paper sizes: A4, Letter, Legal, A3, A5, and custom, in portrait or landscape
- Margin presets (Minimal, Narrow, Normal, Moderate, Wide) and units in mm, cm, or inch
- Border styles, thickness, corners, border color, and page color
- Black and white, side labels, cut marks, 50 mm check line, watermark
- Print, PDF export, and 300 DPI PNG export
- Settings export, import, and copy as JSON
- Layout calculated in millimetres; default card 85.6 × 54 mm
- Preview, print, PNG, and PDF share one `draw` path
- Card images stay in the browser and are never uploaded
- Keyboard shortcuts for print, export, paste, tabs, zoom, and page changes

## Project scaffold

- `doc/todo.pending.md`, `doc/features.md`, and `doc/deferred.md` for agent handoff
- `AGENTS.md` plus Cursor rules and git-safety hooks
- `main` for production (GitHub Pages) and `development` for daily work
- Playwright smoke test for the temporary page; print cases gated until the real app is in place
