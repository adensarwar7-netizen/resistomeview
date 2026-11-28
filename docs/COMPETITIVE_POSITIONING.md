# Competitive positioning

Owner: Aden Sarwar. Sources checked 2026-11-28. Bundled record counts read from the repository on
the same date. The interface string count in section 3 tracks the dictionary and will move as keys
are added; re-run `npm run check:i18n` for the current figure.

Purpose of this file: state, without inflating it, where ResistomeView sits relative to the
established AMR tools that already exist, and where it does not compete with them at all.

Serious, well-maintained AMR tooling already exists. This project does not replace any of it, does
not query any of it, and does not claim to. If you need surveillance-grade data, resistotype
predictions, or breakpoint tables, go to the tools below, not to this application.

---

## 1. What already exists

| Tool | Who runs it | What it actually does | Primary audience | Data scope | Access model |
| --- | --- | --- | --- | --- | --- |
| WHO GLASS | World Health Organization, with regional and country offices and the WHO AMR Surveillance and Quality Assessment Collaborating Centres Network | Standardizes collection, analysis, interpretation and sharing of AMR and antimicrobial use data reported by countries. Launched 22 October 2015, endorsed by WHA68.7 | Member State authorities, public health laboratories, surveillance programme managers, epidemiologists | Clinical isolates from routine patient samples, antimicrobial consumption, emerging resistance, invasive Candida bloodstream infections, gonorrhoea sentinel data, a One Health ESBL E. coli module, point prevalence surveys, burden estimation | Reports published openly. Country-level submission runs through the gated GLASS IT Platform. A public data visualization dashboard is provided under a stated Terms of Use |
| WHONET | WHO Collaborating Centre for Surveillance of Antimicrobial Resistance, Brigham and Women's Hospital, Boston, USA | Free desktop application for managing and analyzing microbiology laboratory data, with antibiogram and resistance trend output. Ships BacLink for importing instrument and laboratory information system data | Clinical, public health, animal health and food laboratories; national surveillance programmes | The laboratory's own isolate and susceptibility records, interpreted against bundled CLSI and EUCAST human and animal breakpoints and epidemiological cutoff values | Free download. Windows 10 and 11. Listed by WHO as a GLASS IT tool |
| CARD | Laboratories of Andrew G. McArthur and Gerry Wright, Michael G. DeGroote Institute for Infectious Disease Research, McMaster University, Canada | Expert-curated reference sequences, SNPs and the Antibiotic Resistance Ontology, plus detection models used by the Resistance Gene Identifier to predict a resistome from sequence | Research bioinformaticians, genomics and surveillance laboratories | Curated AMR gene families, protein sequences, resistance mechanisms, drug classes, precompiled resistomes and allele prevalence for priority pathogens. Monthly releases | Free browse and download for personal, non-commercial research and academic use by people at academic, government or non-profit institutions. Commercial use needs a written licence and a fee. The ontologies are CC-BY 4.0 |
| NCBI AMRFinderPlus | National Center for Biotechnology Information, US National Library of Medicine | Command line and web tool that identifies acquired AMR genes and curated resistance-associated point mutations in protein or assembled nucleotide sequences, plus virulence, biocide, heat, acid and metal resistance genes | Research laboratories, genomic epidemiologists, reference laboratories, public health sequencing programmes | The Pathogen Detection Reference Gene Catalog, gene hierarchy and HMM catalog. NCBI runs it across more than 1,500,000 isolate assemblies | US Government Work, not copyrightable, freely available with no restrictions on present or future use. Attribution requested. Distributed via Bioconda, Docker, binaries and source |
| ResFinder | Center for Genomic Epidemiology, core funded by the Technical University of Denmark, National Food Institute. Described by the centre as entirely non-commercial | Identifies acquired AMR genes in total or partial bacterial sequence, and, with PointFinder and DisinFinder, chromosomal mutations and disinfectant resistance. Produces genotype to phenotype predictions through a phenotype translation table and species panels | Research, veterinary and public health microbiology laboratories | A curated acquired-resistance gene database split by drug class file (beta-lactam, tetracycline, quinolone, aminoglycoside, sulphonamide, colistin, glycopeptide, oxazolidinone and others), with a commit history held since 2018 | Open web server, pip-installable command line tool, Docker image, databases in a public repository. Apache License 2.0 |

