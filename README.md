# sawyerdonley.com

Source for Sawyer Donley's personal website: research, projects, résumé and contact.

Static site built with [Astro](https://astro.build). No database, no backend, one small script (the homepage plate, which also works without it), no third-party requests at runtime. Hosted free on GitHub Pages.

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321 — shows drafts and placeholders
npm run build      # production build into dist/ (drafts excluded)
npm run preview    # serve the production build locally
```

Requires Node 22.23.4 or newer.

## Where things live

| What | Where |
| --- | --- |
| Name, email, profile links, résumé path | `src/data/site.ts` |
| Résumé content (HTML page and PDF source) | `src/data/resume.ts` |
| Research entries | `src/content/research/*.md` |
| Project case studies | `src/content/projects/*.md` |
| Notes (hidden until the first note is published) | `src/content/notes/*.md` |
| Headshot and project images | `src/assets/images/` |
| Colours, type scale, shared styles | `src/styles/global.css` |
| Pages | `src/pages/` |
| Downloadable résumé | `public/sawyer-donley-resume.pdf` |
| Favicons and social preview image | `public/` (regenerate with `npm run brand`) |

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run resume:pdf` | Rebuilds the site and prints `/resume/` to `public/sawyer-donley-resume.pdf` (needs Google Chrome) |
| `npm run brand` | Regenerates favicons and `public/og.png` from `public/favicon.svg` and `scripts/og-template.html` |
| `npm run check:links` | Checks every internal and external link in `dist/` |
| `node scripts/qa-a11y.mjs` | axe-core accessibility checks (WCAG 2.2 AA) on every page, light and dark, desktop and mobile, plus a keyboard walk |
| `node scripts/qa-shots.mjs <dir>` | Full-page screenshots of every page at 1440 px and 390 px |

## Documentation

- [docs/CONTENT.md](docs/CONTENT.md): how to add or change content
- [docs/DEPLOY.md](docs/DEPLOY.md): hosting, GitHub setup and exact Namecheap DNS records
- [docs/EMAIL.md](docs/EMAIL.md): setting up and testing contact@sawyerdonley.com forwarding
- [docs/TEST-RESULTS.md](docs/TEST-RESULTS.md): accessibility, performance, HTML and link results
- [docs/DESIGN.md](docs/DESIGN.md): design references, principles and the visual system

## Privacy rule

This repository is public once it is on GitHub, including drafts and history. Only put material here that you are comfortable publishing. Never add unpublished research, private manuscripts, credentials, a phone number or a street address.

Fonts: Archivo and STIX Two Text, both under the SIL Open Font License (see `src/assets/fonts/`).
