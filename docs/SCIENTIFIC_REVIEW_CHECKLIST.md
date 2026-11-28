# ResistomeView: Independent Scientific Review Checklist

Prepared 2026-11-27 for a microbiology or bioinformatics academic reviewer. This checklist is **not** evidence of review. No professor, reviewer, or institution has approved this content.

Refreshed 2026-11-28: every row now names the file and line range that holds the wording being reviewed, and two new sections (K and L) cover the material merged after the checklist was first written, the Discover & Play animations and Resistome Quest.

**Status legend**

- **Verified against source**: the development process compared the claim with the linked public source on 2026-11-27 (CARD ontology record, WHO page, EUCAST table, or peer-reviewed article). This is a source check by the developer, not independent validation.
- **Requires expert review**: the claim is plausible and referenced but depends on nuance, variant-level evidence, or terminology that needs expert judgement.
- **Requires correction**: a known error that must be fixed before educational use.

Current status: 0 items marked "Requires correction". One item (mecA/ceftaroline) was corrected during Phase 2 and is marked verified with a request to confirm the wording. Sections J, K and L are entirely unreviewed: every row in them is marked "Requires expert review". Section J is the Phase 3A plain-language glossary (added 2026-11-27), whose entries carry no `EvidenceMetadata` and therefore no claim-level references. Sections K and L (added 2026-11-28) cover the five Discover & Play animations and the Resistome Quest mission, neither of which has any citation attached to its content today.

Reference IDs refer to `src/data/references.ts`; full metadata is in `docs/TEST_DATA_PROVENANCE.md`. A row whose supporting reference is "-" has no reference attached in the application, which is itself a finding for the reviewer.

---

## Evidence locations

Line ranges are given so a reviewer can open the exact wording rather than search the repository. They describe the files at commit `7ab4ef8` on `main` (2026-11-28) and will drift as the files change; the record `id` on the first line of each range is the stable pointer.

| Section | Content | Repository location |
|---|---|---|
| A | Eight curated gene records | `src/data/genes.ts:4-116` |
| B | Six mechanism records with staged diagrams | `src/data/mechanisms.ts:4-118` |
| C | Three conceptual case studies | `src/data/cases.ts:4-74` |
| D | Genotype versus phenotype guidance | `src/data/cases.ts`, `src/data/education.ts:3-109` (guide sections), `src/i18n/en.ts` `develop` and `learn` blocks |
| E | Simulated MIC results, MIC scale, AWaRe categories | `src/data/education.ts:111-176`, `src/components/MicExplorer.tsx`, `src/pages/StewardshipPage.tsx` |
| F | Three One Health sectors and radar indices | `src/data/oneHealth.ts:4-87`, `src/pages/OneHealthPage.tsx` |
| G | Reference records and verification depth | `src/data/references.ts:3-353`, `docs/TEST_DATA_PROVENANCE.md` |
| H | Provenance statements for all bundled data | `docs/TEST_DATA_PROVENANCE.md`, plus the `evidence` field inside each record in `src/data/` |
| I | Educational-use boundary statements | `src/i18n/en.ts:130` (persistent footer), `src/i18n/en/science.ts:135-160`, `src/components/AppShell.tsx:237-240`, `src/pages/LoginPage.tsx` |
| J | Plain-language glossary terms | `src/data/glossary.ts:4-140` |
| K | Discover & Play animation media, captions and notes | `src/data/discoverPlay.ts:18-76`, `src/i18n/en.ts:508-539`, `src/i18n/ur.ts` `discoverPlay.videos`, `src/components/DiscoverPlayPlayer.tsx`, `public/videos/`, `public/posters/` |
| L | Resistome Quest isolate data, tests, verdicts | `src/features/resistome-quest/data/isolateK7.ts`, `src/features/resistome-quest/game-engine/verdictEvaluator.ts`, `src/features/resistome-quest/translations/en.ts:52-85` and `:206-253` and `:333-372` and `:432-458`, mirrored in `translations/ur.ts` |

The Urdu wording for sections A to J sits in `src/data/ur/` (record text) and `src/i18n/ur.ts` (interface text). Row I4 is the only row covering it, and it needs a language reviewer rather than a microbiologist.

---

## A. Gene annotations

