# TechOps Wire

Source for https://www.techopswire.com, a Next.js (App Router) site with step-by-step guides for Excel and Google Sheets, Windows and Mac, Linux and the cloud.

## Develop

```bash
npm install
npm run dev
```

## Content

- Articles live in `src/data/articles.ts`. To edit them as files, run `node scripts/articles-io.js export <dir>`, edit `<dir>/<slug>/body.html` and `meta.json`, then `node scripts/articles-io.js import <dir>`.
- Article images are in `public/images/shots/`. They are drawn by `scripts/images/shots.py` from the hand-written data in `scripts/images/specs.py` (export the articles, then run `python scripts/images/apply_shots.py <site folder> <export folder>` and import again). Needs Python with Pillow on Windows (uses Segoe UI, Calibri and Consolas).
- Categories, site name and contact details are in `src/lib/siteConfig.ts`.
- When an article is changed, update its `updatedAt` date. Removed articles get a redirect in `next.config.ts`.

## Deploy

Pushing to `main` deploys to Vercel.
