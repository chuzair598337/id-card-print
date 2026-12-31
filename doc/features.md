# Features

Shipped in the single-file app. Do not rebuild these unless a pending item says to change them.

- Card types: CNIC, Driving Licence, Vehicle Card, Student Card, Employee Card, or a custom name
- Front and back images by file picker, drag and drop, or paste, with an Include checkbox for each side
- Fill, fit, zoom, rotate, drag to pan, swap sides
- Removing an image, or starting a new customer when images are loaded, asks for confirmation first
- Multiple copies, automatic fit per page, custom card size, columns, spacing, and alignment
- Front and back on the same page, or on separate mirrored pages for double-sided printing
- Sidebar sections: Images, Card layout, Page layout, Style, Settings
- Card layout holds the card border, border color, and card size. Thickness, corners, and border color stay hidden when the border is None, and None has no line sample
- Page layout holds page color, paper size, orientation, and margins. The paper size control uses the full row. Margin presets hide the side fields until Custom is selected
- Paper sizes: A4, Letter, Legal, A3, A5, and custom, in portrait or landscape
- Margin presets (Minimal, Narrow, Normal, Moderate, Wide, Custom) and units in mm, cm, or inch
- Border styles, thickness, corners, border color, and page color
- Black and white, side labels, cut marks, 50 mm check line, watermark
- Print, PDF export, and 300 DPI PNG export
- Settings export, import, and copy as JSON
- Layout calculated in millimetres; default card 85.6 × 54 mm
- Preview, print, PNG, and PDF share one `draw` path
- Card images stay in the browser and are never uploaded
- Keyboard shortcuts for print, export, paste, tabs, zoom, and page changes. Export and Print show the shortcut as a small badge. The shortcuts dialog can hide every badge
- Page count sits under the sheet, centered on it
- Confirm dialogs size to their text. Cancel sits on the left of the actions, and the action sits on the right. Remove is red; Start new and Swap use the green button
- Style options use on/off switches. Border styles are a list under the field, and the chosen style is marked
- Page color and border color use the full width of their field
- Content-Security-Policy meta tag blocks network uploads
- Playwright covers the browser checks: tabs, millimetre paper size, include and swap, settings round-trip, print and export shortcuts, phone width, local image drawing, border None, and custom margins

## Project scaffold

- `doc/todo.pending.md`, `doc/features.md`, and `doc/deferred.md` for agent handoff
- `AGENTS.md` plus Cursor rules and git-safety hooks
- `main` for production (GitHub Pages) and `development` for daily work
