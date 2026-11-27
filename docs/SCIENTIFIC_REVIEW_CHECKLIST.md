# ResistomeView — Independent Scientific Review Checklist

Prepared 2026-11-27 for a microbiology or bioinformatics academic reviewer. This checklist is **not** evidence of review. No professor, reviewer, or institution has approved this content.

**Status legend**

- **Verified against source** — the development process compared the claim with the linked public source on 2026-11-27 (CARD ontology record, WHO page, EUCAST table, or peer-reviewed article). This is a source check by the developer, not independent validation.
- **Requires expert review** — the claim is plausible and referenced but depends on nuance, variant-level evidence, or terminology that needs expert judgement.
- **Requires correction** — a known error that must be fixed before educational use.

Current status: 0 items marked "Requires correction". One item (mecA/ceftaroline) was corrected during Phase 2 and is marked verified with a request to confirm the wording. Section J (Phase 3A plain-language glossary, added 2026-11-27) is entirely unreviewed: every row is marked "Requires expert review" and the glossary carries no per-term references.

Reference IDs refer to `src/data/references.ts`; full metadata is in `docs/TEST_DATA_PROVENANCE.md`.

---

## A. Gene annotations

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
| A11 | acrB identity | Transporter component of the AcrAB–TolC RND efflux system; often chromosomal/intrinsic | card-acrb, card-acrab-tolc | Confirm the intrinsic/acquired framing for teaching | Verified against source |
| A12 | Gene nomenclature | Identifiers shown as blaCTX-M, blaTEM, blaSHV, mecA, vanA, tetA, sul1, acrB | ncbi-gene, card ontology records | Are capitalization/italics conventions acceptable for this educational context? | Requires expert review |

## B. Molecular mechanism explanations

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| B1 | Enzymatic inactivation | β-lactamase opens the β-lactam ring, reducing target inhibition | mechanisms-review, CARD records | Is the simplified chemistry acceptable without overstating "inactivation"? | Verified against source |
| B2 | Target alteration | Target changed, replaced, or protected while retaining function; PBP2a, altered precursors, drug-insensitive DHFR | mechanisms-review, card-meca, card-vana-cluster, card-dhfr | Are the examples correctly grouped? | Requires expert review |
| B3 | Reduced permeability | Envelope changes lower entry; porins such as OmpF/OmpC are not a phenotype | card-ompf, card-ompc, mechanisms-review | Is "OmpF/OmpC are porins, not a phenotype" still the best teaching phrasing? | Verified against source |
| B4 | Active efflux | Transporters export drugs, lowering intracellular accumulation; expression and regulation matter | card-acrb, card-acrab-tolc, card-teta | Confirm that "intrinsic or acquired" is correctly applied to examples | Requires expert review |
| B5 | Pathway bypass / replacement | Drug-insensitive replacement enzyme sustains an essential step; overlaps with target replacement (sul1, DHFR) | card-sul1, card-dhfr, mechanisms-review | Is sul1 best classified as bypass, or should the app lead with target replacement? | Requires expert review |
| B6 | Biofilm-associated tolerance | Community phenotypes, gradients, and persisters increase survival without a stable MIC shift; not heritable resistance | mechanisms-review | Confirm that tolerance/resistance language meets current consensus | Requires expert review |

## C. Organism associations

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| C1 | ESBL case organism | "Klebsiella pneumoniae — representative clinical isolate" (conceptual) | card-ctx-m, mechanisms-review | Is the representative-organism framing clear enough that it is not patient data? | Verified against source |
| C2 | Efflux case organism | "Representative Gram-negative bacteria, including E. coli" | card-acrb, card-acrab-tolc | Confirm AcrAB–TolC relevance phrasing | Verified against source |
| C3 | Environmental case | "Conceptual environmental bacterial communities"; no host attribution | one-health, card-sul1 | Are host/viability caveats sufficient? | Requires expert review |
| C4 | Staphylococcal mecA context | mecA significance depends on host and genomic context | card-meca | Should the app mention specific species limits more explicitly? | Requires expert review |
| C5 | Enterococcal/staphylococcal vanA context | High-priority marker; accessory genes, species, and phenotype required | card-vana, card-vana-cluster | Confirm the wording does not imply vanA alone equals VRE | Requires expert review |

## D. Genotype versus phenotype interpretation

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| D1 | Presence vs expression vs phenotype | Three kinds of evidence; one does not automatically prove the next | ncbi-genetics, mechanisms-review | Is the three-way distinction pedagogically and scientifically sound? | Verified against source |
| D2 | No automatic resistance call | Gene detection supports a determinant but not a standalone clinical resistance call | card-2023, mechanisms-review | Review whether any remaining sentence could be read as "gene = resistant" | Requires expert review |
| D3 | Single mechanism vs MDR | No MDR inference from one determinant; MDR definitions available | mdr-definition | Should MDR terminology be introduced more explicitly in cases? | Requires expert review |
| D4 | Acquired vs intrinsic resistance | acrB may be intrinsic; MDR definition paper distinguishes acquired non-susceptibility | card-acrb, mdr-definition | Confirm consistency across case and gene text | Requires expert review |
| D5 | Biofilm tolerance vs heritable resistance | Survival does not establish a heritable mechanism or MIC shift | mechanisms-review | Confirm against current biofilm literature | Requires expert review |

