# ID Card Print Sheet

A single-page web app for print shops. It places CNIC, driving licence, vehicle card and other ID card images on paper at true physical size, then prints or exports them.

Card images are processed in the browser and are never uploaded.

## Features

- Sidebar: Images, Card layout, Page layout, Style, Settings
- Card types: CNIC, Driving Licence, Vehicle Card, Student Card, Employee Card or a custom name
- Front and back images by file picker, drag and drop, or paste, with an Include checkbox for each side
- Fill, fit, zoom, rotate, drag to pan, swap sides
- Multiple copies, automatic fit per page, custom card size, columns, spacing and alignment
- Front and back on the same page, or on separate mirrored pages for double-sided printing
- Paper sizes including A4, Letter, Legal, A3, A5 and custom, in portrait or landscape
- Margin presets (Minimal, Narrow, Normal, Moderate, Wide) and units in mm, cm or inch
- Border styles, thickness, corners, border color and page color
- Black and white, side labels, cut marks, 50 mm check line, watermark
- Print, PDF export, 300 DPI PNG export
- Settings export, import and copy as JSON

## Project structure

```
id-card-print/
├── index.html          # The whole app: HTML, CSS and JavaScript
├── README.md           # This guide
├── AGENTS.md           # Instructions for Cursor, Claude, and other agents
├── .gitignore          # Keeps customer files and test output out of Git
├── doc/
│   ├── todo.pending.md # Phased work still to do
│   ├── features.md     # Specified or shipped features
│   └── deferred.md     # Out of scope. Agents must not build these.
├── .cursor/            # Project rules and git-safety hooks
└── tests/e2e/          # Playwright checks. Not part of the published site.
```

GitHub Pages opens `index.html` automatically.

The shop page has no build step and no backend. Node is only for the local Playwright tests. The one runtime dependency is jsPDF 4.0.0, loaded from jsDelivr. Without internet, use Print and choose "Save as PDF".

## Doc files

Agents read these at the start of a session:

1. `doc/deferred.md` — do not build these.
2. `doc/todo.pending.md` — pending work, highest priority first, grouped in phases.
3. `doc/features.md` — features already specified or done.

When a pending item is finished, remove it from `doc/todo.pending.md` and add it to `doc/features.md`. When an idea is rejected, add it to `doc/deferred.md` with a one-line reason.

## Run locally

Double-click `index.html`, or serve the folder:

```bash
python -m http.server 8000      # on some systems: python3
```

Then open http://localhost:8000.

## Code map (inside `index.html`)

| Part | Purpose |
|---|---|
| `<style>` | Theme colors, three-column layout, responsive and print rules |
| `<nav>`, `<aside>` | Tabs: Images, Setup, Style, Settings. Export and Print at the bottom |
| `<main>` | Preview canvas, format toolbar, page controls |
| `cards` | State for front and back: image, zoom, pan, rotation, fit, include |
| `load`, `grayOf`, `geom` | Read an image, make the gray copy, size it inside the card |
| `layout` | Positions every card on every page, in millimetres |
| `frame`, `border`, `draw` | Draw a page. Preview, print, PNG and PDF all use `draw` |
| `update` | Refreshes the controls and preview after a change |
| `renderPage`, `render` | 300 DPI canvases for export and print |
| `withDpi`, `save` | Write DPI into the PNG and download files |
| `read`, `apply`, `keys` | Settings JSON |

## Rules for changes (Cursor, Claude and other assistants)

1. Keep the app a single static file unless the owner asks to split it.
2. Never upload, store or log card images. Keep the Content-Security-Policy `<meta>` tag.
3. Calculate layout in millimetres. The default card is 85.6 × 54 mm.
4. Draw only through `draw`, so the preview matches the output. Screen-only guides must check the `preview` flag.
5. Add every new setting to `keys`, and keep older settings files importable.
6. Do not use `localStorage` for images or customer data.
7. Test at desktop, tablet and phone widths after interface changes.

## Keyboard shortcuts

On a Mac, use ⌘ for Ctrl and Option for Alt.

| Keys | Action |
|---|---|
| Ctrl + P | Print |
| Ctrl + S | Export PDF |
| Ctrl + Shift + E | Export PNG |
| Ctrl + V | Paste card image |
| Ctrl + O / Ctrl + Shift + O | Choose front / back image |
| Alt + X / Alt + N | Swap sides / new customer |
| Alt + 1 to 5 | Switch tab: Images, Card layout, Page layout, Style, Settings |
| ← → | Change page |
| F / G | Fill / fit |
| + / - | Zoom |
| R / 0 / Delete | Rotate / reset / remove |
| ? | Show shortcuts |

## Branches

- `main` is production. GitHub Pages deploys this branch from the repository root.
- `development` is where daily work lands.
- Start a feature from `development`, test it, and merge it back to `development`.
- Merge `development` into `main` only when the change is ready for a shop to use.

```powershell
git switch development
git switch -c feature/short-name
# ...work and test...
git push -u origin feature/short-name
```

Run `git status` before each commit and check that no customer file is listed.

## Set up Git

`.gitignore` already excludes customer scans, exports, and Playwright output. Create an **empty public** repository named `id-card-print` on GitHub (no README), then from this folder:

```powershell
git init -b main
git add .
git status
git commit -m "Scaffold ID card print site for GitHub Pages."
git branch development
git remote add origin https://github.com/chuzair598337/id-card-print.git
git push -u origin main
git push -u origin development
```

If the GitHub CLI is logged in, the empty repo and Pages site can be created with:

```powershell
gh repo create chuzair598337/id-card-print --public --source=. --remote=origin
gh api -X POST repos/chuzair598337/id-card-print/pages -f "build_type=legacy" -f "source[branch]=main" -f "source[path]=/"
```

## Publish with GitHub Pages

1. Open the repository on GitHub, then **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`, then **Save**.
4. Wait a few minutes, then open https://chuzair598337.github.io/id-card-print/

On a free GitHub plan the repository must be public, so anyone can see the code and use the page. Never commit customer files: deleting them later does not remove them from Git history.

GitHub Pages serves extra HTML files with no build. `setup.html` is available at `/id-card-print/setup.html`. Keep using one `index.html` until you decide to split the app.

To update the live page, merge the tested work into `main` and push that branch:

```powershell
git switch main
git merge development
git push origin main
```

To take it offline, use **Unpublish site** on the Pages settings screen.

## Tests

Playwright is installed only on a developer machine. It is not part of the page shops open.

```powershell
npm install
npx playwright install chromium
npm run test:e2e
```

`npm run test:e2e` loads the real page, checks layout, exports, and image privacy, and skips nothing that the browser can verify. A physical print measurement is still a shop check.

## Check before customer use

- [ ] Print at **100% / Actual size** with margins **None**, then measure a card
- [ ] Test double-sided alignment on plain paper
- [ ] Export a PDF and a PNG and open both
- [ ] Export settings and import them again
- [ ] Try it on a phone and a computer

Many printers cannot print to the paper edge, so keep margins at 5 mm or more.
