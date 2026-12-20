---
title: Reciprocal deposits and bank funding costs
summary: An empirical study of how reciprocal deposits relate to what U.S. banks pay for funding, using a panel built from quarterly regulatory filings.
status: ongoing
statusNote: Selected by Professor John Ruggiero for inclusion in AI Research in Economics and Business, Volume I. The work is ongoing, and no results are presented here as established findings.
period: October 2026 – present
date: 2026-10-01
role: Independent researcher
context: University of Dayton
data: FFIEC Call Reports (Consolidated Reports of Condition and Income)
methods:
  - Panel fixed-effects regression
  - Bank-clustered standard errors
  - Sensitivity analysis
  - Audits of reporting definitions
tools:
  - Stata
figures:
  - value: "132,239"
    label: bank-quarter observations
  - value: "4,579"
    label: U.S. banks
aiDisclosure: The analysis is carried out in Stata within an AI-assisted research workflow. Results are checked against the underlying data and revised when those checks do not support them.
featured: true
order: 1
---

## The question

A reciprocal deposit arrangement lets a bank place a large customer deposit across other banks in a network, in pieces small enough to stay within the FDIC insurance limit, and receive matching deposits back. The customer keeps full insurance coverage and the bank keeps the funding.

This project asks how a bank's use of reciprocal deposits relates to its funding costs: whether banks that rely more on this kind of deposit pay more or less for funding, and how stable that relationship is.

## Data

The panel is built from the Call Reports that U.S. banks file each quarter with the Federal Financial Institutions Examination Council. It contains **132,239 bank-quarter observations** covering **4,579 banks**.

Call Report fields are defined for supervisory purposes rather than for research. Much of the work has been checking what a reported line item actually measures before using it as a variable.

## Approach

- **Panel fixed-effects regressions** relating deposit composition to funding costs.
- **Bank-clustered standard errors**, because a bank's observations are not independent from one quarter to the next.
- **Sensitivity analysis**, re-estimating under alternative specifications and measurement choices to see whether a result survives them.
- **Measurement audits** of reporting definitions and the assumptions behind each constructed variable.

## Where it stands

Earlier, preliminary conclusions were revised when later checks did not support them. The project does not currently claim a causal effect, and this page will not report a result until it has held up under those checks.

Current work focuses on regulatory reporting and measurement: how reciprocal deposits are reported, and how sensitive the estimates are to the way they are measured.

## Limitations

- Fixed-effects estimates describe associations within the sample. On their own they do not establish that reciprocal deposits cause changes in funding costs.
- Regulatory reporting categories do not always map one-to-one onto the economic concepts a researcher wants to measure.