Two of these are worth reading before believing anything in this repository. GLASS states what is
actually measured in real populations. CARD states what a gene family does and does not imply.
ResistomeView borrows explanations from both and from a small set of other public sources.

AMR public education is also not an untouched field. WHO publishes AMR and One Health fact sheets
written for general audiences, the WHO AWaRe book is written for non-specialist readers, and CDC,
ECDC and national health bodies run their own public explainers. Nothing here claims otherwise.

---

## 2. The gap this project targets

The gap is not missing data and not missing analytics. The data exists, the analytics exist, and
the five tools above are better at both than anything in this repository could be.

The gap is narrower and is about who can read and connect what already exists:

- A student or curious general reader who opens a CARD ontology record and cannot tell what a
  beta-lactamase actually does, or why detecting one is not the same as a resistant isolate.
- A One Health educator who wants human, animal and environmental compartments explained side by
  side, without assembling that framing themselves out of four different technical resources.
- A reader whose working reading language is Pakistani Urdu and who finds no Urdu layer on any of
  the tools above. Every one of them is English-first; WHONET ships translated interfaces, but the
  GLASS, CARD, AMRFinderPlus and ResFinder documentation and output are English.
- A reader who wants to see which source supports which specific sentence, and what that source
  cannot settle, without reading a paper first.

ResistomeView addresses that reading problem by writing plain-language explanations, tagging each
one with a source and a stated limitation, and offering the same content in English and Urdu.

Stated plainly, and it should be: existing tools could publish this themselves, several publish
something like it, and none of them is obliged to. This is a small supplementary layer, not the
answer to a problem nobody has worked on.

---

## 3. How ResistomeView relates to those tools

It consumes and curates explanations derived from public references, and it points the reader at
the authoritative source for each claim rather than restating the source's data.

What is actually bundled, as counts of records in this repository, not as a database:

| Content | File | Count |
| --- | --- | --- |
| Resistance determinant records | `src/data/genes.ts` | 8 |
| Mechanism records, 3 steps each | `src/data/mechanisms.ts` | 6 |
| Case studies | `src/data/cases.ts` | 3 |
| One Health sector records | `src/data/oneHealth.ts` | 3 |
| Reference records with review status and limitations | `src/data/references.ts` | 27 |
| Investigation topics and evidence-map nodes | `src/data/investigationTopics.ts` | 4 topics, 22 nodes |
| Glossary terms | `src/data/glossary.ts` | 15 |
| Guide sections, simulated MIC results, AWaRe category notes | `src/data/education.ts` | 5, 2, 3 |
| Resistance development stages, layperson framing | `src/i18n/en.ts` `develop.stages` | 5 |
| Interface strings with Urdu counterparts | `src/i18n/`, measured by `npm run check:i18n` | 1021 of 1021 |
| Curated records carrying a prose overlay in Urdu | `src/data/ur/*.ts` | 9 files |

The 27 reference records break down as 15 pointing at CARD, 6 pointing at WHO (AWaRe, One Health,
the AMR fact sheet and the GLASS programme page), 2 pointing at EUCAST, 2 pointing at NCBI, and 2
peer-reviewed reviews. The gene and mechanism records name the specific CARD ontology entries they
were written against: CTX-M, TEM, SHV, mecA, vanA, the VanA cluster, tet(A), sul1, acrB,
AcrAB-TolC, DHFR, OmpF and OmpC, plus the CARD 2023 database paper and the Munita and Arias
mechanisms review. The GLASS programme page is linked from the One Health sectors, the environmental
case and two investigation topics.

Every external link is opened by the reader clicking it, in a new tab, with `rel="noreferrer
noopener"`. The application does not read those pages back.

Honest correction to a claim that would otherwise be made here: the bundled reference set does not
cover all five tools in section 1. WHONET and ResFinder appear nowhere in `src/`. NCBI appears as
the Gene database landing page and a genetics textbook, not as AMRFinderPlus. Adding reference
records for those three would be the straightforward fix, and it has not been done.

Four of the 27 references (`aware-2023`, `aware-2025`, `eucast`, `mdr-definition`) are listed on the
References page but are not attached to any gene, mechanism, case, sector or topic. They support the
collection, not a specific on-screen claim.

---

## 4. What this project deliberately does NOT do

Each item below is checked against the code, with where it is enforced.