**Where the wording lives.** `src/data/genes.ts`, one record per gene: bla-ctx-m `4-17`, bla-tem `18-31`, bla-shv `32-45`, mecA `46-59`, vanA `60-73`, tetA `74-87`, sul1 `88-101`, acrB `102-115`. Inside a record, `name` and `family` carry the identity claim, `function` and `mechanismSummary` the mechanism claim, `interpretationNote` the genotype-to-phenotype caveat, `oneHealth` the organism and compartment context, `classification` the strength label, and `referenceIds` plus `limitations` the citation. Each record is rendered unchanged by `src/pages/GeneLibraryPage.tsx` and `src/pages/ExplorerPage.tsx`. The Urdu equivalents are the matching records in `src/data/ur/genes.ts`.

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| A1 | blaCTX-M identity and family | Class A extended-spectrum β-lactamase family; hydrolyses many penicillins and extended-spectrum cephalosporins | card-ctx-m, card-2023, mechanisms-review | Is the family-level framing appropriately conservative for teaching? | Verified against source |
| A2 | blaCTX-M phenotype caveat | Detection is a determinant signal; variant, expression, host, and susceptibility testing are needed | card-ctx-m | Is anything omitted that would materially change interpretation? | Requires expert review |
| A3 | blaTEM identity | Class A β-lactamase; individual variants differ, some are ESBLs; inhibitor susceptibility is variant-dependent | card-tem, mechanisms-review | Are the ESBL/inhibitor statements precisely worded for a student audience? | Verified against source |
| A4 | blaTEM scope | "Not every blaTEM variant is an ESBL" | card-tem | Confirm that the app never implies family = ESBL | Requires expert review |
| A5 | blaSHV identity | Class A β-lactamase found in several species; particular variants have extended-spectrum activity | card-shv | Are the species/context statements sufficiently qualified? | Verified against source |
| A6 | mecA identity and mechanism | Encodes PBP2a, an alternative cell-wall enzyme with low β-lactam affinity | card-meca, mechanisms-review | Confirm PBP2a description and target-alteration classification | Verified against source |
| A7 | mecA and anti-MRSA cephalosporins | Ceftaroline/ceftobiprole are active against many MRSA strains, but resistance occurs and susceptibility must be tested | card-meca | Review the revised wording; the earlier blanket non-susceptibility statement was removed | Requires expert review |
| A8 | vanA identity | VanA ligase in a multi-enzyme pathway producing D-Ala-D-Lac precursors; VanH supplies D-lactate, VanX removes D-Ala-D-Ala | card-vana, card-vana-cluster | Confirm accessory-enzyme roles and that "does not remodel existing termini by itself" is accurate | Requires expert review |
| A9 | tetA identity | Tetracycline efflux transporter (major facilitator superfamily); spectrum varies among variants | card-teta | Confirm MFS assignment and variant caveat | Verified against source |
| A10 | sul1 identity | Sulfonamide-insensitive DHPS allowing folate synthesis to continue | card-sul1 | Confirm DHPS naming and function | Verified against source |
| A11 | acrB identity | Transporter component of the AcrAB-TolC RND efflux system; often chromosomal/intrinsic | card-acrb, card-acrab-tolc | Confirm the intrinsic/acquired framing for teaching | Verified against source |
| A12 | Gene nomenclature | Identifiers shown as blaCTX-M, blaTEM, blaSHV, mecA, vanA, tetA, sul1, acrB | ncbi-gene, card ontology records | Are capitalization/italics conventions acceptable for this educational context? | Requires expert review |

## B. Molecular mechanism explanations

**Where the wording lives.** `src/data/mechanisms.ts`, one record per mechanism: enzymatic-inactivation `4-22`, target-alteration `23-41`, reduced-permeability `42-60`, active-efflux `61-79`, pathway-bypass `80-98`, biofilm-tolerance `99-118`. Inside a record, `title` and `shortTitle` carry the classification name, `description` the mechanism claim, `significance` the variant and magnitude caveat, `markers` the example genes, `steps` the diagram narration (three stages per record, immediately after `limitations` in each block), and `referenceIds` plus `limitations` the citation. `src/pages/MechanismsPage.tsx` renders them; the animated diagrams live in `src/components/` and repeat the same `steps` text. Urdu: `src/data/ur/mechanisms.ts`.

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| B1 | Enzymatic inactivation | β-lactamase opens the β-lactam ring, reducing target inhibition | mechanisms-review, CARD records | Is the simplified chemistry acceptable without overstating "inactivation"? | Verified against source |
| B2 | Target alteration | Target changed, replaced, or protected while retaining function; PBP2a, altered precursors, drug-insensitive DHFR | mechanisms-review, card-meca, card-vana-cluster, card-dhfr | Are the examples correctly grouped? | Requires expert review |
| B3 | Reduced permeability | Envelope changes lower entry; porins such as OmpF/OmpC are not a phenotype | card-ompf, card-ompc, mechanisms-review | Is "OmpF/OmpC are porins, not a phenotype" still the best teaching phrasing? | Verified against source |
| B4 | Active efflux | Transporters export drugs, lowering intracellular accumulation; expression and regulation matter | card-acrb, card-acrab-tolc, card-teta | Confirm that "intrinsic or acquired" is correctly applied to examples | Requires expert review |
| B5 | Pathway bypass / replacement | Drug-insensitive replacement enzyme sustains an essential step; overlaps with target replacement (sul1, DHFR) | card-sul1, card-dhfr, mechanisms-review | Is sul1 best classified as bypass, or should the app lead with target replacement? | Requires expert review |
| B6 | Biofilm-associated tolerance | Community phenotypes, gradients, and persisters increase survival without a stable MIC shift; not heritable resistance | mechanisms-review | Confirm that tolerance/resistance language meets current consensus | Requires expert review |

