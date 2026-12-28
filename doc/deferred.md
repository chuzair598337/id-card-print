# Deferred

Do not implement these. A future agent must read this file before writing code, leave these items here, and not treat them as backlog.

| Item | Reason |
|---|---|
| Upload card images to a server | Images are processed only in the browser. |
| Shop accounts, login, or a customer database | This is a public static page with no backend. |
| Save card images or customer data in `localStorage` | Customer scans must not persist on the machine. |
| Add a bundler (Vite, Webpack, or similar) | GitHub Pages serves the static files as they are. |
| Drive the printer outside the browser print dialog | The shop uses the system print dialog at 100% scale. |
| Native mobile or desktop app | The page is the product. |

Add a row when the owner rejects a feature. Include a one-line reason.
