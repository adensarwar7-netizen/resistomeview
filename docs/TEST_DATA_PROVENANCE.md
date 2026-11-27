# ResistomeView — Test Data and Reference Provenance

Retrieval / review date for all sources below: **2026-11-27**.

ResistomeView bundles short, original educational summaries in TypeScript. It does **not** redistribute database dumps, surveillance datasets, patient data, or third-party text beyond brief factual summaries. External pages are linked for the reader and open only on request.

---

## 1. Authentic reference records

The full records (descriptions, topics, per-source limitations, review status) live in `src/data/references.ts`. Status key:

- **metadata-reviewed** — title, organization, URL, type, and year/version compared with the public source.
- **source-excerpt-reviewed** — the above plus a check of the relevant page content against the application's wording.

Usage condition for all rows: linked, not copied wholesale. Specific licences were **not asserted** in the application; confirm each publisher's reuse terms before redistributing any content.

| ID | Source | Type | Year / version | Status | URL |
|---|---|---|---|---|---|
| who-amr | WHO — Antimicrobial resistance fact sheet | Fact sheet | 2026-07-16 | source-excerpt-reviewed | https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance |
| aware | WHO — The WHO AWaRe antibiotic book | Book | 2022 | source-excerpt-reviewed | https://www.who.int/publications/i/item/9789240062382 |
| aware-2023 | WHO — AWaRe classification 2023 (superseded for current use) | Technical document | 2023 | metadata-reviewed | https://www.who.int/publications/i/item/WHO-MHP-HPS-EML-2023.04 |
| aware-2025 | WHO — Essential medicines 2025 / AWaRe classification | Technical document | 2025-09-05 | source-excerpt-reviewed | https://www.who.int/publications/i/item/B09489 |
| one-health | WHO — One Health fact sheet | Fact sheet | 2026-05-08 | source-excerpt-reviewed | https://www.who.int/news-room/fact-sheets/detail/one-health |
| glass | WHO — GLASS programme | Programme | live | metadata-reviewed | https://www.who.int/initiatives/glass |
| card | CARD — Comprehensive Antibiotic Resistance Database | Database | live | metadata-reviewed | https://card.mcmaster.ca/ |
| card-2023 | Alcock et al. — CARD 2023 (Nucleic Acids Research) | Journal article | 2023 | metadata-reviewed | https://doi.org/10.1093/nar/gkac920 |
| card-ctx-m | CARD ontology — CTX-M | Database record | live | metadata-reviewed | https://card.mcmaster.ca/ontology/36025 |
| card-tem | CARD ontology — TEM | Database record | live | metadata-reviewed | https://card.mcmaster.ca/ontology/36023 |
| card-shv | CARD ontology — SHV | Database record | live | metadata-reviewed | https://card.mcmaster.ca/ontology/36024 |
| card-meca | CARD ontology — mecA | Database record | live | metadata-reviewed | https://card.mcmaster.ca/ontology/36911 |
| card-vana | CARD ontology — vanA | Database record | live | metadata-reviewed | https://card.mcmaster.ca/ontology/36019 |
| card-vana-cluster | CARD ontology — VanA cluster | Database record | live | metadata-reviewed | https://card.mcmaster.ca/ontology/36375 |
| card-teta | CARD ontology — tet(A) | Database record | live | metadata-reviewed | https://card.mcmaster.ca/ontology/36304 |
| card-sul1 | CARD ontology — sul1 | Database record | live | metadata-reviewed | https://card.mcmaster.ca/ontology/36549 |
| card-acrb | CARD ontology — acrB | Database record | live | metadata-reviewed | https://card.mcmaster.ca/ontology/36355 |
| card-acrab-tolc | CARD ontology — AcrAB-TolC | Database record | live | metadata-reviewed | https://card.mcmaster.ca/ontology/36523 |
| card-dhfr | CARD ontology — DHFR | Database record | live | metadata-reviewed | https://card.mcmaster.ca/ontology/37617 |
| card-ompf | CARD ontology — OmpF | Database record | live | metadata-reviewed | https://card.mcmaster.ca/ontology/36404 |
| card-ompc | CARD ontology — OmpC | Database record | live | metadata-reviewed | https://card.mcmaster.ca/ontology/41238 |
| eucast | EUCAST — Clinical breakpoint tables | Guide | v16.1, valid to 2026-12-31 | source-excerpt-reviewed | https://www.eucast.org/bacteria/clinical-breakpoints-and-interpretation/clinical-breakpoint-tables/ |
| eucast-mic | EUCAST — Broth microdilution reading guide | Guide | v5.0, 2024 | source-excerpt-reviewed | https://www.eucast.org/fileadmin/eucast/pdf/MIC/Reading_guide_BMD_v_5.0_2024.pdf |
| ncbi-gene | NCBI — Gene database | Database | live | metadata-reviewed | https://www.ncbi.nlm.nih.gov/gene/ |
| ncbi-genetics | NCBI Bookshelf — An Introduction to Genetic Analysis, 7th ed. | Textbook | 2000 | metadata-reviewed | https://www.ncbi.nlm.nih.gov/books/NBK21830/ |
| mechanisms-review | Munita & Arias — Mechanisms of Antibiotic Resistance (Microbiology Spectrum) | Journal article | 2016 | metadata-reviewed | https://doi.org/10.1128/microbiolspec.VMBF-0016-2015 |
| mdr-definition | Magiorakos et al. — MDR/XDR/PDR definitions (CMI) | Journal article | 2012 | metadata-reviewed | https://doi.org/10.1111/j.1469-0691.2011.03570.x |

