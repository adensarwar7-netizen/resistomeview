# ResistomeView — One Health AMR & Molecular Mechanism Explorer

An educational React application for exploring antimicrobial resistance (AMR) determinants, molecular mechanisms, One Health context, and stewardship concepts. It is a **teaching environment**, not a clinical database, diagnostic tool, or prescribing aid.

**Author:** Aden Sarwar
**Status:** Phase 2 functional validation complete (2026-11-27); Phase 3A user-experience transformation implemented (2026-11-27); independent scientific review pending.

---

## What the application does

- **Demo login and roles** — Microbiology Student, Researcher, One Health Analyst, Guest/Evaluator. Email is demo-only and stays in the browser tab.
- **Dashboard** — summary metrics, gene-family bar chart, mechanism distribution, sector radar, compact mechanism overview.
- **Explorer and three cases** — ESBL resistance, environmental AMR surveillance, efflux pumps; each with gene links, One Health context, interpretation boundaries, and investigation prompts.
- **Gene library** — eight determinants (blaCTX-M, blaTEM, blaSHV, mecA, vanA, tetA, sul1, acrB) with URL-driven search, category/family filters, evidence panel, and per-record limitations.
- **Mechanism library** — six mechanisms with step diagrams and evidence drawers.
- **One Health observatory** — three sectors with an illustrative comparison radar and transmission caveats.
- **Stewardship** — WHO AWaRe concepts and a clearly labelled simulated MIC/breakpoint comparison.
- **Bilingual guide** — English and Urdu educational sections.
- **References and about** — 27 sourced records with verification status, review date, and limitations.
- **Guest workspaces** — browser-local bookmarks, notes, analyses, history, and preferences, addressed by `rvw-…` identifiers with restore and clear actions.

## Scientific data and evidence

- Core content is bundled TypeScript; no external API, telemetry, paid service, or dataset download at runtime.
- Every gene/mechanism/case/sector record carries an evidence classification (`established`, `context-dependent`, `illustrative`), reference IDs, and explicit limitations.
- Reference records document organization, URL, type, year/version, review date, verification status, and limitations.
- Simulated MIC values, radar indices, and conceptual case organisms are labelled as teaching examples, separate from authentic sources.
- Provenance: [`docs/TEST_DATA_PROVENANCE.md`](docs/TEST_DATA_PROVENANCE.md).
- Gene names and summaries have been compared against linked CARD/WHO/EUCAST/peer-reviewed sources, but **no independent microbiology reviewer has approved this content**. The checklist for that review is [`docs/SCIENTIFIC_REVIEW_CHECKLIST.md`](docs/SCIENTIFIC_REVIEW_CHECKLIST.md).

## AI transparency

Development assistance (code, content drafting, and source-metadata checking) used AI tools. Scientific claims are linked to public sources and qualified with limitations, but AI-assisted checking is **not** independent validation. No citations, breakpoints, reviewer feedback, or test outcomes were fabricated. Where evidence is insufficient, the application shows a limitation instead of an answer.

## Tech stack

- React 18 + TypeScript (strict)
- Vite 6
- Tailwind CSS 3
- React Router 7
- Recharts 2
- Lucide icons
- Vitest 5 (single test framework)

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # tsc -b && vite build
npm run preview
npm test          # vitest run
npx tsc -b        # standalone strict type check
npm audit         # dependency security check
```

No environment variables, API keys, backend, or database are required. There is no lint script configured.

## Workspace model and privacy boundaries

- Data is stored in `localStorage` under `resistomeview.workspace.v1:<id>` with an index at `resistomeview.workspace-index.v1`; the demo session uses `sessionStorage`.
- Workspaces are separated by local identifiers. This is **not secure authentication**: anyone with access to the browser profile can inspect storage.
- Storage is last-write-wins. Concurrent editing in multiple tabs was not tested and may overwrite changes.
- Saved records are validated on load; corrupted or oversized records are rejected without being overwritten.
- **Import/export is not implemented.**
- External reference links open in a new tab and may require internet access.

## Validation status (Phase 2)

Verified on 2026-11-27:

- 44/44 Vitest tests pass (data integrity, filtering, chart derivation, workspace isolation/persistence/error handling).
- `tsc -b` clean; production build succeeds; `npm audit` reports 0 vulnerabilities.
- Runtime checks: all routes, case switching, gene/reference search and empty states, chart rendering and tooltip values, simulated-MIC labelling, three guest workspaces (A/B/C), restore-by-ID, clear-isolation, corrupted-storage handling, and a clean browser console.
- Fixed during validation: References page ignored `?search=` deep links; mecA/ceftaroline wording overstated resistance; CARD 2023 title, AWaRe 2023 supersession, and a reference organization label corrected.

Outstanding (documented, not hidden): independent expert review, true multi-tab concurrency testing, absence of lint configuration and committed browser/E2E tests, missing import/export, and the repository has not been pushed to a remote.

Full report: [`docs/PHASE_2_VALIDATION_REPORT.md`](docs/PHASE_2_VALIDATION_REPORT.md).

## Phase 3A user experience

ResistomeView now presents every screen at two information levels over one shared dataset:

- **Simple View (default)** — plain-language headings, four task entry points on the landing page ("What would you like to explore today?"), progress indicators, and a guided sequential activity on each case page.
- **Scientific View** — the full Phase 2 presentation: identifiers, families, numeric datasets, charts, metadata, evidence classification, and references inline. Switch with the `Simple | Scientific` control in the header; the choice is remembered per local workspace.
- **Disclosure** — technical layers stay reachable from Simple View behind labelled controls ("Advanced analysis", "Check scientific references"). Warnings, interpretation limits, and the presence ≠ expression ≠ phenotype distinctions remain visible at both levels.
- **Rovi** — an original inline-SVG research companion with nine states and a deterministic, offline guidance engine (`src/lib/guidance.ts`). Tours are keyed to routes and `data-rovi` component identifiers, position themselves from measured element rectangles, never auto-trigger an action, and can be skipped, closed, or disabled per workspace. No audio, no external assistant service, no API calls.
- **Motion control** — an in-app toggle combined with the OS `prefers-reduced-motion` preference disables all non-essential animation; no continuous idle animation loops are used.

No dataset, route, schema field, or scientific section was removed. `schemaVersion` remains `1`; workspaces saved before Phase 3A load unchanged and are default-filled. Tests: 55 passing (`npm test`). Details and outstanding items: [`docs/PHASE_3A_UX_REPORT.md`](docs/PHASE_3A_UX_REPORT.md).

## Educational disclaimer

ResistomeView is for learning and scientific literacy. It does not diagnose infections, report clinical susceptibility, prescribe treatment, or replace professional judgement. Gene presence alone does not establish phenotypic resistance. Always consult current source records, validated laboratory methods, and qualified clinical or veterinary guidance.