## C. Organism associations

**Where the wording lives.** `src/data/cases.ts`: esbl `4-26`, environmental-surveillance `27-49`, efflux `50-73`. The organism claim sits in `organism`, the gene and mechanism links in `geneIds` and `mechanismIds`, and the qualification language in `explanation`, `oneHealth`, `interpretation` and `limitations`. `classification` is `illustrative` on all three records, and `src/pages/CaseStudyPage.tsx` renders that label beside the narrative. Urdu: `src/data/ur/cases.ts`.

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| C1 | ESBL case organism | "Klebsiella pneumoniae, representative clinical isolate" (conceptual) | card-ctx-m, mechanisms-review | Is the representative-organism framing clear enough that it is not patient data? | Verified against source |
| C2 | Efflux case organism | "Representative Gram-negative bacteria, including E. coli" | card-acrb, card-acrab-tolc | Confirm AcrAB-TolC relevance phrasing | Verified against source |
| C3 | Environmental case | "Conceptual environmental bacterial communities"; no host attribution | one-health, card-sul1 | Are host/viability caveats sufficient? | Requires expert review |
| C4 | Staphylococcal mecA context | mecA significance depends on host and genomic context | card-meca | Should the app mention specific species limits more explicitly? | Requires expert review |
| C5 | Enterococcal/staphylococcal vanA context | High-priority marker; accessory genes, species, and phenotype required | card-vana, card-vana-cluster | Confirm the wording does not imply vanA alone equals VRE | Requires expert review |

## D. Genotype versus phenotype interpretation

**Where the wording lives.** The distinction is stated in three places that must stay consistent: `interpretationNote` in each record of `src/data/genes.ts:4-115`, `interpretation` and `explanation` in each record of `src/data/cases.ts:4-73`, and the staged guide narrative in `src/data/education.ts:3-109` as rendered by `src/pages/DevelopPage.tsx`. The AMR Gene Explorer result wording is in the `pages`, `learn` and `common` blocks of `src/i18n/en.ts:22-488` and the matching blocks of `src/i18n/ur.ts`.

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| D1 | Presence vs expression vs phenotype | Three kinds of evidence; one does not automatically prove the next | ncbi-genetics, mechanisms-review | Is the three-way distinction pedagogically and scientifically sound? | Verified against source |
| D2 | No automatic resistance call | Gene detection supports a determinant but not a standalone clinical resistance call | card-2023, mechanisms-review | Review whether any remaining sentence could be read as "gene = resistant" | Requires expert review |
| D3 | Single mechanism vs MDR | No MDR inference from one determinant; MDR definitions available | mdr-definition | Should MDR terminology be introduced more explicitly in cases? | Requires expert review |
| D4 | Acquired vs intrinsic resistance | acrB may be intrinsic; MDR definition paper distinguishes acquired non-susceptibility | card-acrb, mdr-definition | Confirm consistency across case and gene text | Requires expert review |
| D5 | Biofilm tolerance vs heritable resistance | Survival does not establish a heritable mechanism or MIC shift | mechanisms-review | Confirm against current biofilm literature | Requires expert review |

## E. MIC and breakpoint terminology

