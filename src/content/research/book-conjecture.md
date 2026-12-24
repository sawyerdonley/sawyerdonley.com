---
title: The four-variable Book Conjecture
summary: A machine-checked Lean 4 proof of a 2014 conjecture by László Csirmaz about polymatroids on four elements. I chose the problem and directed the work; AI systems produced the mathematics and the code.
status: released
statusNote: Public since 21 December 2026 as a versioned Zenodo archive and a GitHub repository. No independent expert has reviewed it, it has not been peer reviewed, and scholarly priority remains open.
period: December 2026
date: 2026-12-21
role: Problem selection, research direction, coordination and release
context: Independent. Affiliation with the University of Dayton is for identification only.
methods:
  - Formal verification in Lean 4
  - Adversarial AI review
  - Statement-equivalence audit
  - Exact arithmetic checks
tools:
  - Lean 4.19.0
  - Mathlib
figures:
  - value: "31"
    label: Lean modules, rebuilt from source
  - value: "1,106"
    label: project theorems traced in the audit
  - value: "3"
    label: axioms used, all standard in Lean
links:
  - label: Zenodo archive
    url: https://doi.org/10.5281/zenodo.25471779
  - label: Provenance report
    url: https://doi.org/10.5281/zenodo.25470092
  - label: Lean source
    url: https://github.com/sawyerdonley/book-conjecture-lean
  - label: Csirmaz’s paper
    url: https://arxiv.org/abs/1312.6490v3
figure: staircases
aiDisclosure: Google Gemini supplied the first candidate construction. OpenAI ChatGPT ran preliminary checks and found that one intermediate claim fails. OpenAI Codex repaired the argument, started the Lean development and audited the result. Anthropic Claude completed the formal proof. The preserved records attribute the derivations, the Lean proof and the draft text to these systems, not to me.
recognition: Released on Zenodo and GitHub. Not yet reviewed by an independent expert.
featured: true
order: 1
---

## The question

A polymatroid assigns a rank to every subset of a set, in a way that behaves like entropy: adding elements never lowers the rank, and each addition matters less as the set grows. Shannon’s inequalities describe these functions exactly. Entropy itself obeys further inequalities, and finding them is hard.

One way to find them is to bind copies together. Take a polymatroid on four elements *a, b, c, d*, hold *ab* fixed as a spine, and attach *n* copies of *cd* as pages that are independent of one another over the spine. Every entropic polymatroid can be extended into such a book, so any condition a book forces is also a condition on entropy.

In 2014 László Csirmaz wrote down a family of inequalities and proved that every polymatroid with an *n*-page book satisfies them. He conjectured the converse for four elements: the inequalities are also enough. He checked it by computer for books of up to nine pages.

## Staircases

The main family has one inequality for each staircase, a set of cells stacked into a corner so that every cell below or to the left of a chosen cell is also chosen. Each cell carries a weight from Pascal’s triangle. For *n* pages there are Catalan-many staircases: 2, 5, 14, 42, 132, 429.

The drawing on the [homepage](/) shows this family for seven pages, in one ordering of the labels. It fixes [*abcd*], the Ingleton expression, at −1 and holds (*a*,*b* | *c*) constant. The axes are *C* = (*a*,*c* | *b*) + (*b*,*c* | *a*) and *D* = (*a*,*d* | *b*) + (*b*,*d* | *a*), so each inequality becomes one straight line. The inequalities are Csirmaz’s; the drawing is mine.

## What the release contains

The Lean development states Csirmaz’s Conjecture 9 for every *n* ≥ 2 and every real-valued polymatroid on four elements, and proves both directions. The final statement reads:

```lean
def Conjecture9Literal : Prop :=
  ∀ (n : ℕ), 2 ≤ n → ∀ (g : Rank Base), IsPolymatroid g →
    (HasBookAbstract n g ↔ BookInequalities n g)

theorem conjecture9Literal : Conjecture9Literal
```

Lean’s kernel accepts the proof using only its three standard axioms: `propext`, `Classical.choice` and `Quot.sound`. Anyone can rebuild it from the pinned sources, and GitHub Actions repeats the build on every change.

## What is still open

- Lean confirms that the proof matches the formal statement. The correspondence between the formal theorem and the published conjecture was audited through AI-assisted statement-equivalence checks.
- Independent expert review is pending, and the manuscript has not been peer reviewed.
- A literature search found no earlier proof of the general converse. That is not the same as established priority.

If you work on information inequalities and are willing to look at the statement, I would like to [hear from you](/contact/).
