# Notes for agents working on this repository

This is Sawyer Donley's public personal website (Astro, static, GitHub Pages).
Everything in this repository, drafts included, is public once pushed.

## Privacy and accuracy rules

- Never add a phone number, street address, personal Gmail address, domain
  registration details or private correspondence.
- Never copy files from private research workspaces. Use an explicit allowlist
  of approved, public-facing files only. Do not add unpublished proofs,
  manuscripts, protected experimental materials, evaluator-only documents,
  sealed holdouts, confidential findings, credentials or `.env` files.
- Unpublished research projects stay private. Do not add pages, notes or
  details about them unless Sawyer approves specific material. The Book
  Conjecture page may use only what is in the public Zenodo records and the
  public `book-conjecture-lean` repository. The CRE page covers
  its method and public-data benchmarks only.
- Every claim must trace to the current résumé or approved material. Record
  new claims in the private review notes kept outside this repository. Do not invent metrics or upgrade a status:
  `ongoing` is not `completed`, and a preliminary result is not a finding.
- Withdrawn or preliminary causal results must not appear as findings.
- Disclose AI assistance on each entry (`aiDisclosure`).
- Do not deploy, push, buy services or change account or DNS settings without
  Sawyer's explicit approval.

## Development

```sh
npm run dev        # http://localhost:4321 (shows drafts and placeholders)
npm run build      # production build to dist/
npm run resume:pdf # rebuild the résumé PDF from src/data/resume.ts
```

See `README.md` and `docs/` for content, deployment and test instructions.
Astro docs: https://docs.astro.build