**Where the wording lives.** `src/data/education.ts:111-129` holds the two simulated results (labels, MIC, illustrative breakpoint, interpretation sentence), `:130` the log2 scale `micScale`, `:132-154` the AWaRe categories with their `principle` sentences, and `:156-177` the five term definitions including "Susceptible, increased exposure (I)". `src/components/MicExplorer.tsx` renders the MIC and breakpoint comparison, and `src/pages/StewardshipPage.tsx` renders the AWaRe and terminology blocks. Both keep their "simulated" and "illustrative" wording in the UI, not only in the data.

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| E1 | Simulated MIC values | Invented values on a log₂ scale, explicitly labelled "invented for teaching"; not EUCAST/CLSI | eucast, eucast-mic | Confirm that the labelling is unambiguous in every view | Verified against source |
| E2 | Breakpoint terminology | "Illustrative breakpoint"; AWaRe category does not determine breakpoint or phenotype | eucast, aware-2025 | Confirm the distinction between breakpoint, category, and phenotype | Requires expert review |
| E3 | MIC scale | 0.25 to 32 mg/L doubling series | eucast-mic | Is the scale range pedagogically representative? | Requires expert review |
| E4 | No treatment advice | No dosing, prescribing, or patient-specific recommendation anywhere | eucast, aware-2025 | Full-text review for any inadvertent recommendation | Requires expert review |

## F. One Health scientific claims

**Where the wording lives.** `src/data/oneHealth.ts`: human `4-31`, animal `32-59`, environment `60-86`. The framework statement is `description`, the sector activity list is `surveillance` and `examples`, the caveat that governs every radar value is `connectionNote`, the invented 0 to 100 values are `emphasis`, and `classification` is `context-dependent` with the invented-values warning in `limitations`. `src/pages/OneHealthPage.tsx` renders the sectors and the radar together. Urdu: `src/data/ur/oneHealth.ts`.

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| F1 | One Health framing | Human, animal, and environmental health are interconnected; shared detection does not prove transmission direction or risk | one-health | Confirm the framework summary and caveat wording | Verified against source |
| F2 | Sector radar values | Illustrative indices (not surveillance statistics) | one-health (framework only) | Are the numbers clearly presented as illustrative everywhere? | Requires expert review |
| F3 | Environmental AMR case | Gene abundance ≠ viable resistant cells; host attribution and methods matter | card-sul1, one-health, glass | Confirm qPCR/viability caveats | Requires expert review |
| F4 | Surveillance claims | GLASS described as a surveillance programme, not a source of local denominators | glass | Is the programme description appropriately limited? | Verified against source |

## G. Scientific references and provenance

**Where the wording lives.** `src/data/references.ts:3-353` holds 27 records with `organization`, `title`, `url`, `sourceType`, `publishedAt`, `version`, `validUntil`, `reviewedAt`, `verificationStatus` and `limitations`; `referenceById` at `:355` is what the pages resolve. `src/pages/ReferencesPage.tsx` renders the list and the status label. The per-record review depth claimed in G7 is recorded in `docs/TEST_DATA_PROVENANCE.md` and in `src/tests/` data-integrity assertions.

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| G1 | CARD ontology links | 13 gene/pathway records linked at `card.mcmaster.ca/ontology/...` | card-ctx-m … card-ompc | Are the linked ontology records the right evidence level for each claim? | Requires expert review |
| G2 | CARD 2023 citation | Alcock et al., Nucleic Acids Research, 2023, DOI 10.1093/nar/gkac920 | card-2023 | Confirm full citation formatting if exported | Verified against source |
| G3 | WHO AWaRe currency | 2023 record marked superseded; 2025 edition added | aware, aware-2023, aware-2025 | Confirm the 2025 record is the appropriate current citation | Verified against source |
| G4 | EUCAST currency | Version 16.1, valid until 2026-12-31 | eucast | Confirm the table version at the time of any future use | Requires expert review |
| G5 | Mechanisms review | Munita & Arias, Microbiology Spectrum, 2016 | mechanisms-review | Is a 2016 review adequate for current mechanism teaching? | Requires expert review |
| G6 | MDR definitions | Magiorakos et al., CMI, 2012 | mdr-definition | Confirm continued use of the interim standard definitions | Verified against source |
| G7 | Metadata verification depth | 21 references metadata-reviewed; 6 source-excerpt-reviewed | references.ts | Are landing-page references sufficient, or should specific records replace them? | Requires expert review |
| G8 | No fabricated attribution | Reference titles, organizations, and URLs were compared with the stated public sources during development on 2026-11-27; availability and content can change | references.ts | Spot-check during review; confirm no drift since retrieval | Verified against source |

## H. Data provenance and simulated data

