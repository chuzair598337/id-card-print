# Pending

Highest priority first. When an item is done, remove it from this file and add it to `doc/features.md`.

## Phase 1 — Shop floor checks

These need a real printer. The browser checks for export, settings, and layout are already covered by `npm run test:e2e`.

1. Print one sheet at 100% / Actual size with margins None, then measure a card (default 85.6 × 54 mm).
2. Test double-sided alignment on plain paper.

Many printers cannot print to the paper edge. Keep margins at 5 mm or more for customer jobs.

## Phase 2 — Publish the real page

GitHub Pages still serves the last commit on `main`. The current app is on local `development` until that branch is merged and pushed.

1. After the shop checks pass, merge `development` into `main` and push `main`.
2. Open https://chuzair598337.github.io/id-card-print/ and repeat the print measurement.

## Phase 3 — Split the file (only when asked)

1. Split `index.html` into separate HTML, CSS, and JS files that GitHub Pages can serve with no build step.
2. Keep preview, print, PDF, and PNG on the same `draw` path.


## Some more improvements

* card layouts can be customize able with drag and drop if same page is selected as front and back option
user can change possitions of layout with drag and drop with customizations
* show tools like fill, fit, roatet, zoom etc only when user wants to edit any card image
* normally tools for page will be shown in right bar like Horizontal, vertical, front and back, spacing etc
and images section will only contain images and an upload button
* frequent used options need to be in right tool bar for both page or image and remaining will be in relevant place  either card layout or page layout.