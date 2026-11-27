# ResistomeView: Phase 2 Validation Report

**Validation date:** 2026-11-27
**Baseline commit:** `73dc2f5 chore: establish ResistomeView application baseline`
**Working tree:** Phase 1 and Phase 2 changes are present but uncommitted; no remote is configured.
**Environment:** Windows 10 (10.0.26300), Node.js v24.22.1, npm, Vite dev server on `http://localhost:5173`, Chromium driven by browser automation; one browser profile, one active tab unless stated.

This report separates what was executed from what was not. Nothing below should be read as independent scientific approval, a security certification, or production readiness.

---

## 1. Application modules tested

| Module | Route | State at validation | Notes |
|---|---|---|---|
| Login / role selection / fresh guest | `/login` | Functional | Email is demo-only and never transmitted; guest isolation is local, not authentication |
| New / restore workspace | `/login` | Functional | Restore accepts a saved `rvw-` identifier; invalid IDs rejected |
| Dashboard | `/dashboard` | Functional | Six Recharts surfaces render; summary metrics derive from bundled arrays |
| Explorer / case index | `/explorer` | Functional | Three cases listed; navigation into each case works |
| Case study detail | `/explorer/case/:caseId` | Functional | No stale data observed when switching cases or loading by URL |
| Gene library | `/genes` | Functional | URL-driven search/category/family filters, drawer details, empty state |
| Mechanism library | `/mechanisms` | Functional | Six mechanisms, diagram steps, evidence drawer |
| One Health observatory | `/one-health` | Functional | Three sectors, radar with three series, caveats on transmission |
| Stewardship / AWaRe / MIC | `/stewardship` | Functional | Simulated MIC clearly labelled as invented |
| Bilingual guide | Embedded in pages | Functional | English/Urdu content; no guide route exists (`/guide` is not a route) |
| References & about | `/references` | Functional after fix | Deep-link search was broken and was corrected during this phase |
| Unknown routes | `*` | Functional | 404 page renders |
| Bookmarks / notes / analyses / history | Workspace panel | Functional | Persisted per workspace key |
| Import / export | - | **Not implemented** | No UI or code path exists; reported as missing, not tested |
| Lint check | - | **Not configured** | No lint script or lint dependency in `package.json` |

---

## 2. Test methodology

- **Runtime UI testing:** Chromium automation against the Vite dev server. Navigation, filtering, empty states, tooltips, chart presence, case switching, guest switching, reload persistence, storage corruption, and console output were exercised directly.
- **Automated unit tests:** Vitest 5.1.2 (single framework; no overlapping test stack). 44 tests across data integrity, filtering, chart derivation, and workspace storage.
- **Static checks:** `tsc -b` with strict TypeScript settings; production build via `npm run build`.
- **Dependency security:** `npm audit`.
- **Scientific checking:** Gene records and reference metadata were compared with the linked public sources (CARD ontology records, CARD publication, WHO pages, EUCAST tables, peer-reviewed reviews) on 2026-11-27. This is a development-side source check, not independent expert review. It is recorded in `docs/SCIENTIFIC_REVIEW_CHECKLIST.md`.
- **Not performed:** true multi-tab concurrency, CPU-throttled performance profiling, Lighthouse/accessibility audit, import/export testing (feature absent), real clinical validation.

---

## 3. Reference datasets used

All scientific content is bundled local TypeScript; no external datasets were downloaded, imported, or transmitted at runtime. External links open only when a user chooses them.