- No phenotypic or clinical susceptibility prediction. The interface states that detecting a gene
  shows potential but does not prove a resistant phenotype and is not a clinical result
  (`src/i18n/en.ts`, `investigation.geneNotResistance`). Every gene record carries an
  `interpretationNote` saying the same thing.
- No clinical decisions and no dosing guidance. The stewardship disclaimer states the application
  does not diagnose infections, report clinical susceptibility or prescribe treatment
  (`src/i18n/en/science.ts`, `disclaimerBody`). `src/tests/data.test.ts` asserts the simulated MIC
  interpretation text contains no prescribing or dosing phrasing.
- No diagnostic claims. The footer reads "Educational use only. Not a diagnostic or clinical
  decision tool." (`src/i18n/en.ts`, `footer.educational`).
- No invented confidence scores. Evidence is tagged with a fixed four-value vocabulary
  (`established`, `context-dependent`, `illustrative`, `unverified`, `src/types/index.ts`) and the
  interface states that a level says how a source supports a claim and is not a confidence score.
  `src/tests/investigation.test.ts` asserts the vocabulary is used rather than numeric scores, and
  `src/lib/investigationReport.ts` notes that nothing in a report is inferred or scored.
- No live database queries. There is no `fetch`, `XMLHttpRequest`, `axios`, `WebSocket` or
  `EventSource` call anywhere in `src/`. The MIC explorer is labelled simulated and its values are
  invented teaching figures (`docs/TEST_DATA_PROVENANCE.md`, section 2).
- No patient data. Login is email and role only, with no passwords and no accounts
  (`src/i18n/en.ts`, `login.noPasswordNote`). Workspaces live in `window.localStorage` under an
  `rvw-` identifier (`src/lib/workspaceStorage.ts`). The note field instructs the reader not to
  enter patient identifiers (`src/i18n/en/explore.ts`).
- No external AI or translation services. Urdu is a hand-written overlay merged over the English
  records at read time (`src/data/ur/`, `src/i18n/ur/`, `src/data/localized.ts`); no request leaves
  the browser, and fonts are self-hosted from `public/fonts/` for the same reason
  (`src/index.css`, header comment).
- No redistribution of source data. The bundled prose is original summary, not copied database
  content, and the source is named on each record (`docs/TEST_DATA_PROVENANCE.md`, header).

---

## 5. Honest limitations

- Eight genes, six mechanisms, three cases and three sectors is a teaching sample, not a resistome.
  The tools in section 1 catalog orders of magnitude more, and none of the numbers here should be
  read as prevalence, burden or surveillance output.
- The One Health emphasis indices and the MIC and breakpoint values are invented for the interface.
  They are labelled as such in the UI, but a reader who ignores the labels is unprotected.
- Content review is one maintainer checking each record against its linked public source on a given
  date. `docs/SCIENTIFIC_REVIEW_CHECKLIST.md` states this is a source check by the developer, not
  independent validation, and no independent expert review has taken place.
- `scripts/check-i18n.mjs` proves every English key has a Urdu counterpart and that no Urdu value is
  a copy-paste of the English. It does not prove the Urdu is idiomatic, scientifically well-phrased,
  or current. That is judged by hand.
- Reference currency is manual. CARD releases monthly, EUCAST tables expire and are versioned, and
  the bundled `reviewedAt` dates only say when a person last looked.
- No regulatory status. Not a medical device, not a validated diagnostic or surveillance system, not
  approved or endorsed by WHO, NCBI, McMaster, DTU or any national authority.
- No licence has been chosen for this project and no licence file exists in the repository, so reuse
  terms for its own content are currently undefined.
- Single-maintainer delivery, no hosting published yet, and no usage data, so there is no evidence
  that the plain-language layer actually improves comprehension for anyone.

---

## 6. Evidence and sources

All retrieved 2026-11-28. Where a site states a number, the number is quoted from it rather than
independently recounted.

WHO GLASS:
- https://www.who.int/initiatives/glass: launch date 22 October 2015, WHA68.7 endorsement, technical
  module list (GLASS-AMR, GLASS-AMC, GLASS-EAR, GLASS-FUNGI, EGASP, One Health, PPS-AMU, BURDEN),
  the GLASS IT Platform login, the public dashboard, and the open report series including the Global
  antibiotic resistance surveillance report 2025.
