# Test results

Run on 24 December 2026 against the production build of the `redesign` branch, served locally by `scripts/serve-dist.mjs`.

| Check | Command | Result |
| --- | --- | --- |
| Accessibility (axe-core, WCAG 2.2 A and AA plus best practice) | `node scripts/qa-a11y.mjs` | 0 violations on 13 pages, in light and dark, at 1440 and 390 px |
| Keyboard | same script | 31 stops on the homepage, all with visible focus; the skip link works |
| HTML | `npx html-validate --config .htmlvalidate.json 'dist/**/*.html'` | No errors |
| Links | `npm run check:links` | 70 internal targets and 11 external links work |
| Horizontal overflow | `node scripts/qa-shots.mjs <dir>` | None at 1440 or 390 px |
| Résumé PDF | `npm run resume:pdf` | One page |

Lighthouse 13.9.1, default throttled mobile run. Desktop was not re-run for this version.

| Page | Perf. | A11y | Best pr. | SEO | LCP | CLS | Weight |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 100 | 100 | 100 | 100 | 1.2 s | 0 | 222 KB |
| `/research/book-conjecture/` | 100 | 100 | 100 | 100 | 1.1 s | 0 | 188 KB |

## The homepage plate

- Without JavaScript the drawing, the selected line and its staircase are complete, and the controls stay hidden.
- With JavaScript the controls are native range inputs, so arrow keys work. Moving the mouse across the plate selects the nearest line.
- Nothing animates on its own. Page cross-fades are off when reduced motion is requested.

Not tested: Safari, Firefox, a physical phone and a screen reader.