| Source | URL | Version / date | Access | Licence / conditions | Limitations |
|---|---|---|---|---|---|
| CARD ontology records (CTX-M, TEM, SHV, mecA, vanA, VanA cluster, tet(A), sul1, acrB, AcrAB-TolC, DHFR, OmpF, OmpC) | `https://card.mcmaster.ca/ontology/<id>` | Live records; reviewed 2026-11-27 | Public pages | CARD site terms; records are linked, not copied wholesale | Family-level records; variants and phenotypes differ |
| CARD 2023 publication (Alcock et al.) | `https://doi.org/10.1093/nar/gkac920` | 2023 | Public DOI | Publisher terms | Describes the database, not individual isolates |
| WHO AMR fact sheet | `https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance` | 2026-07-16 | Public | WHO site terms | Public-health context only |
| WHO One Health fact sheet | `https://www.who.int/news-room/fact-sheets/detail/one-health` | 2026-05-08 | Public | WHO site terms | Framework; does not prove transmission |
| WHO AWaRe book / classification 2022, 2023, 2025 | `https://www.who.int/publications/i/item/...` | 2022; 2023 (superseded); 2025 | Public | WHO site terms | Categories are monitoring/stewardship tools, not breakpoints |
| WHO GLASS programme page | `https://www.who.int/initiatives/glass` | Live; reviewed 2026-11-27 | Public | WHO site terms | Programme overview only |
| EUCAST clinical breakpoint tables | `https://www.eucast.org/.../clinical-breakpoint-tables/` | v16.1, valid to 2026-12-31 | Public | EUCAST terms | Versioned; recheck before use |
| EUCAST broth microdilution reading guide | `https://www.eucast.org/fileadmin/eucast/pdf/MIC/Reading_guide_BMD_v_5.0_2024.pdf` | v5.0, 2024 | Public PDF | EUCAST terms | Teaching MIC values in the app are invented and not from this guide |
| Munita & Arias, *Mechanisms of Antibiotic Resistance* | `https://doi.org/10.1128/microbiolspec.VMBF-0016-2015` | 2016 | Public DOI | ASM terms | Broad review; gene-level nuance needs specific records |
| Magiorakos et al., MDR/XDR/PDR definitions | `https://doi.org/10.1111/j.1469-0691.2011.03570.x` | 2012 | Public DOI | Publisher terms | Definition paper; not a gene-detection rule |
| NCBI Gene landing page | `https://www.ncbi.nlm.nih.gov/gene/` | Live; reviewed 2026-11-27 | Public | NCBI terms | Landing page; per-gene records should be checked |
| NCBI Bookshelf, *An Introduction to Genetic Analysis* | `https://www.ncbi.nlm.nih.gov/books/NBK21830/` | 2000 (7th ed.) | Public | NCBI Bookshelf terms | General genetics background |

Detailed per-source records and limitations: `src/data/references.ts` and `docs/TEST_DATA_PROVENANCE.md`.

---

## 4. Scientific consistency findings

### Required distinctions

| Distinction | How the application handles it | Result |
|---|---|---|
| Gene presence vs expression | Gene records state that detection is not expression; acrB and efflux entries state regulation/expression must be measured | Present |
| Genotype vs phenotype | Interpretation notes require susceptibility testing and host context; no gene is converted into a resistance call | Present |
| Resistance vs tolerance | Biofilm mechanism is labelled tolerance/context-dependent and explicitly distinguished from heritable resistance | Present |
| Acquired vs intrinsic | acrB entry and limitations note it can be chromosomal/intrinsic; MDR reference distinguishes acquired non-susceptibility | Present |
| Biofilm tolerance vs heritable resistance | Biofilm limitations state survival does not establish a heritable mechanism | Present |
| Single mechanism vs MDR | The app does not infer MDR from one determinant; MDR definitions reference exists; case texts describe combined effects without labelling an isolate MDR | Present |

### Specific issues found and addressed

1. **mecA ceftaroline wording (corrected this phase).** The previous note implied that mecA-positive *S. aureus* is conventionally reported ceftaroline non-susceptible. That overstates the case: PBP2a-binding cephalosporins such as ceftaroline and ceftobiprole are active against many MRSA strains, and susceptibility must be tested. The note now says they are active against many MRSA strains, resistance occurs, and susceptibility must be confirmed by testing.
2. **CARD 2023 title (corrected).** The title had been abbreviated; it now matches the publication title.
3. **WHO AWaRe 2023 record (corrected).** Source type was corrected and the record is explicitly marked superseded by the 2025 edition; the 2025 AWaRe record was added.
4. **Mechanisms review attribution (corrected).** Organization now reads *Microbiology Spectrum (ASM)* rather than an ambiguous label.
5. **No fabricated simulated-to-real claims.** All simulated MIC values and radar indices remain labelled illustrative in the UI and are inventoried in `docs/TEST_DATA_PROVENANCE.md`.

No unsupported claim of "gene detected → clinical resistance", "one gene → MDR", "simulated MIC → clinical measurement", "simulated dataset → surveillance finding", or "shared detection → proven transmission" was found in the current content.

---

## 5. Functional test results

### 5.1 Testing matrix

Severity: **S1** blocking, **S2** major, **S3** minor.

