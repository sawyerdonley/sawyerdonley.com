# Test results

Run on 20 December 2026 against the production build (`npm run build`), served locally by `scripts/serve-dist.mjs`. Re-run any of these with the commands shown.

## Lighthouse 13.9.1

Performance, Accessibility, Best Practices and SEO. Mobile runs use Lighthouse's default throttled mobile emulation; desktop runs use `--preset=desktop`.

| Page | Device | Perf. | A11y | Best pr. | SEO | LCP | CLS | TBT | Page weight |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | Desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 | 0 ms | 265 KB |
| `/projects/foleyroom/` | Desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | 0 ms | 225 KB |
| `/research/reciprocal-deposits/` | Desktop | 100 | 100 | 100 | 100 | 0.2 s | 0 | 0 ms | 174 KB |
| `/resume/` | Desktop | 100 | 100 | 100 | 100 | 0.2 s | 0 | 0 ms | 251 KB |
| `/` | Mobile | 100 | 100 | 100 | 100 | 1.1 s | 0 | 0 ms | 262 KB |
| `/projects/foleyroom/` | Mobile | 100 | 100 | 100 | 100 | 1.7 s | 0 | 50 ms | 215 KB |
| `/research/reciprocal-deposits/` | Mobile | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms | 174 KB |
| `/resume/` | Mobile | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms | 251 KB |

The only remaining Lighthouse suggestion is cache lifetime. That reflects the local test server; GitHub Pages sets its own cache headers, which a static host cannot change. The site ships **no client-side JavaScript**.

## Accessibility: axe-core 4.x, WCAG 2.0/2.1/2.2 A and AA plus best-practice rules

`node scripts/qa-a11y.mjs`

- **Coverage:** all 11 built pages × light and dark colour schemes × 1440 px and 390 px widths (44 page checks).
- **Result: 0 violations.**
- **Fixed during testing:**
  - small touch targets on section links (now at least 24 px)
  - scrollable tables not reachable by keyboard (now focusable regions with labels)

## Keyboard navigation

The same script walks the homepage with the Tab key.

- 24 tab stops, in reading order: skip link, wordmark, navigation, then content.
- Every stop shows a visible focus indicator: a 2 px green outline, or an outline around the whole row for list items.
- The skip link moves focus to the main content.

## Other accessibility measures

- Semantic landmarks (`header`, `nav`, `main`, `footer`) and one `h1` per page with a logical heading order.
- Status labels pair a text label with a shape, so colour is never the only signal.
- `prefers-reduced-motion` removes all transitions. Motion is limited to colour fades on hover.
- Dark mode follows the operating-system setting. Contrast was checked in both schemes.
- Every image has descriptive alt text. The headshot loads eagerly with high priority; other images are lazy-loaded.

## HTML validation

`npx html-validate "dist/**/*.html"` (recommended rules; see `.htmlvalidate.json`)

- **Result: no errors.** One raw `&` on the résumé page was fixed.

## Link integrity

`npm run check:links`

- **56 internal targets:** all present, including image `srcset` entries, the PDF, favicons and the canonical and Open Graph URLs.
- **6 external links:** all returned HTTP 200 (GitHub profile, FoleyRoom repository, replay, technical brief, submission video, CHROMA demo).
- The deploy workflow re-runs the internal check on every push.

## Responsive rendering

`node scripts/qa-shots.mjs <dir>`

- Full-page screenshots of every page at 1440 px and 390 px, in light and dark mode, were inspected by eye.
- No horizontal overflow at either width.
- An independent design review was carried out on these screenshots and its findings were applied. See [DESIGN.md](DESIGN.md).

## Résumé PDF

Printed from `/resume/` with `npm run resume:pdf`.

- One US Letter page.
- Text is selectable, with a tagged PDF structure.
- No phone number. Verified by extracting the PDF's text with macOS PDFKit.
