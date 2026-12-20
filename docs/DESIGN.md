# Design notes

## References studied

These sites were studied for principles only. No layout, code or asset was copied.

| Site | Transferable principle |
| --- | --- |
| patrickcollison.com | Content over chrome. Navigation can be a plain list, and speed is part of the design. |
| craigmod.com | A serif text face with small, letter-spaced labels gives quiet hierarchy without colour. |
| Stripe Press | Monospaced metadata, hairline rules and generous margins read as editorial rather than corporate. |
| Tufte CSS | A readable measure (about 60–70 characters). Hierarchy through size and italics rather than boxes and colour. |
| gwern.net | Each piece carries explicit status metadata, so readers know how settled it is. |
| maggieappleton.com | A plain-language statement of who you are and what you do, set large. Notes labelled by maturity. |

## Principles for this site

1. **Evidence before adjectives.** The homepage states facts, such as the degree, the research question, the data and the methods, and lets the case studies carry the argument.
2. **Status is always visible.** Every research and project entry shows *Ongoing*, *Experimental prototype*, *Completed* or *Published*. Preliminary work is never presented as a finding.
3. **One family of devices.** Hairline rules, sentence-case serif labels and a single accent colour. No cards, gradients, shadows or rounded UI. Monospace is reserved for data: counts, units and the methods line.
4. **Fast and quiet.** No client-side JavaScript, self-hosted fonts, and responsive AVIF and WebP images.

## Visual system

| Element | Choice |
| --- | --- |
| Text and display face | **Newsreader** (Production Type, OFL), a variable font with an optical-size axis, so headlines get finer contrast automatically. |
| Labels | Newsreader, sentence case, small size in the tertiary ink colour. No uppercase or letter-spaced labels. |
| Data | **IBM Plex Mono** 400/500 (OFL) for figures, units and the methods line only. Tabular figures for numbers. |
| Paper | `#f6f4ee` (dark mode `#131513`) |
| Ink | `#1b1c19`, secondary `#44463f`, tertiary `#63655e` |
| Accent | Forest green `#1d4a36` (dark mode `#93c7aa`) |
| Rules | `#d9d5c9` hairlines; full-strength ink rules open each section |
| Measure | 37rem for running text |
| Monogram | "SD" set in Newsreader at display size, outlined to SVG paths |

## Independent critique and what changed

An independent design review of full-page screenshots, done before revision, judged the site "well above typical student-portfolio quality" and listed eight issues. Changes made in response:

- **Index labels.** Removed the entry counts from the index pages, including a plural typo.
- **Headshot.** Removed the matted frame and aligned the portrait to the hero text. On mobile it now sits beside the name like a byline photo. In dark mode it is dimmed slightly to reduce glare. The photo's colours were not otherwise altered.
- **Work list.** Moved status and dates into the left margin, under the index number, removing a dead band of space.
- **Key numbers.** Moved them from a full-width "KPI" band into a quiet row at the top of the text column.
- **Project links.** Moved them from the sidebar to directly under the status line.
- **FoleyRoom screenshot.** Recaptured at a denser size so it is readable.
- **Line breaks.** Hyphenated compounds and number–unit pairs no longer break across lines.
- **Repetition.** Removed duplicate status mentions and the repeated statistics on the homepage, and cut the hero "credo" line. The case studies show the approach instead.
- **Tables and pager.** Set minimum widths for table columns and baseline-aligned the next/previous navigation.
- **Hero links.** One filled button plus text links, instead of three equal buttons.

One suggestion was declined: a warm colour grade on the headshot. Your instructions were to preserve your actual appearance.

## Second review: removing template habits (20 December 2026)

The site was audited against two published "unslop" checklists ([heydamir/unslop](https://github.com/heydamir/unslop), CC BY 4.0, and [nattergabriel/unslop](https://github.com/nattergabriel/unslop), MIT) for patterns that make a site read as generated. A second reviewer then compared the old and new versions without being told which was which, and preferred the new one. Changes kept:

- **Labels.** Small uppercase monospace labels, used for kickers, section heads, buttons and metadata, became sentence-case serif. The kicker above the name and the decorative kickers above page titles were removed.
- **Homepage structure.** The numbered 01–04 list (the numbers meant nothing) and the four-column "at a glance" grid were replaced by separate Research and Projects sections. The research entry now shows its data and methods in one line.
- **Hero.** The first paragraph states the degree, the current project and its selection for the edited volume. Interests follow on one line. Two actions remain: the résumé and email.
- **Case studies.** Bold lead-in bullets became plain prose or plain bullets. The status note and the "Use of AI tools" note lost their coloured side borders and tinted box.
- **Repetition.** Removed duplicate competition lines, the duplicate contact links on the homepage, competition test metrics from list rows, and repeated statements about limitations.
- **Colophon.** The "Set in …" line in the footer was removed.

Kept on purpose: the palette, Newsreader, the headshot treatment, hairline rules and the small status marks (circle for ongoing, diamond for prototype), which encode real information.