| Test ID | Feature | Expected | Actual | Status | Severity |
|---|---|---|---|---|---|
| LOG-01 | Fresh guest demo | Opens a new workspace and dashboard | Workspace created, dashboard rendered | Pass | - |
| LOG-02 | Role selection + demo email | Accepts valid demo email, never transmits it | Local-only session; no network call | Pass | - |
| LOG-03 | Restore by saved identifier | Correct workspace restored; invalid ID rejected | Restored prior workspace; invalid ID shows error | Pass | - |
| NAV-01 | Sidebar routes (7) | All render without error | All rendered; headings correct | Pass | - |
| NAV-02 | Direct case URL | Loads that case, no previous-case data | Environmental case showed sul1/acrB, no blaCTX-M | Pass | - |
| NAV-03 | Unknown route | 404 page | "This research path does not exist" | Pass | - |
| GEN-01 | Gene search deep link `?search=mecA` | 1 of 8 shown, input prefilled | 1 of 8 shown; mecA row | Pass | - |
| GEN-02 | Category/family filters | Correct subsets; URL sync | Asserted in unit tests and runtime | Pass | - |
| GEN-03 | Gene drawer | Opens with record details, Escape closes | Opens; focus managed | Pass | - |
| GEN-04 | No-match search | Empty state with reset | Rendered | Pass | - |
| MECH-01 | Six mechanisms render | 6 diagrams, 3 steps each | 6 mechanism cards; data test asserts 3 steps | Pass | - |
| CAS-01 | Case index | 3 cases listed | 3 titles present | Pass | - |
| CAS-02 | Case switching stale data | No previous-case genes | No stale gene shown | Pass | - |
| CAS-03 | Case internal links | Gene/mechanism/reference IDs resolve | Asserted by automated test | Pass | - |
| REF-01 | References deep link `?search=AWaRe` | Input prefilled; 3 matching sources | **Before fix:** 27 of 27 shown, input empty | **Fail → Pass after fix** | S2 |
| REF-02 | Reference search typing | URL and list update; case-insensitive | `0 of 27` for `zzz`; URL `?search=zzz` | Pass | - |
| REF-03 | Reference empty state | Clear-search action resets | Empty state shown; clear removed parameter | Pass | - |
| REF-04 | Search input clamp | Max 120 characters | Slice enforced in page and predicate | Pass | - |
| REF-05 | Unknown URL filters (genes) | Invalid category/family removed | Unit/login behavior verified previously | Pass | - |
| CHT-01 | Dashboard charts render | 6 Recharts surfaces | 6 present | Pass | - |
| CHT-02 | Bar tooltip | Tooltip shows correct family/count | "VanA ligase, Library entries: 1 gene" | Pass | - |
| CHT-03 | Bar totals | Sum of families = 8 genes | Asserted | Pass | - |
| CHT-04 | Mechanism distribution | Values equal marker arrays | Asserted | Pass | - |
| CHT-05 | Radar series | 3 sectors × 5 aligned dimensions, 0 to 100 | Asserted; 3 radar polygons rendered | Pass | - |
| CHT-06 | Family labels | No empty labels; PBP2a suffix stripped | Asserted | Pass | - |
| MIC-01 | Simulated MIC labelling | Every result marked simulated; no dosing language | Asserted; UI disclaimer present | Pass | - |
| MIC-02 | MIC positions on log₂ scale | MIC/breakpoint values exist on scale | Asserted | Pass | - |
| WS-01 | Workspace create | New `rvw-` ID, index and data written | Pass | Pass | - |
| WS-02 | Workspace reload persistence | Bookmarks/notes survive reload | Verified previously and in storage tests | Pass | - |
| WS-03 | Guest A/B/C separation | Each sees only own records | A and B independent; C clean; restore-by-ID correct | Pass | - |
| WS-04 | Clear Guest B only | A and C untouched | A and C unchanged | Pass | - |
| WS-05 | Corrupted record | Safe error; no destructive overwrite | Error banner shown; raw value unchanged | Pass | - |
| WS-06 | Oversized record (>1 MB) | Rejected as invalid | Asserted | Pass | - |
| WS-07 | Duplicate/mismatched index ID | Dropped, not trusted | Asserted | Pass | - |
| WS-08 | Storage quota/wp failure | Clear failure; in-memory data retained | Asserted with throwing store | Pass | - |
| WS-09 | Multi-tab simultaneous use | No lost updates across tabs | **Not executed** | Not tested at Phase 2. Retested in Phase 3A (2026-11-27): a lost update was reproduced and fixed; see `PHASE_3A_UX_REPORT.md` §10.7 | S3 |
| WS-10 | Import/export | Round-trip without cross-workspace merge | **Feature absent** | Not applicable | - |
| SEC-01 | Input length limits | Query ≤ 120; note ≤ 4000; records bounded | Asserted in schema validation | Pass | - |
| SEC-02 | External links | New tab, `noopener noreferrer` | Present in References page | Pass | - |
| SEC-03 | Script injection | React escaping; no `dangerouslySetInnerHTML` | No unsafe HTML found | Pass | - |
| TST-01 | Unit test suite | All tests pass | 44/44 | Pass | - |
| TST-02 | TypeScript strict check | No errors | `tsc -b` clean | Pass | - |
| TST-03 | Production build | Successful | Built in 9.44 s | Pass | - |
| TST-04 | Lint | Existing lint passes | No lint configuration present | Not applicable | S3 |
| TST-05 | Dependency audit | No known vulnerabilities | 0 vulnerabilities | Pass | - |
| PERF-01 | Initial dev load | Responsive | DCL ~181 ms; heap ~28 MB; 576 DOM nodes | Pass | - |
| PERF-02 | Console | No errors/warnings during sweep | No messages found | Pass | - |

