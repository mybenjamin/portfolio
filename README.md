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

## Design

The Assembly theme (a pale drafting sheet, petrol ink, IOCO teal, Encode Sans Expanded over IBM Plex Sans) lives in `app/assets/css/` (`tokens.css`, `base.css`, `assembly.css`). The isometric stacks are CSS 3D (`app/components/IsoStack.vue`), the blueprint grid behind the site is `app/components/SheetGrid.vue`, and scroll depth and pointer tilt come from the `v-depth` and `v-tilt` directives in `app/plugins/depth.client.ts`. All motion stops under the pause-motion toggle or reduced motion.
