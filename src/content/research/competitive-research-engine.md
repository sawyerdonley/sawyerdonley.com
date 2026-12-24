---
title: Competitive Research Engine
summary: A local system that turns a competition’s rules into a plan for gathering evidence, then uses recorded outcomes to decide which research methods deserve more time.
status: ongoing
statusNote: A working private system. Its benchmarks use public data with known outcomes. They say nothing yet about how well it performs on real, open questions.
period: December 2026 – present
date: 2026-12-18
role: Design and direction
methods:
  - Pre-registered comparisons
  - Rubric compilation
  - Value-of-information decisions
  - Forecast calibration
tools:
  - Python standard library
  - Git
figures:
  - value: "128"
    label: paired seeds per panel
  - value: "4"
    label: public data panels
figuresInList: false
figure: admission
aiDisclosure: CRE is developed and tested with AI coding agents under my direction, and language models are among the methods it compares.
recognition: "Known as CRE. The code is private."
featured: true
order: 3
---

## Why I built it

Competitions and open research questions share a problem. There are more things worth checking than there is time to check them, and it is easy to spend that time on whatever feels productive. CRE makes the choice explicit and keeps a record of whether it was right.

## How it works

A compiler turns a competition’s rules and scoring criteria into a list of the evidence each criterion needs. A decision model then compares the options: act now, or pay for one more piece of information. Every decision, forecast and result goes into a ledger with its source, and forecasts are scored once the outcome is known.

Before an experiment runs, the question, the strongest simple baseline, the data split and the decision rule are fixed. Failures are kept with the successes.

## One experiment

When only a few candidates can be examined, which should they be? One registered benchmark used four public UCI panels: red wine, white wine, cars and concrete. Each method could admit eight cases and could see their features, but not their outcomes.

Choosing cases spread far apart in feature space (range-scaled maximin) found better cases on average than sampling at random within strata. The mean best percentile rose from 87.26 to 93.39.

<section class="table-wrap" tabindex="0" aria-label="Mean best-target percentile with eight admissions">

| Panel | Strata-first random | Range-scaled maximin | Difference |
| --- | --- | --- | --- |
| Red wine | 86.18 | 96.08 | +9.90 |
| White wine | 85.45 | 86.77 | +1.31 |
| Auto MPG | 90.01 | 95.54 | +5.53 |
| Concrete | 87.42 | 95.18 | +7.76 |

</section>

<p class="note">Differences are computed before rounding.</p>

The result has clear limits. The white-wine gain is within simulation noise, and it reverses under two other distance measures. With sixteen admissions the average gain falls to 3.14 points and appears in three of the four panels. Sampling within strata also covers more groups, so it remains the better choice when coverage is the goal.

## Limitations

- The benchmark tables are public and their outcomes are known. They are not evidence about prospective decisions.
- In a separate time-series check, a fixed simple baseline had a lower mean error than the more elaborate portfolio, though not a lower median.
- The experiments and their graders come from the same project. No outsider has evaluated it.