### 5.2 Bug detail: REF-01

The References page kept its search in local component state and never read the `?search=` parameter, unlike the gene library. Navigating to `/references?search=AWaRe` displayed all 27 sources with an empty input. Corrective action: search state now derives from `useSearchParams`, updates the URL with `replace`, and uses the same shared predicate module as the gene library. Verified in the running app: input `AWaRe`, `3 of 27 sources`, three AWaRe-related WHO records.

---

## 6. Guest isolation test results

| Step | Expected | Actual |
|---|---|---|
| Guest A saves records | Records stored under A's `rvw-` key | Confirmed |
| Guest B enters | Clean workspace, not A's data | Confirmed |
| Guest B saves different records | B's key only | Confirmed |
| Switch back to A | A's original records restored | Confirmed |
| Switch to Guest C | Neither A nor B data | Confirmed (empty workspace) |
| Reload after switching | Selection and records persist | Confirmed |
| Repeated switching | No cross-contamination | Confirmed across A/B/C |
| Clear Guest B | A and C unaffected | Confirmed |
| Sign-out and return | Session ends; saved workspace recoverable by ID | Session expiry led back to login; fresh guest created a new workspace; return-by-ID restores |
| Corrupted Guest B record | Safe error path; no silent reset | Safe banner; record unchanged until deliberately restored for testing |
| Duplicate identifiers | Not silently merged | Random UUID IDs; index entries with mismatched key/ID dropped |
| Multi-tab | No lost updates | **Not executed** (retested and fixed in Phase 3A §10.7) |

**Limitations (stated, not mitigated away):**

- Browser-local workspaces are a data-separation mechanism, **not secure authentication**. Anyone with access to the browser profile can inspect `localStorage` and `sessionStorage`.
- Storage is last-write-wins. Two tabs editing the same workspace simultaneously could overwrite each other; this phase did not test that scenario.
- Clearing a workspace resets it to default data; it does not delete the index entry.
- No import/export exists, so cross-workspace restore/merge scenarios are impossible by design.

---

## 7. Chart and calculation results

| Calculation | Input | Expected | Result |
|---|---|---|---|
| Gene family bar counts | `genes` (8) | Counts sum to 8 | Pass |
| Family short labels | `familyDistribution` | Non-empty; no `/ PBP2a` suffix | Pass |
| Mechanism distribution | `mechanisms[].markers` | Per-mechanism counts match arrays; hex colors valid | Pass |
| Radar dimensions | `healthSectors[].emphasis` | Equal dimensions and labels; values 0 to 100; unique series names | Pass |
| Sector comparison | 3 sectors | 3 series rendered; no collisions | Pass |
| Dashboard metrics | Bundled arrays | "8 representative genes", 6 mechanisms, 3 cases | Pass |
| Gene search filter | Query/category/family | Substring over name/family/category/classes/function; AND semantics | Pass |
| Reference search | Query | Substring over organization/title/year/DOI/version/type/topics | Pass |
| Bar tooltip | Hover | Family + "1 gene" for VanA ligase | Pass |
| Simulated MIC scale | `micScale` | MIC and breakpoints on scale; interpretation uses "simulated" | Pass |

No arbitrary values were added to complete charts. Charts are derived directly from the exported data arrays, and the derivations are covered by tests. Donut percentage labels were not individually asserted; the underlying distribution values are.

---

## 8. Import / export results

