# Managing content

Every change follows the same loop: edit a file, check it with `npm run dev`, then commit and push. Pushing to `main` deploys automatically.

Before you publish anything, ask: *Would I be comfortable if a hiring manager, a professor and a stranger all read this, including the Git history?*

## Contact details and profile links

Edit `src/data/site.ts`. A link left as an empty string is hidden everywhere.

```ts
linkedin: 'https://www.linkedin.com/in/your-handle/',
orcid: 'https://orcid.org/0000-0000-0000-0000',
```

The site never shows a phone number or street address, and `site.ts` has no field for either.

## Résumé

The résumé exists in two forms that share one source:

1. **Web page** (`/resume/`), rendered from `src/data/resume.ts`.
2. **PDF** (`public/sawyer-donley-resume.pdf`), linked from the homepage, footer, About page and Contact page.

To update both:

```bash
# 1. Edit src/data/resume.ts
npm run resume:pdf
```

This builds the site and prints the résumé page to the PDF on one Letter page, using the print styles in `src/pages/resume.astro`. Open the PDF and confirm it is still one page.

**Using a PDF you made elsewhere:** save it as `public/sawyer-donley-resume.pdf`, replacing the old file. Remove your phone number from it first. Also update `src/data/resume.ts` so the web page matches.

## Research entries and project case studies

Each entry is one Markdown file:

- Research goes in `src/content/research/`.
- Projects go in `src/content/projects/`.
- The file name becomes the URL: `src/content/projects/foleyroom.md` is published at `/projects/foleyroom/`.

```yaml
---
title: Project name
summary: One sentence. Used in lists, in search results and as the page description.
status: ongoing          # ongoing | completed | published | prototype | archived
statusNote: Optional sentence shown beside the status, e.g. publication details.
recognition: Optional short line for lists, e.g. a selection or competition entry. Use the exact, verified name.
methodsLine: Optional one line of data and methods shown under the entry in lists.
figuresInList: true      # set false to show the figures only on the entry page
period: October 2026 – present
date: 2026-10-01         # used only for ordering
role: Independent researcher
context: University of Dayton
data: FFIEC Call Reports
methods: [Panel fixed-effects regression, Sensitivity analysis]
tools: [Stata]
figures:                 # up to three key numbers, shown above the text
  - value: "132,239"
    label: bank-quarter observations
links:
  - label: Source code
    url: https://github.com/...
image: ../../assets/images/screenshot.png   # optional
imageAlt: Describe what the image shows for screen-reader users.
imageCaption: Optional caption.
aiDisclosure: How AI tools were used. Shown in a short note at the end of the page.
featured: true           # show on the homepage
order: 1                 # lower numbers first
draft: false             # true = visible in `npm run dev` only
---

## The problem
...
```

Suggested sections: **The problem**, **My contribution**, **Method**, **Implementation**, **Results**, **Limitations**, **Lessons** and **Links**. Leave out any section you cannot support with evidence.

### Status vocabulary

| Status | Use it when |
| --- | --- |
| `ongoing` | Work in progress. Do not state results as findings. |
| `completed` | Finished but not formally published. |
| `published` | Appeared in a journal, volume or proceedings, and you have the citation. Put it in `statusNote`. Being selected for a volume is not yet published. |
| `prototype` | Working software built to test an idea. Shown on the site as "Experimental prototype". |
| `archived` | No longer maintained. |

### Drafts

Set `draft: true` to work on an entry privately. It appears in `npm run dev` with a "Draft" flag and is excluded from the production build. Draft files are still **public in the GitHub repository**, so they must not contain anything confidential.

### Images

Put images in `src/assets/images/` and reference them with a relative path from the Markdown file. Astro generates AVIF and WebP versions at several sizes. Always write `imageAlt`.

## Notes (essays and research notes)

Notes stay hidden until there is something to show. To publish the first one:

1. Copy `src/content/notes/_template.md` to a new file name without the underscore, e.g. `measuring-deposits.md`.
2. Write the note in Markdown and set `draft: false`.
3. Build. The `/notes/` page and the **Notes** link in the navigation appear automatically.

Files that start with `_` are never built.

## Headshot

Replace `src/assets/images/headshot.jpg` with a 4:5 portrait crop (at least 640 × 800 px; 1200 × 1500 px is better). The homepage generates responsive AVIF and WebP versions. Then run `npm run brand` to update the social preview image.

## Favicon and social preview

- The monogram lives in `public/favicon.svg`.
- The social card layout lives in `scripts/og-template.html`.
- After changing either, run `npm run brand`.

## Checks before publishing

```bash
npm run build
npm run check:links
node scripts/qa-a11y.mjs
```

Then read the changed pages in `npm run preview` at desktop and mobile widths.
