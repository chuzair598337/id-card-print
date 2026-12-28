# Pending

Highest priority first. When an item is done, remove it from this file and add it to `doc/features.md`.

## Phase 1 — Real app on the page

1. Replace the temporary `index.html` with the generated single-file app. Keep the file name `index.html`.
2. Confirm the Content-Security-Policy meta tag is still present and that card images are not uploaded.
3. Print one sheet at 100% / Actual size with margins None, then measure a card (default 85.6 × 54 mm).
4. Test double-sided alignment on plain paper.
5. Export a PDF and a 300 DPI PNG and open both.
6. Export settings JSON and import it again.
7. Try the page on a phone and a computer.

Many printers cannot print to the paper edge. Keep margins at 5 mm or more for customer jobs.

## Phase 2 — Live site

1. Confirm GitHub Pages is serving `main` from `/` at https://chuzair598337.github.io/id-card-print/
2. Open the live URL after the real `index.html` is on `main` and repeat the print measurement.

## Phase 3 — End-to-end tests against the real page

`tests/e2e/print-sheet.spec.js` is skipped while `index.html` is the placeholder. After Phase 1, remove the skip and make these pass:

1. Page shows Images, Setup, Style, and Settings.
2. Content-Security-Policy meta tag is present.
3. Paper size or card size changes update the preview in millimetres.
4. Front and back can be included or left off, and swap sides works.
5. Settings JSON export and import round-trip.
6. Keyboard shortcuts for print, PDF, PNG, and tabs work with print and download stubbed.
7. Desktop, tablet, and phone widths show the controls.
8. A fixture image is drawn on the card and is not sent in any network request.

## Phase 4 — Split the file (only when asked)

1. Split `index.html` into separate HTML, CSS, and JS files that GitHub Pages can serve with no build step.
2. Keep preview, print, PDF, and PNG on the same `draw` path.