**Where the wording lives.** `docs/TEST_DATA_PROVENANCE.md` is the single provenance statement for the bundled content. The labels it refers to are fields on the records themselves: `classification` (`established`, `context-dependent`, `illustrative`) plus `referenceIds` and `limitations` in `src/data/genes.ts`, `src/data/mechanisms.ts`, `src/data/cases.ts`, `src/data/oneHealth.ts` and `src/data/references.ts`, and the invented values in `src/data/education.ts:111-154` and `src/data/oneHealth.ts` (`emphasis`). `src/tests/data.test.ts` asserts the structure of those fields, not their biology.

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| H1 | Bundled datasets | Curated local TypeScript summaries, not imported surveillance datasets | docs/TEST_DATA_PROVENANCE.md | Confirm that curation choices are transparent | Requires expert review |
| H2 | Simulated MIC dataset | Two invented results, labelled simulated in UI and tests | docs/TEST_DATA_PROVENANCE.md | Confirm separation from authentic data is adequate | Verified against source |
| H3 | Radar/emphasis indices | Invented illustrative values | docs/TEST_DATA_PROVENANCE.md | Confirm labelling as illustrative | Verified against source |
| H4 | Conceptual cases | No real isolates, patients, locations, counts, or events | docs/TEST_DATA_PROVENANCE.md | Confirm case narratives cannot be mistaken for findings | Verified against source |

## I. Educational limitations

**Where the wording lives.** The boundary is asserted in four places: the persistent footer string `src/i18n/en.ts:130` (`footer.educational`, rendered by `src/components/AppShell.tsx:238`), the References page statements `src/i18n/en/science.ts:135-160` (`descriptionSimple`, `descriptionScientific`, `aboutProtocolBody`), the Investigation Studio caveat `src/i18n/en.ts:280` (`geneNotResistance`), and the sign-in notice `src/i18n/en.ts:180` (`login.disclaimer`) shown by `src/pages/LoginPage.tsx`. The interface dictionary is split, so a full-text review must cover `src/i18n/en.ts`, `src/i18n/en/*.ts`, `src/i18n/ur.ts`, `src/i18n/ur/*.ts` and `src/data/ur/`.

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| I1 | Educational-use boundary | Not a clinical database; no diagnosis, susceptibility reporting, prescribing, or professional replacement | aware-2025, eucast, who-amr | Review disclaimer completeness | Verified against source |
| I2 | Presence caveat | Gene presence alone does not establish phenotypic resistance | card-2023, mechanisms-review | Confirm consistency in all modules | Requires expert review |
| I3 | Non-operational content | No protocols for engineering resistance or optimising resistant organisms | - | Confirm no operational detail slipped into examples | Requires expert review |
| I4 | Bilingual content | English and Urdu guide sections | - | Urdu scientific terminology requires a language reviewer | Requires expert review |

## J. Phase 3A plain-language glossary (added 2026-11-27, entirely unreviewed)

**Where the wording lives.** `src/data/glossary.ts:4-140`, fifteen records of nine lines each. Within a record, `label` is the layperson name, `term` the scientific name, `plain` the sentence a student actually reads in a `TermHint`, `scientific` the formal definition, `example` the worked instance, and `deeper` the qualification. The accuracy-bearing claim in every row below is the `plain` plus `deeper` pair. Records appear at `4` resistance-gene, `13` efflux-pump, `22` enzyme-inactivation, `31` target-modification, `40` mic, `49` breakpoint, `58` evidence-layers, `67` gene-transfer, `76` plasmid, `85` one-health, `94` aware, `103` esbl, `112` surveillance, `121` resistome, `130` susceptibility-testing, and are surfaced by `src/pages/GlossaryPage.tsx` and the `TermHint` component. There is no `referenceIds`, `classification` or `limitations` field on a glossary record, which is finding J16.

Fifteen terms were added in `src/data/glossary.ts` for the Simple View `TermHint` panels. Each entry pairs a familiar-language label with the correct scientific term, a short example, and a "deeper" qualification. **None of this wording has been reviewed by a domain expert**, and, unlike gene, mechanism, and case records, glossary entries carry no `EvidenceMetadata` and therefore no claim-level reference links.

