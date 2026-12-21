# TechOps Wire

Source for https://www.techopswire.com, a Next.js (App Router) site with step-by-step guides for Excel and Google Sheets, Windows and Mac, Linux and the cloud.

## Develop

```bash
npm install
npm run dev
```

## Content

- Articles live in `src/data/articles.ts`. To edit them as files, run `node scripts/articles-io.js export <dir>`, edit `<dir>/<slug>/body.html` and `meta.json`, then `node scripts/articles-io.js import <dir>`.
- Cover images are in `public/images/covers/` and at-a-glance figures in `public/images/figures/`.
- Categories, site name and contact details are in `src/lib/siteConfig.ts`.
- When an article is changed, update its `updatedAt` date. Removed articles get a redirect in `next.config.ts`.

## Deploy

Pushing to `main` deploys to Vercel.