## E. MIC and breakpoint terminology

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| E1 | Simulated MIC values | Invented values on a log₂ scale, explicitly labelled "invented for teaching"; not EUCAST/CLSI | eucast, eucast-mic | Confirm that the labelling is unambiguous in every view | Verified against source |
| E2 | Breakpoint terminology | "Illustrative breakpoint"; AWaRe category does not determine breakpoint or phenotype | eucast, aware-2025 | Confirm the distinction between breakpoint, category, and phenotype | Requires expert review |
| E3 | MIC scale | 0.25–32 mg/L doubling series | eucast-mic | Is the scale range pedagogically representative? | Requires expert review |
| E4 | No treatment advice | No dosing, prescribing, or patient-specific recommendation anywhere | eucast, aware-2025 | Full-text review for any inadvertent recommendation | Requires expert review |

## F. One Health scientific claims

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| F1 | One Health framing | Human, animal, and environmental health are interconnected; shared detection does not prove transmission direction or risk | one-health | Confirm the framework summary and caveat wording | Verified against source |
| F2 | Sector radar values | Illustrative indices (not surveillance statistics) | one-health (framework only) | Are the numbers clearly presented as illustrative everywhere? | Requires expert review |
| F3 | Environmental AMR case | Gene abundance ≠ viable resistant cells; host attribution and methods matter | card-sul1, one-health, glass | Confirm qPCR/viability caveats | Requires expert review |
| F4 | Surveillance claims | GLASS described as a surveillance programme, not a source of local denominators | glass | Is the programme description appropriately limited? | Verified against source |

## G. Scientific references and provenance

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

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| H1 | Bundled datasets | Curated local TypeScript summaries, not imported surveillance datasets | docs/TEST_DATA_PROVENANCE.md | Confirm that curation choices are transparent | Requires expert review |
| H2 | Simulated MIC dataset | Two invented results, labelled simulated in UI and tests | docs/TEST_DATA_PROVENANCE.md | Confirm separation from authentic data is adequate | Verified against source |
| H3 | Radar/emphasis indices | Invented illustrative values | docs/TEST_DATA_PROVENANCE.md | Confirm labelling as illustrative | Verified against source |
| H4 | Conceptual cases | No real isolates, patients, locations, counts, or events | docs/TEST_DATA_PROVENANCE.md | Confirm case narratives cannot be mistaken for findings | Verified against source |

## I. Educational limitations

| # | Claim / feature | Current application explanation | Supporting reference | Question requiring expert judgement | Status |
|---|---|---|---|---|---|
| I1 | Educational-use boundary | Not a clinical database; no diagnosis, susceptibility reporting, prescribing, or professional replacement | aware-2025, eucast, who-amr | Review disclaimer completeness | Verified against source |
| I2 | Presence caveat | Gene presence alone does not establish phenotypic resistance | card-2023, mechanisms-review | Confirm consistency in all modules | Requires expert review |
| I3 | Non-operational content | No protocols for engineering resistance or optimising resistant organisms | — | Confirm no operational detail slipped into examples | Requires expert review |
| I4 | Bilingual content | English and Urdu guide sections | — | Urdu scientific terminology requires a language reviewer | Requires expert review |

## J. Phase 3A plain-language glossary (added 2026-11-27, entirely unreviewed)

Fifteen terms were added in `src/data/glossary.ts` for the Simple View `TermHint` panels. Each entry pairs a familiar-language label with the correct scientific term, a short example, and a "deeper" qualification. **None of this wording has been reviewed by a domain expert**, and — unlike gene, mechanism, and case records — glossary entries carry no `EvidenceMetadata` and therefore no claim-level reference links.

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
| J16 | Glossary provenance | No per-term references | Glossary entries have no `referenceIds` or `limitations` fields, so no claim-level citation is shown next to a `TermHint` | — | Should glossary terms carry claim-level references like genes and mechanisms, or is the surrounding module evidence sufficient? | Requires expert review |

---

## Reviewer instructions

1. Work through each row; change the status only with a documented reason.
2. For "Verified against source" rows, confirm the specific linked record supports the wording, not merely the general topic.
3. For "Requires expert review" rows, record a decision: accept, reword (provide text), or remove.
4. Do not treat automated tests or this document as scientific approval. Tests verify data structure and software behaviour, not biological correctness.

Questions or corrections can be recorded by editing this file or raising an issue in the repository. No reviewer identity or approval is pre-filled.