| # | Term (`id`) | Plain label → scientific term | Accuracy-bearing claim to check | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|---|
| J1 | `resistance-gene` | "Resistance gene" → Antimicrobial resistance determinant | Detection shows potential, not proof; context, expression, and host all matter | card-2023 | Is "gives it a way to survive an antibiotic" too strong for a determinant that may be silent? | Requires expert review |
| J2 | `efflux-pump` | "Pumping medicine out" → Efflux pump | Efflux usually raises the MIC modestly and rarely explains high-level resistance alone | card-acrab-tolc, card-teta | Confirm the magnitude claim and the "acts together with reduced uptake" framing | Requires expert review |
| J3 | `enzyme-inactivation` | "Destroying the medicine" → Enzymatic inactivation or modification | Hydrolysis or modification stops effective target binding; inhibitor combinations do not restore activity against all classes | mechanisms-review | Is "breaks the medicine apart" acceptable given that modification (not only hydrolysis) is included? | Requires expert review |
| J4 | `target-modification` | "Changing the target" → Target alteration or replacement | Some newer beta-lactams do bind PBP2a, so alteration does not imply class-wide resistance | card-meca, card-dhfr | Confirm the PBP2a exception wording and the mutation/acquisition split | Requires expert review |
| J5 | `mic` | "Lowest effective amount" → Minimum inhibitory concentration | Lowest concentration preventing visible growth of a standardised inoculum; method-dependent | eucast-mic | Is "lowest effective amount" misleading, since MIC is an in-vitro endpoint, not a therapeutic dose? | Requires expert review |
| J6 | `breakpoint` | "Cut-off for the result" → Clinical breakpoint | Threshold set by a standards body for a defined dosing scenario; not a biological constant | eucast | Confirm that the dosing-scenario qualification is sufficient for a lay reader | Requires expert review |
| J7 | `evidence-layers` | "Finding, switching on, and actually resisting" → Genotype, expression, phenotype | Three distinct evidence layers; discordance is expected and points to follow-up testing | ncbi-genetics, mechanisms-review | Does the plain phrasing preserve the presence ≠ expression ≠ phenotype distinction without implying a fixed sequence? | Requires expert review |
| J8 | `gene-transfer` | "Sharing instructions between microbes" → Horizontal gene transfer | Transformation, transduction, conjugation; a shared gene is not proof of a transmission event | mechanisms-review | Confirm the three routes and the "shared genetic pool" caveat | Requires expert review |
| J9 | `plasmid` | "Travelling DNA ring" → Plasmid | Extrachromosomal, usually circular, self-replicating; host range and copy number affect spread and expression | card-2023 | Is "usually circular" adequately qualified given linear plasmids? | Requires expert review |
| J10 | `one-health` | "People, animals, and the environment together" → One Health | Shared detections do not establish direction, route, or timing of transfer | one-health | Confirm alignment with current tripartite/quadpartite framing (the entry mentions plant health) | Requires expert review |
| J11 | `aware` | "Careful-use groups for antibiotics" → WHO AWaRe classification | Access/Watch/Reserve describe use priorities, not an indication for an individual patient | aware-2025 | Confirm the Reserve-group example wording and that no patient-level advice is implied | Requires expert review |
| J12 | `esbl` | "Broad-spectrum medicine-destroying enzymes" → Extended-spectrum beta-lactamase | Hydrolyses oxyimino-cephalosporins, usually penicillins, not cephamycins or carbapenems; mostly clavulanate-inhibited in vitro; gene ≠ phenotype | card-ctx-m | Review the substrate-scope sentence in full; it is the most technical claim in the glossary | Requires expert review |
| J13 | `surveillance` | "Tracking patterns over time" → AMR surveillance | Continuous, method-standardised collection with feedback; teaching indices are not measured prevalence | glass | Confirm the definition and the comparability caveat | Requires expert review |
| J14 | `resistome` | "The full set of resistance genes" → Resistome | Ensemble of determinants, precursors, and mobile elements; abundance shaped by method and database | card-2023 | Is "complete collection" too absolute for a sampling- and database-dependent measure? | Requires expert review |
| J15 | `susceptibility-testing` | "Laboratory testing of a medicine" → Antimicrobial susceptibility testing | Broth dilution, gradient diffusion, disc diffusion; results apply only to that isolate, agent, method, and dosing context; uses the "susceptible, susceptible with increased exposure, resistant" categories | eucast | Confirm the category names match the interpretive standard the app cites | Requires expert review |
| J16 | Glossary provenance | No per-term references | Glossary entries have no `referenceIds` or `limitations` fields, so no claim-level citation is shown next to a `TermHint` | - | Should glossary terms carry claim-level references like genes and mechanisms, or is the surrounding module evidence sufficient? | Requires expert review |

---

## K. Discover & Play animations (merged 2026-11-28, entirely unreviewed)

Five short MP4 animations, each with a PNG poster, play inside the learning sections. **Where the wording lives.** Media paths and technical specs in `src/data/discoverPlay.ts:18-64`; the mechanism-to-video pairing in `:68-76`; the English title, description, caption and ROVI note for each video in `src/i18n/en.ts:508-539` and the Urdu equivalents in `src/i18n/ur.ts` (`discoverPlay.videos`); the player itself in `src/components/DiscoverPlayPlayer.tsx`; the files in `public/videos/` and `public/posters/`. Rendering pages: `src/pages/DevelopPage.tsx:45` and `:72`, `src/pages/MechanismsPage.tsx:114`, `src/pages/OneHealthPage.tsx:55`.

