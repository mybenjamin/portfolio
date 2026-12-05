# portfolio

Personal site for Yusuf Benjamin — [mybenjamin.dev](https://mybenjamin.dev).

Built with [Nuxt 4](https://nuxt.com) and [Nuxt UI](https://ui.nuxt.com), generated as a static site and deployed to GitHub Pages.

## Develop

```bash
nvm use        # Node version from .nvmrc
npm install
npm run dev    # http://localhost:3000
```

## Content

All copy lives in [`app/data/site.ts`](app/data/site.ts): profile, case studies, career chapters and skills.

## Résumé and social image

`public/yusuf-benjamin-resume.pdf` and `public/og.png` are rendered from `resume/resume.html` and `resume/og.html` with headless Chrome:

```bash
./resume/build.sh
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which lints, runs `npm run generate`, and publishes `.output/public` to GitHub Pages. The custom domain is set by `public/CNAME`.

## Art credits

Background art is adapted (resized, night-graded, converted to WebP) from CC BY 4.0 works — see [`public/art/CREDITS.md`](public/art/CREDITS.md):

- Valley layers: “Free Valley Background” by **LudicArts** (OpenGameArt)
- Night sky: “Three Sky Backgrounds” by **KokoroReflections** (OpenGameArt)
- “Cosmic Cliffs” in Carina: **NASA, ESA, CSA, and STScI** (ESA/Webb)