Known limitations are stored per reference and displayed in the References page. Key general limitations: family-level ontology records do not define variant phenotypes; WHO categories are stewardship/monitoring tools, not breakpoints; EUCAST tables are versioned and must be rechecked; the mechanism review is broad and dated 2016.

---

## 2. TEST DATA — simulated or invented

The following are **invented for teaching and software testing**. They are not surveillance statistics, clinical measurements, or EUCAST/CLSI breakpoints.

| Dataset | Location | Contents | Labelling | Notes |
|---|---|---|---|---|
| Simulated MIC results | `src/data/education.ts` → `simulatedMicResults` | Two invented results: "Simulated Agent A" (MIC 0.5, illustrative breakpoint 2), "Simulated Agent W" (MIC 16, illustrative breakpoint 8) | UI heading "Illustrative MIC & breakpoint comparison"; disclaimer "invented for teaching… not EUCAST or CLSI" | Interpretation text uses "simulated"; no dosing language |
| MIC dilution scale | `src/data/education.ts` → `micScale` | 0.25, 0.5, 1, 2, 4, 8, 16, 32 | Axis only | Values are conventional doubling steps, not a claim of a specific standard |
| Radar emphasis indices | `src/data/oneHealth.ts` → `healthSectors[].emphasis` | Invented 0–100 indices for five dimensions across three sectors | References page states radar indices are simulated | Not surveillance data |
| Case study isolates | `src/data/cases.ts` | Conceptually framed organisms (e.g., "representative clinical isolate", "conceptual environmental bacterial communities") | Case classifications and limitations mark them illustrative | No real patient, location, count, or event |
| Gene/mechanism summaries | `src/data/genes.ts`, `mechanisms.ts` | Original educational paraphrases of linked sources | Classification and limitations displayed | Not verbatim source text |
| Workspace demo records | Browser storage | User-generated bookmarks/notes during testing | Not scientific data | Test artifacts; only default records are shipped |

No file import, export, telemetry, or external API is used. No project content is sent to third-party services.

---

## 3. Separation rules applied

- Simulated data lives in dedicated education/one-health/case structures and is labelled in the UI and in automated tests.
- Authentic reference records are kept in `src/data/references.ts` with per-record review status and limitations.
- Gene/mechanism records reference authentic sources by ID; the referential integrity is enforced by automated tests (`src/tests/data.test.ts`).
- The application never presents a simulated record with a source citation, and never cites a source it does not link.
- If evidence is insufficient for a claim, the UI shows a limitation instead of filling the gap.

---

## 4. Reproducing the checks

```bash
npm test          # 44 Vitest checks: data integrity, filtering, charts, workspace storage
npx tsc -b        # strict TypeScript check
npm run build     # production build
npm audit         # dependency advisories
```

Source verification itself is manual and is tracked in `docs/SCIENTIFIC_REVIEW_CHECKLIST.md`; automated tests check structure, not biological truth.