No `referenceIds`, `classification` or `limitations` field exists on a video record, and `docs/TEST_DATA_PROVENANCE.md` does not mention the media at all. Every row below is therefore both a scientific wording question and, for K9 and K10, a documentation gap.

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| K1 | Animation as evidence level | `discoverPlay.sectionLabel` calls each clip a "Scientific animation" and the caption on clip 1 states "this is an educational model, not a measured result" | - | Is "Scientific animation" an appropriate label for a stylised model, and does the caption wording appear on every clip that needs it? | Requires expert review |
| K2 | Beta-lactamase clip | "the antibiotic is altered before it can act effectively"; ROVI note separates a marker result from a susceptibility result | mechanisms-review | Confirm the ring-opening depiction is not misleading about where and how hydrolysis occurs, and that "altered" is acceptable for enzymatic inactivation | Requires expert review |
| K3 | Efflux pump clip | "Efflux lowers the amount of antibiotic that can accumulate inside the cell" and "It does not mean every antibiotic is removed equally well" | card-acrab-tolc, card-teta | Confirm the substrate-breadth caveat and whether the clip implies a single-pump, single-drug picture that is too simple | Requires expert review |
| K4 | Horizontal gene transfer clip | "showing how resistance can spread faster than mutation alone"; "The orange loops represent mobile DNA such as plasmids. Exchange can occur within or between bacterial species." | mechanisms-review | Is the "faster than mutation alone" comparison defensible as stated, and are the three transfer routes distinguishable enough in the visuals? | Requires expert review |
| K5 | One Health clip | "Connect human, animal, and environmental health through the movement of microorganisms and the pressures they face"; ROVI note denies provenance from a single signal | one-health | Confirm the sectors shown and that "pressures" reads as selection pressure rather than social pressure | Requires expert review |
| K6 | Understanding AMR clip | "Resistance is a property of the microbe, not the person. A bacterium can carry a resistance gene before treatment begins." | who-amr, mechanisms-review | Is carrying-before-treatment the right framing for a first-time visitor, and does it understate within-host emergence? | Requires expert review |
| K7 | Video captions as the only caveat layer | Each clip carries one `caption` and one `roviNote` string, and nothing else | - | Are two sentences per clip sufficient for the inaccuracies the visuals invite? | Requires expert review |
| K8 | Mechanism coverage | Only two of the six mechanisms have a clip: enzymatic-inactivation and active-efflux | - | Is the asymmetry acceptable, or will students infer the other four mechanisms are less established? | Requires expert review |
| K9 | Media provenance | The repository records no author, creation tool, date, or reuse condition for the five MP4 files and five PNG posters | docs/TEST_DATA_PROVENANCE.md (silent) | Who made these, with what assets, and under what terms may they be redistributed? Needed before any publication or licence decision | Requires expert review |
| K10 | Urdu video wording | `src/i18n/ur.ts` carries translated titles, descriptions, captions and ROVI notes | - | Urdu scientific terminology in the video text needs a language reviewer as well as a domain reviewer | Requires expert review |

## L. Resistome Quest, Mission 1: The Unusual Isolate (merged 2026-11-28, entirely unreviewed)

A self-contained mission in which the player inspects isolate K-7, runs three bench tests, and stamps a verdict. **Where the wording lives.** The susceptibility panel in `src/features/resistome-quest/data/isolateK7.ts:3-14`, the clue set and its observation-versus-inference labels in `:16-104`, the test-to-clue mapping in `:114-118`, the five mechanism options in `:120-156`, the essential-evidence list in `:158-162`; all player-facing text in `src/features/resistome-quest/translations/en.ts`, specifically `terms` `52-85`, the AST panel `206-228`, the three tests `229-253`, the mechanism explainer `254` onward, the clue cards `333-372`, the verdict mechanism statements `432-458`, and the scoring feedback `459-524`; the scoring rules themselves in `src/features/resistome-quest/game-engine/verdictEvaluator.ts:9-216`. The fiction banner is `translations/en.ts:5`. Urdu mirrors the same line ranges in `translations/ur.ts`.

