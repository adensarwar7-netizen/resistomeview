import type { InvestigationTopic } from '../types'

/**
 * The questions Investigation Studio will accept. Each topic is a real route through the
 * bundled dataset, not a template: every gene, mechanism, case and source it names exists,
 * and nothing is offered that the curated evidence cannot support.
 */
export const investigationTopics: InvestigationTopic[] = [
  {
    id: 'beta-lactam',
    label: 'Beta-lactam resistance',
    question: 'How can a bacterium become resistant to a beta-lactam antibiotic?',
    biologyPlain:
      'Beta-lactam antibiotics stop a bacterium from building its cell wall. A bacterium can get around this in two very different ways: it can destroy the drug before the drug reaches its target, or it can swap the target for a version the drug no longer recognises.',
    biologyScientific:
      'β-lactams inhibit penicillin-binding proteins and therefore peptidoglycan cross-linking. Resistance arises either by enzymatic hydrolysis of the β-lactam ring (class A β-lactamases such as CTX-M, TEM and SHV variants) or by acquisition of a low-affinity target (PBP2a, encoded by mecA), with reduced permeability and efflux modifying the exposure that reaches those targets.',
    takeaway:
      'Two determinants that both read as "beta-lactam resistant" on a report can work by completely different chemistry, and that difference changes which other drugs are still options.',
    mechanismIds: ['enzymatic-inactivation', 'target-alteration', 'reduced-permeability'],
    geneIds: ['bla-ctx-m', 'bla-tem', 'bla-shv', 'meca'],
    caseIds: ['esbl'],
    referenceIds: ['card-ctx-m', 'card-tem', 'card-shv', 'card-meca', 'mechanisms-review', 'ncbi-gene'],
    connections: [
      {
        id: 'ctxm-enzyme',
        from: 'gene:bla-ctx-m',
        to: 'mechanism:enzymatic-inactivation',
        kind: 'encodes',
        reading: 'The blaCTX-M gene gives the bacterium an enzyme that breaks the antibiotic apart before it can reach the cell wall.',
        scientific: 'blaCTX-M encodes a class A extended-spectrum β-lactamase that hydrolyses the β-lactam ring of penicillins and most cephalosporins.',
        referenceIds: ['card-ctx-m'],
        level: 'established',
      },
      {
        id: 'tem-enzyme',
        from: 'gene:bla-tem',
        to: 'mechanism:enzymatic-inactivation',
        kind: 'encodes',
        reading: 'blaTEM works the same way, but different versions of it cover different antibiotics.',
        scientific: 'blaTEM encodes a plasmid-mediated class A β-lactamase; inhibitor-resistant and extended-spectrum variants differ in substrate profile, so the family name alone does not predict the phenotype.',
        referenceIds: ['card-tem'],
        level: 'established',
      },
      {
        id: 'shv-enzyme',
        from: 'gene:bla-shv',
        to: 'mechanism:enzymatic-inactivation',
        kind: 'encodes',
        reading: 'blaSHV is another β-lactamase gene, common in Klebsiella, that inactivates the drug enzymatically.',
        scientific: 'blaSHV encodes a chromosomally mediated class A β-lactamase of Enterobacterales; point mutations can extend its spectrum.',
        referenceIds: ['card-shv'],
        level: 'established',
      },
      {
        id: 'meca-target',
        from: 'gene:meca',
        to: 'mechanism:target-alteration',
        kind: 'encodes',
        reading: 'mecA does not touch the antibiotic at all. It replaces the structure the antibiotic was aimed at with one the drug barely sticks to.',
        scientific: 'mecA encodes PBP2a, a penicillin-binding protein with low affinity for most β-lactams, allowing peptidoglycan synthesis to continue in their presence.',
        referenceIds: ['card-meca'],
        level: 'established',
      },
      {
        id: 'esbl-case',
        from: 'mechanism:enzymatic-inactivation',
        to: 'case:esbl',
        kind: 'explains',
        reading: 'The ESBL case study is a worked example of the enzymatic route: a gene is found, and the laboratory result is read against it.',
        scientific: 'Case 01 illustrates enzymatic β-lactam inactivation in a representative Klebsiella pneumoniae isolate carrying blaCTX-M, blaTEM and blaSHV.',
        referenceIds: ['card-ctx-m'],
        level: 'illustrative',
      },
      {
        id: 'permeability-partners',
        from: 'mechanism:reduced-permeability',
        to: 'mechanism:enzymatic-inactivation',
        kind: 'supported-by',
        reading: 'Letting less drug in and destroying what gets in tend to appear together, and the combination is harder to treat than either one on its own.',
        scientific: 'Porin loss or altered porin expression lowers the influx that reaches intracellular targets and acts additively or synergistically with β-lactamase activity; the contribution is species-, porin- and compound-dependent.',
        referenceIds: ['card-ompf', 'card-ompc', 'mechanisms-review'],
        level: 'context-dependent',
      },
    ],
    canConclude: [
      'That the mechanisms named here are established ways a bacterium can reduce β-lactam activity.',
      'That enzymatic inactivation and target replacement are chemically distinct, and a report that only says "resistant" hides that difference.',
      'That the bundled cases show how a gene finding and a laboratory result are read together.',
    ],
    cannotConclude: [
      'That any particular isolate in this application is resistant; the records are educational examples, not patient results.',
      'That detecting a β-lactamase gene proves the organism will fail β-lactam therapy at a given dose.',
      'That every member of the blaTEM, blaSHV or blaCTX-M families is an ESBL.',
    ],
    limitations: [
      'Examples are β-lactamases; not every member of a named gene family is an ESBL.',
      'Target replacement overlaps with broader descriptions of metabolic bypass, so the same determinant is classified differently across resources.',
      'OmpF and OmpC are porins, not a phenotype; porin expression is not a direct measurement of antibiotic uptake.',
    ],
  },
  {
    id: 'detection-versus-resistance',
    label: 'Gene detection versus resistance',
    question: 'Does finding a resistance gene mean the infection is resistant?',
    biologyPlain:
      'Not on its own. A gene tells you the bacterium carries the instructions for a resistance mechanism. Whether those instructions are actually used, how strongly, and whether they change the laboratory result are separate questions that need a measurement.',
    biologyScientific:
      'Genotypic detection establishes the presence of a determinant, not its expression, copy number, regulatory state or phenotypic consequence. Phenotypic resistance is inferred from susceptibility testing against a breakpoint, and the two can disagree in either direction.',
    takeaway:
      'Gene presence is evidence about potential. A susceptibility measurement is evidence about behaviour. Reporting one as if it were the other is the most common reading error in this field.',
    mechanismIds: ['enzymatic-inactivation', 'active-efflux', 'biofilm-tolerance'],
    geneIds: ['bla-ctx-m', 'teta', 'acrb', 'sul1'],
    caseIds: ['esbl', 'efflux'],
    referenceIds: ['card', 'ncbi-gene', 'eucast-mic', 'glass', 'mechanisms-review'],
    connections: [
      {
        id: 'ctxm-enzyme-2',
        from: 'gene:bla-ctx-m',
        to: 'mechanism:enzymatic-inactivation',
        kind: 'encodes',
        reading: 'This gene does have a well-established mechanism behind it, so finding it means something.',
        scientific: 'blaCTX-M is an established determinant of extended-spectrum cephalosporin resistance through enzymatic inactivation.',
        referenceIds: ['card-ctx-m'],
        level: 'established',
      },
      {
        id: 'teta-efflux',
        from: 'gene:teta',
        to: 'mechanism:active-efflux',
        kind: 'encodes',
        reading: 'tetA codes for a pump that exports tetracycline, but how much it contributes depends heavily on how much of the pump the cell actually makes.',
        scientific: 'tetA encodes a tetracycline-specific efflux transporter; its phenotypic contribution is expression-dependent, so gene presence does not quantify resistance.',
        referenceIds: ['card-teta'],
        level: 'context-dependent',
      },
      {
        id: 'acrb-efflux',
        from: 'gene:acrb',
        to: 'mechanism:active-efflux',
        kind: 'encodes',
        reading: 'acrB is part of a pump system that can export many different drugs, and it is often present anyway as part of normal bacterial machinery.',
        scientific: 'acrB forms part of the AcrAB-TolC RND efflux system with broad substrate range; basal expression is common in Enterobacterales, so detection does not establish acquired resistance.',
        referenceIds: ['card-acrb', 'card-acrab-tolc'],
        level: 'context-dependent',
      },
      {
        id: 'efflux-case',
        from: 'mechanism:active-efflux',
        to: 'case:efflux',
        kind: 'explains',
        reading: 'The efflux case shows the gap directly: a pump is present, and the discussion is about what that does and does not prove.',
        scientific: 'Case 03 examines active efflux in representative Gram-negative bacteria and the limits of inferring phenotype from transporter genes.',
        referenceIds: ['card-acrb'],
        level: 'illustrative',
      },
      {
        id: 'tolerance-not-resistance',
        from: 'mechanism:biofilm-tolerance',
        to: 'mechanism:enzymatic-inactivation',
        kind: 'supported-by',
        reading: 'Surviving a dose is not the same as being resistant. A biofilm can let a population survive without any new resistance gene being involved.',
        scientific: 'Biofilm-associated tolerance increases survival through community physiology and does not necessarily shift MIC; it is distinct from inherited resistance mechanisms such as enzymatic inactivation.',
        referenceIds: ['mechanisms-review'],
        level: 'context-dependent',
      },
    ],
    canConclude: [
      'That a detection result tells you a determinant is present in the sample tested.',
      'That established determinants such as blaCTX-M carry strong mechanistic expectations, while context-dependent ones such as efflux genes do not.',
      'That resolving the gap requires a phenotypic measurement against a stated breakpoint standard.',
    ],
    cannotConclude: [
      'That a detected gene demonstrates a resistant phenotype.',
      'That the absence of a detected gene rules out resistance, because mechanisms not in the panel can still apply.',
      'That tolerance measured in a biofilm experiment is heritable resistance.',
      'Any clinical conclusion for a real patient from these educational records.',
    ],
    limitations: [
      'Presence of an efflux gene does not quantify pump expression, substrate range, or contribution to resistance.',
      'Biofilm survival is condition- and method-dependent and does not establish a heritable resistance mechanism.',
      'Breakpoint values in this application are illustrative teaching values, not a laboratory standard.',
    ],
  },
  {
    id: 'one-health-movement',
    label: 'Movement across human, animal and environment',
    question: 'How do resistance genes move between humans, animals and the environment?',
    biologyPlain:
      'The same bacteria and the same resistance genes turn up in people, farm animals and water or soil. Where the same gene appears in more than one place, it is a clue worth investigating, but a shared clue is not yet a proven route of transmission.',
    biologyScientific:
      'Resistance determinants spread across compartments through mobile genetic elements and clonal overlap. Demonstrating transmission between compartments needs isolate-level comparison, such as sequencing or typing; shared gene detection alone is consistent with, but not evidence of, direct transfer.',
    takeaway:
      'One Health is a way of asking questions across compartments. The evidence standard for "moved from" is much higher than the standard for "found in both".',
    mechanismIds: ['enzymatic-inactivation', 'active-efflux', 'pathway-bypass', 'biofilm-tolerance'],
    geneIds: ['sul1', 'teta', 'bla-ctx-m', 'acrb'],
    caseIds: ['environmental-surveillance', 'esbl'],
    referenceIds: ['one-health', 'glass', 'who-amr', 'card-2023', 'ncbi-genetics'],
    connections: [
      {
        id: 'sul1-bypass',
        from: 'gene:sul1',
        to: 'mechanism:pathway-bypass',
        kind: 'encodes',
        reading: 'sul1 supplies a replacement enzyme so the folate pathway keeps running even when sulfonamides block the usual one.',
        scientific: 'sul1 encodes a drug-insensitive dihydropteroate synthase that sustains folate synthesis despite sulfonamide inhibition; some resources classify this as target replacement rather than a distinct bypass.',
        referenceIds: ['card-sul1'],
        level: 'context-dependent',
      },
      {
        id: 'teta-efflux-2',
        from: 'gene:teta',
        to: 'mechanism:active-efflux',
        kind: 'encodes',
        reading: 'tetA is a tetracycline pump, and it is one of the markers surveillance programs look for across compartments.',
        scientific: 'tetA encodes a tetracycline efflux transporter and is a commonly reported marker in environmental and animal surveillance datasets.',
        referenceIds: ['card-teta', 'glass'],
        level: 'context-dependent',
      },
      {
        id: 'env-case',
        from: 'case:environmental-surveillance',
        to: 'sector:environment',
        kind: 'observed-in',
        reading: 'The environmental surveillance case is where the shared-marker idea is worked through, using illustrative numbers.',
        scientific: 'Case 02 traces sul1, tetA and acrB across conceptual environmental bacterial communities; the connections are teaching constructs, not traced transmission events.',
        referenceIds: ['glass'],
        level: 'illustrative',
      },
      {
        id: 'human-clinical',
        from: 'case:esbl',
        to: 'sector:human',
        kind: 'observed-in',
        reading: 'ESBL findings are usually first noticed in clinical samples, which is why the human sector is where most surveillance history sits.',
        scientific: 'Case 01 represents a clinical Klebsiella pneumoniae isolate; human clinical networks such as WHO GLASS remain the largest source of standardised AMR data.',
        referenceIds: ['glass', 'who-amr'],
        level: 'established',
      },
      {
        id: 'shared-pressure',
        from: 'sector:animal',
        to: 'sector:environment',
        kind: 'shared-with',
        reading: 'Animals, farms and surrounding water and soil share the same antibiotic pressures, so the same genes can be selected in more than one place at once.',
        scientific: 'Agricultural antimicrobial use selects shared resistance determinants that enter environmental compartments through waste; co-selection maintains determinants even where the driving compound is not applied.',
        referenceIds: ['one-health', 'who-amr'],
        level: 'established',
      },
    ],
    canConclude: [
      'That the same resistance determinants are reported across human, animal and environmental compartments.',
      'That shared antibiotic pressure can select the same determinants in more than one compartment.',
      'That a shared marker is a reason to run isolate-level comparison.',
    ],
    cannotConclude: [
      'That a gene found in two compartments moved between them.',
      'That any specific direction of transfer is established by detection data alone.',
      'Anything at all from the numeric emphasis values in the One Health section, which compare teaching weight rather than real prevalence.',
    ],
    limitations: [
      'Case 02 is explicitly conceptual: its organism set and connections are teaching constructs.',
      'One Health emphasis indices compare teaching emphasis only and are not measured prevalence.',
      'A shared detection is a reason to investigate, not proof of transmission.',
    ],
  },
  {
    id: 'beyond-beta-lactams',
    label: 'Resistance beyond beta-lactams',
    question: 'How does resistance work for antibiotics that are not beta-lactams?',
    biologyPlain:
      'The same few strategies reappear whatever the drug is: change what the drug aims at, pump the drug back out, replace a blocked step in a pathway, or keep the drug from getting in. Which strategy applies depends on the drug class.',
    biologyScientific:
      'Target alteration (vanA-mediated D-Ala-D-Lac peptidoglycan precursors, mecA-mediated PBP2a), efflux-mediated reduction in intracellular accumulation (tetA, acrB) and pathway replacement by a drug-insensitive enzyme (sul1) are the dominant non-β-lactam routes; reduced permeability modulates all of them.',
    takeaway:
      'Knowing which strategy a drug class meets is more informative than memorising drug-by-drug resistance lists, because the strategy predicts which other drugs in the class are affected.',
    mechanismIds: ['target-alteration', 'active-efflux', 'pathway-bypass'],
    geneIds: ['vana', 'meca', 'teta', 'acrb', 'sul1'],
    caseIds: ['efflux', 'environmental-surveillance'],
    referenceIds: ['card-vana', 'card-vana-cluster', 'card-meca', 'card-teta', 'card-acrb', 'card-sul1', 'aware', 'mechanisms-review'],
    connections: [
      {
        id: 'vana-target',
        from: 'gene:vana',
        to: 'mechanism:target-alteration',
        kind: 'encodes',
        reading: 'vanA changes the shape of the cell-wall building block that vancomycin grips, so the drug no longer holds on.',
        scientific: 'vanA, within the vanA gene cluster including vanH and vanX, reprograms peptidoglycan termini to D-Ala-D-Lac, reducing glycopeptide binding affinity and producing high-level resistance.',
        referenceIds: ['card-vana', 'card-vana-cluster'],
        level: 'established',
      },
      {
        id: 'meca-target-2',
        from: 'gene:meca',
        to: 'mechanism:target-alteration',
        kind: 'encodes',
        reading: 'mecA is the same strategy applied to a different drug group: a replacement target that the drug barely recognizes.',
        scientific: 'mecA encodes PBP2a with low β-lactam affinity, the basis of methicillin resistance in staphylococci.',
        referenceIds: ['card-meca'],
        level: 'established',
      },
      {
        id: 'acrb-efflux-2',
        from: 'gene:acrb',
        to: 'mechanism:active-efflux',
        kind: 'encodes',
        reading: 'acrB is part of a broad pump that lowers the amount of many different drugs that builds up inside the cell.',
        scientific: 'AcrAB-TolC exports structurally diverse substrates, so its contribution spans multiple antimicrobial classes and is regulated rather than simply present or absent.',
        referenceIds: ['card-acrb', 'card-acrab-tolc'],
        level: 'context-dependent',
      },
      {
        id: 'sul1-bypass-2',
        from: 'gene:sul1',
        to: 'mechanism:pathway-bypass',
        kind: 'encodes',
        reading: 'sul1 keeps a metabolic pathway running after the drug has blocked its normal enzyme.',
        scientific: 'sul1 provides a drug-insensitive DHPS that maintains folate pathway output under sulfonamide exposure.',
        referenceIds: ['card-sul1'],
        level: 'context-dependent',
      },
      {
        id: 'efflux-case-2',
        from: 'mechanism:active-efflux',
        to: 'case:efflux',
        kind: 'explains',
        reading: 'The efflux case works through the pump strategy and why reducing drug entry can matter as much as changing the target.',
        scientific: 'Case 03 examines active efflux and its interaction with reduced permeability in representative Gram-negative bacteria.',
        referenceIds: ['card-acrb'],
        level: 'illustrative',
      },
      {
        id: 'env-case-2',
        from: 'mechanism:pathway-bypass',
        to: 'case:environmental-surveillance',
        kind: 'observed-in',
        reading: 'Sulfonamide and tetracycline markers show up together in environmental samples, which is why pathway replacement and efflux appear in the same case.',
        scientific: 'Case 02 co-reports sul1, tetA and acrB in conceptual environmental communities; co-occurrence reflects shared genetic context and co-selection, not a traced transmission event.',
        referenceIds: ['glass', 'card-sul1'],
        level: 'illustrative',
      },
    ],
    canConclude: [
      'That target alteration, efflux and pathway replacement are distinct routes with different drug-class consequences.',
      'That a mechanism operating across a class predicts broad effects within that class better than a single drug result does.',
      'That several mechanisms commonly act together, so a single-mechanism explanation is usually incomplete.',
    ],
    cannotConclude: [
      'That an efflux gene detected in a sample quantifies pump expression or substrate range.',
      'That sul1 is a separate bypass route rather than target replacement; resources classify it differently.',
      'That these examples extend to any drug not represented in the bundled dataset.',
    ],
    limitations: [
      'The sul1 example replaces an inhibited enzyme and may be classified as target replacement rather than a distinct bypass route.',
      'Presence of an efflux gene does not quantify pump expression, substrate range, or contribution to resistance.',
      'Trimethoprim-resistant DHFR variants are not used as a separate bypass example in this dataset.',
    ],
  },
]

export const investigationTopicIds = investigationTopics.map((topic) => topic.id)

export function investigationTopicById(id: string): InvestigationTopic | undefined {
  return investigationTopics.find((topic) => topic.id === id)
}

/** Node identifiers used by the evidence map, resolved against the curated records. */
export function investigationNodeIds(topic: InvestigationTopic): string[] {
  return [
    ...topic.geneIds.map((id) => `gene:${id}`),
    ...topic.mechanismIds.map((id) => `mechanism:${id}`),
    ...topic.caseIds.map((id) => `case:${id}`),
    ...(topic.id === 'one-health-movement' ? ['sector:human', 'sector:animal', 'sector:environment'] : []),
  ]
}