**Not implemented.** No import control, export control, file parsing, or serialisation path exists. Workspace data lives only in `localStorage`/`sessionStorage` under namespaced keys. Consequently there is no import test result to report and no risk of silent cross-workspace merge, but also no portable backup. This is recorded as a missing feature rather than a passed test.

---

## 9. Performance findings

Measured on the Vite dev build in one Chromium tab, no CPU throttling (not a lab benchmark):

- DOM content loaded ~181 ms; JS heap ~28 MB; ~576 DOM nodes.
- Production bundle: main entry 263.90 kB (83.60 kB gzip); lazy Recharts chart chunk 399.66 kB (108.69 kB gzip); other routes 8 to 49 kB each.
- No console errors or warnings during a full route sweep and chart interactions.
- Storage writes are small JSON documents (capped at 1 MB on read); no blocking loops found.

Residual performance risk: the chart chunk is the largest asset and loads when a chart-bearing route opens. It is route-split, not in the initial entry.

---

## 10. Bugs identified

| ID | Description | Severity | Status |
|---|---|---|---|
| BUG-01 | `/references?search=` ignored; deep link showed all sources | S2 | Fixed |
| BUG-02 | mecA note overstated ceftaroline non-susceptibility for all mecA-positive *S. aureus* | S2 (scientific) | Fixed |
| BUG-03 | CARD 2023 title abbreviated/incorrect | S3 | Fixed |
| BUG-04 | WHO AWaRe 2023 record lacked superseded notice; 2025 edition missing | S3 | Fixed |
| BUG-05 | Mechanisms review organization label ambiguous | S3 | Fixed |
| BUG-06 | React Router 6 advisories (from Phase 1) | S2 | Fixed by upgrade to 7.18.7; audit clean |
| BUG-07 | Test files initially failed strict typing; guide test used wrong field | S3 | Fixed |

No functional regression was introduced by these fixes; the route sweep and tests were re-run afterwards.

---

## 11. Corrections implemented

- Shared `src/lib/filtering.ts` predicates for gene and reference search; gene library refactored to use it (behavior preserved) and References page rebuilt on URL search state.
- Scientific wording and metadata corrections listed in §4 and §10.
- Vitest suite added: `src/tests/data.test.ts`, `filtering.test.ts`, `charts.test.ts`, `workspaceStorage.test.ts` (44 tests).
- `npm test` script added; TypeScript config unchanged.

---

## 12. Outstanding issues

1. **Independent scientific review not performed.** No microbiologist has reviewed the content. The checklist is prepared for that purpose.
2. **Multi-tab concurrency untested.** Last-write-wins storage may lose concurrent edits. *(Confirmed in Phase 3A: edits were lost, and fixed by re-hydrating on the `storage` event; see `PHASE_3A_UX_REPORT.md` §10.7. Two genuinely simultaneous tabs were still not exercised.)*
3. **No lint configuration.** There is no ESLint (or other) setup; only TypeScript checking is available.
4. **No automated browser tests committed.** UI checks were executed manually through automation but are not part of the repository test suite; regressions in navigation/focus could go unnoticed.
5. **Import/export absent.** Users cannot back up or transfer a workspace.
6. **Repository not pushed.** No git remote exists and Phase 2 changes are uncommitted; creating/ pushing a private repository requires explicit authorization.
7. **Accessibility was not re-audited** in this phase beyond dialog focus behavior previously verified.
8. **Chart chunk size** (~400 kB raw) is acceptable but is the main load-time cost.
9. **Reference verification depth varies.** 21 of 27 references are metadata-reviewed; 6 are marked source-excerpt-reviewed. Landing-page citations are weaker evidence than the specific ontology records.

---

## 13. Independent scientific review requirements

The following require a microbiology/bioinformatics reviewer before the content is described as scientifically validated:

- Variant-level statements for TEM, SHV, CTX-M, TetA, and AcrB (substrate spectra, ESBL status, expression).
- VanA pathway description (VanH/VanX roles and precursor replacement).
- mecA/PBP2a and anti-MRSA cephalosporin wording.
- sul1 classification as target replacement vs pathway bypass.
- Biofilm tolerance versus heritable resistance framing.
- One Health wording, especially avoidance of implied transmission.
- MIC/breakpoint terminology and the clearly labelled simulated values.
- Appropriateness and currency of every reference for a teaching context.

See `docs/SCIENTIFIC_REVIEW_CHECKLIST.md`. No reviewer approval is claimed anywhere in this project.