The game carries a persistent "FICTIONAL EDUCATIONAL SIMULATION - NOT CLINICAL GUIDANCE" banner and no citation anywhere. Sections A to G attach reference records to claims; nothing in the quest does.

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| L1 | The K-7 susceptibility panel | Ten invented disc-diffusion results shown as ring diameters with Works/Partly/Failed labels: ampicillin 6 mm R, ceftriaxone 11 mm R, cefotaxime 10 mm R, ceftazidime 12 mm R, cefoxitin 22 mm S, meropenem 27 mm S, imipenem 26 mm S, gentamicin 9 mm R, TMP-SMX 8 mm R, ciprofloxacin 19 mm I | - | Do the diameters and categories correspond to any real standard for a Klebsiella-like organism, and if not, should the panel avoid showing numeric mm at all? This is the single highest-risk row in the document | Requires expert review |
| L2 | Cefoxitin as the AmpC discriminator | The highlight note reads "3rd-gen medicines failed, while cefoxitin & backups worked", and cefoxitin susceptibility is filed as an `inference` | eucast, mechanisms-review | Confirm cefoxitin is presented accurately here: it screens for AmpC, and its susceptibility is being used to argue against AmpC rather than to prove ESBL | Requires expert review |
| L3 | Clavulanate synergy as ESBL confirmation | "The shield rescued the medicine and cleared a wide bridge", ROVI: "Shield rescue points strongly to ESBL scissors, not AmpC" | mechanisms-review | Is a double-disk synergy result strong enough to carry "points strongly" in a teaching narrative, and should the limitation (AmpC hyperproduction or Omp loss confounding) be mentioned? | Requires expert review |
| L4 | Efflux inhibitor result | "Ciprofloxacin nudged slightly; failing red medicines stayed stuck", a "+2 mm shift only" | card-acrab-tolc | Is a two-millimetre shift a plausible efflux-inhibitor outcome, and does the scene overstate what an efflux inhibitor assay can conclude? | Requires expert review |
| L5 | Conjugation shown as a bench test | "Neighbour gained cephalosporin, gentamicin, and TMP-SMX resistance together", ROVI: "one big satchel bundles all those keys together" | mechanisms-review | Confirm that a single observed transfer event is enough to support co-selection on a plasmid in this narrative, and that it does not imply a transmission route | Requires expert review |
| L6 | The forced single answer | The evaluator awards "not supported" for carbapenemase on the basis of two susceptible carbapenems, and treats target modification as wrong | card-2023 | Is a single correct primary mechanism defensible, given that real isolates combine mechanisms and the app elsewhere teaches exactly that | Requires expert review |
| L7 | Certainty calibration | "well_supported" scores only if all three tests were run; "conclusive" without them loses 10 points | - | Is penalising over-confidence the right educational move, and is the threshold ("all three") too tidy for real practice? | Requires expert review |
| L8 | Provenance story | K-7 "came from the riverside bench", described as Gram-negative rods from a sealed parcel | one-health | Does the environmental origin plus the plasmid conclusion invite an environmental-to-human transmission reading that the app explicitly warns against elsewhere? | Requires expert review |
| L9 | Plain-language metaphors | ESBL as "Extra-reach medicine scissors that clavulanate can block", plasmid as "A travelling DNA satchel", efflux as "Tiny membrane doors" | mechanisms-review | Do the metaphors survive a second look once the student meets the real mechanism, especially "scissors" for an enzyme and "doors" for a pump? | Requires expert review |
| L10 | No claim-level citation in the game | Nothing in the quest links to a `references.ts` record | - | Should the mission carry an evidence panel naming the sources its AST interpretation rests on, or is the app-wide References page sufficient? | Requires expert review |
| L11 | Achievement framing | Five achievements reward observation, synergy testing, plasmid tracking, patience, and curation | - | Confirm the reward structure does not equate a high score with clinical competence | Requires expert review |
| L12 | Urdu quest text | 570 lines of Urdu mirror the English file | - | Requires a reviewer with both clinical microbiology vocabulary and register judgement for a younger audience | Requires expert review |

---

## Reviewer instructions

1. Work through each row; change the status only with a documented reason.
2. For "Verified against source" rows, confirm the specific linked record supports the wording, not merely the general topic.
3. For "Requires expert review" rows, record a decision: accept, reword (provide text), or remove.
4. Do not treat automated tests or this document as scientific approval. Tests verify data structure and software behaviour, not biological correctness.
5. Sections K and L differ from A to J in one respect that matters: their claims carry no reference record at all. A reviewer decision on those sections should say whether the wording needs a citation attached, a rewrite, or removal, since the application currently offers the reader nothing to check.
6. L1 and K9 are the two rows that block publication rather than merely quality. L1 asks whether invented disc diameters should be numeric at all; K9 asks whether the project holds the rights to redistribute five animation files of undocumented origin. Both need an answer before any licence is selected or the repository is made public.

Questions or corrections can be recorded by editing this file or raising an issue in the repository. No reviewer identity or approval is pre-filled.