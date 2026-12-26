# wideopenweb.com

The source repository for [wideopenweb.com](https://wideopenweb.com) — the home of the **Wide Open Web (WOW)** project.

Wide Open Web is an attempt to reimagine the components of the internet that turned into mind-rotting walled gardens as open, portable utilities — something like GNU for the social web.

## Architecture

Practicing what WOW preaches, this site is a **pure static HTML + Markdown build** with zero client-side frameworks:

- Content lives as plain Markdown in `content/` and `content/essays/`.
- `npm run build` (`scripts/build.mjs`) compiles everything to `dist/` as clean semantic HTML, plus raw `.md` mirrors, `llms.txt`, `rss.xml`, and `sitemap.xml` so both humans and AI agents can read the site effortlessly.
- Pushing to `main` builds and deploys automatically to GitHub Pages via `.github/workflows/deploy.yml`.

## Local Development

```bash
npm install
npm run build
```

Then open `dist/index.html` or run a local static server (`python3 -m http.server -d dist 4173`).
