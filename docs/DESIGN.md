# Design notes

## Idea

The site looks like a printed banknote plate: engraving ink on cool paper, with serial-number red for one thing only, the item currently selected. That connects the two halves of the work. Banknotes are engraved with dense families of lines, and the inequalities in the Book Conjecture are a dense family of lines.

## The homepage plate

The drawing is computed from published mathematics. `src/lib/staircases.ts` lists every non-empty staircase for books of up to seven pages (428 of them) and turns each one into its line from the first family of Definition 8 in László Csirmaz’s *Book inequalities* (arXiv:1312.6490v3).

- The slice fixes [abcd] = −1 and (a,b|c) = 5. The axes are C (across) and D (up).
- The open region is where all of these inequalities hold. The name sits there because the mathematics leaves it empty.
- Line weight shows the page count at which an inequality first appears. The heaviest lines appear first.
- The lines are server-rendered SVG, so the plate is complete without JavaScript. A small script adds three native range inputs and selects the line nearest the mouse.
- Nothing moves on its own. The drawing changes only when the visitor changes it.

## Other figures

| Figure | What it shows | Source |
| --- | --- | --- |
| 42 staircases | Every staircase for five-page books, the empty one included | Same code as the plate |
| 4,579 marks | One mark per bank in the deposits panel | Résumé figure |
| Admission chart | Two ways of choosing eight cases on four public UCI panels | CRE benchmark summary |
| Screenshots | FoleyRoom and CHROMA as they run | Public demos |

## System

| Element | Choice |
| --- | --- |
| Display and labels | **Archivo**, variable width and weight (OFL). Wide for the name, page titles and large figures, normal elsewhere. |
| Text and mathematics | **STIX Two Text** (OFL), drawn for scientific publishing, so formulas and prose share a face |
| Paper / ink | `#e4e9e2` / `#11231d`, reversed in dark mode and in the deposits band |
| Red | `#a92a1c` (dark `#f0826f`), for the selected line and staircase only |
| Grid | Twelve columns, used asymmetrically. Each homepage section has its own arrangement. |
| Portrait | Unaltered colour, with no frame, placed beside the introduction on the homepage, where a banknote carries its portrait, and beside the facts on About |

No cards, rounded corners, shadows, gradients, badges or decorative animation. Page changes use a short browser-native cross-fade, which is off when reduced motion is requested.

## Resources studied

- **p5.js, three.js, GSAP, Motion:** not installed. The plate is 428 straight lines, which SVG draws directly, and nothing on the site needs a timeline or a 3D scene.
- **Magic UI:** not used. Its components are animated marketing effects, which this site avoids.
- **MengTo/Skills:** read, not installed. `editorial-portfolio-chapters` supplied two useful principles: let the work come before the biography, and give each project its own composition.
- **Bartosz Ciechanowski, Distill, Bret Victor, Shirley Wu, Visual Cinnamon, The Pudding:** studied for how explanation, figure and control can share one surface. Nothing was copied.

## Blind comparison

A reviewer saw screenshots of the previous site and this one under neutral names, without being told which was newer. It preferred this one (88% confidence). Its criticisms led to these changes: the introduction names the two main projects, the portrait returned to the first screen, every figure on the Research page has a caption, the bank field became a shallow band on its own page, and each homepage section has a visible link.