- https://cdn.who.int/media/docs/default-source/antimicrobial-resistance/hq-amr/glass-terms-of-use_2025.pdf:
  reuse terms for GLASS material.

WHONET:
- https://whonet.org/: free desktop Windows application, WHO Collaborating Centre for Surveillance of
  Antimicrobial Resistance at Brigham and Women's Hospital, 54 languages, over 2,300 laboratories in
  over 130 countries, BacLink, and the 2026 CLSI and EUCAST breakpoint bundles.
- Note: the WHO GLASS page describes WHONET as available in 28 languages where whonet.org states 54.
  The figure above uses the software's own site. Not reconciled further.
- https://www.who.int/initiatives/glass: WHONET listed as a GLASS IT tool.

CARD:
- https://card.mcmaster.ca/about: curation model, the Antibiotic Resistance Ontology, RGI, CARD-R,
  the McMaster laboratories of McArthur and Wright, monthly releases, the academic and non-profit
  free use terms, the commercial licence requirement, and the CC-BY 4.0 exception for ontologies.
- https://doi.org/10.1093/nar/gkac920: Alcock et al. 2023, the primary CARD citation, also bundled in
  this app as reference record `card-2023`.

NCBI AMRFinderPlus:
- https://github.com/ncbi/amr/wiki: scope of version 4.2, BLASTP, HMMER and BLASTX methods, the
  gene family hierarchy, the statement that it reports presence and absence and does not infer
  phenotypic resistance, the Reference Gene Catalog links, and the over 1,500,000 assemblies run.
- https://github.com/ncbi/amr/wiki/Licenses: US Government Work public domain notice, and that
  restrictions cannot be placed on its present or future use.
- https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8208984/: Feldgarden et al. 2021, the citation NCBI
  asks for.

ResFinder:
- https://bitbucket.org/genomicepidemiology/resfinder/raw/master/README.md: identification of acquired
  AMR genes in total or partial sequenced isolates, BLAST and KMA methods, PointFinder and DisinFinder
  pairing, species-specific point mutation databases, the CGE web server, and Apache License 2.0.
- https://bitbucket.org/genomicepidemiology/resfinder_db/raw/master/README.md: drug class database
  files, `phenotypes.txt` as a genotype to phenotype translation table, species panels, and the
  database history from 2018.
- https://genomicepidemiology.org/: the Center for Genomic Epidemiology described as entirely
  non-commercial and core funded by the Technical University of Denmark.
- https://doi.org/10.1093/jac/dkaa345: Bortolaia et al. 2020, ResFinder 4.0.

Repository evidence for this document:
- `src/data/genes.ts`, `mechanisms.ts`, `cases.ts`, `oneHealth.ts`, `references.ts`,
  `investigationTopics.ts`, `education.ts`, `glossary.ts`: the counts in section 3.
- `src/types/index.ts`: the four-value evidence classification.
- `src/lib/investigationReport.ts`, `src/components/InvestigationStudio.tsx`: report assembly,
  provenance lines, and the outbound reference links.
- `src/tests/data.test.ts`, `src/tests/investigation.test.ts`: referential integrity, HTTPS-only
  links, the no-scoring assertion, and the no-prescribing-language assertion.
- `src/i18n/en.ts`, `src/i18n/en/science.ts`, `src/i18n/en/explore.ts`, `src/i18n/core.ts`:
  disclaimers, the not-a-confidence-score wording, the patient identifier instruction, and
  `directionFor` returning `rtl` for Urdu.
- `src/lib/workspaceStorage.ts`: `rvw-` key format, `window.localStorage`, and the size cap.
- `src/index.css`: self-hosted fonts.
- `scripts/check-typography.mjs`, `scripts/check-i18n.mjs`: the two automated text checks.
- `docs/TEST_DATA_PROVENANCE.md`, `docs/SCIENTIFIC_REVIEW_CHECKLIST.md`: simulated versus sourced
  content, and the developer-check disclaimer.

Not verified, and deliberately not claimed anywhere in this file:
- Any measure of whether the plain-language or Urdu layer improves reader comprehension. No usage
  data exists.
- Whether any of the five tools has evaluated, endorsed, or is aware of this project. None has.
- Whether the reference currency of the 27 bundled records holds past the `reviewedAt` dates of
  2026-11-27 recorded in `src/data/references.ts`.
