# Agent guide

This is a static print-shop page. Card images stay in the browser. There is no backend.

## Read first

1. `doc/deferred.md` — do not build these.
2. `doc/todo.pending.md` — phased work, highest priority first.
3. `doc/features.md` — already specified or shipped. Do not rebuild them.

When a pending item is finished, delete it from `doc/todo.pending.md` and add it to `doc/features.md`. When the owner rejects an idea, move it to `doc/deferred.md` with a one-line reason.

## Branches

- `main` is production. GitHub Pages serves this branch from the repo root.
- Daily work happens on `development`, or on a branch cut from `development`.
- Merge to `main` only after the change is tested and the owner accepts it.

## Print rules

1. Keep the app a single static file unless the owner asks to split it.
2. Never upload, store, or log card images. Keep the Content-Security-Policy meta tag.
3. Calculate layout in millimetres. The default card is 85.6 × 54 mm.
4. Draw only through `draw`, so the preview matches print, PDF, and PNG. Screen-only guides must check the `preview` flag.
5. Add every new setting to `keys`, and keep older settings files importable.
6. Do not use `localStorage` for images or customer data.
7. Test at desktop, tablet, and phone widths after interface changes.
8. Do not commit customer scans or exports (png, jpg, webp, heic, pdf, or `card-print-settings*.json`).

`index.html` in the repo may be a temporary landing page until the owner replaces it with the real single-file app.
