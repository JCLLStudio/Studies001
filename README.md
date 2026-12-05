# Saved by Grace — Modular PWA

A responsive, installable, offline-capable Bible study web app based on the full study titled **“Once Saved, Always Saved” vs. “Faith Plus Works.”**

## Project structure

- `index.html` — app shell and page structure
- `css/styles.css` — responsive design, layout, print styles
- `js/content.js` — study content, kept separate for easier editing
- `js/app.js` — navigation, reading progress, prompt builder, install behavior
- `manifest.webmanifest` — PWA metadata
- `service-worker.js` — offline caching
- `assets/icon.svg` — app icon

## Run locally

For a quick preview, open `index.html` in a browser. The study content and basic interface work directly from the file.

For PWA installation and offline caching, serve the folder over **HTTPS** or `localhost` (service workers do not work from `file://`).

### Simple local server (Python)

From this project folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy

Upload the complete folder to any static HTTPS host, such as GitHub Pages or Netlify. Keep the folder structure unchanged.

## Editing the study

Edit `js/content.js` to revise the article. Each section has an `id`, `title`, and `body`. Use normal HTML inside each `body` template string. If you add a new section, the navigation is generated automatically.

## Offline cache updates

After changing app files, update `CACHE_VERSION` in `service-worker.js` (for example, `saved-by-grace-v2`) so installed copies fetch the new version.

## Notes

- The app stores no personal information and requires no account or backend.
- The follow-up prompt is generated in the browser; it is not automatically sent to ChatGPT.
- PWA installation depends on browser/platform support and HTTPS/localhost.
- The content is a theological study aid. Read the cited Bible passages in context and evaluate interpretations carefully.
