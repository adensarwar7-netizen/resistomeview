import type { TermExplanation } from '../components/Experience'

export interface GlossaryTerm extends TermExplanation {
  id: string
  /** Familiar-language label shown in Simple View. */
  label: string
  /** Correct scientific term. */
  term: string
}

export const glossary: GlossaryTerm[] = [
  {
    id: 'resistance-gene',
    label: 'Resistance gene',
    term: 'Antimicrobial resistance determinant',
    plain: 'A piece of the microbe\u2019s DNA that gives it a way to survive an antibiotic.',
    scientific: 'A genetic determinant encoding a product (enzyme, efflux component, altered target, or modifying enzyme) that can reduce susceptibility to an antimicrobial agent in the organism that carries and expresses it.',
    example: 'blaCTX-M encodes an enzyme that breaks down penicillin-family antibiotics such as cefotaxime.',
    deeper: 'Detection shows potential, not proof. Gene context, expression level, host organism, and additional mutations all influence what is measured in the laboratory.',
  },
  {
    id: 'efflux-pump',
    label: 'Pumping medicine out',
    term: 'Efflux pump',
    plain: 'A tiny pump in the microbe\u2019s wall that pushes medicine back out before it can work.',
    scientific: 'A membrane transport complex that actively exports substrates, including antimicrobial agents, from the cytoplasm or periplasm, lowering intracellular drug accumulation.',
    example: 'AcrB forms part of the AcrAB\u2013TolC system in Escherichia coli, which exports several unrelated antibiotic classes.',
    deeper: 'Efflux usually raises the MIC modestly and acts together with reduced uptake or enzymatic inactivation. On its own it rarely explains high-level resistance.',
  },
  {
    id: 'enzyme-inactivation',
    label: 'Destroying the medicine',
    term: 'Enzymatic inactivation or modification',
    plain: 'The microbe makes a chemical tool that breaks the medicine apart.',
    scientific: 'An enzyme hydrolyses or chemically modifies the antimicrobial molecule so that it no longer binds its target effectively.',
    example: 'Beta-lactamases hydrolyse the beta-lactam ring shared by penicillins and cephalosporins.',
    deeper: 'Enzyme classes differ in the drugs they cover. Inhibitor combinations restore activity against some enzymes but not all, so the class matters when interpreting a result.',
  },
  {
    id: 'target-modification',
    label: 'Changing the target',
    term: 'Target alteration or replacement',
    plain: 'The microbe changes the part of itself that the medicine attacks, so the medicine no longer fits.',
    scientific: 'Mutation of the native drug target, or acquisition of an alternative low-affinity target, reduces drug binding while preserving the essential cellular function.',
    example: 'mecA encodes PBP2a, a penicillin-binding protein with low affinity for most beta-lactams.',
    deeper: 'Some newer beta-lactams do bind PBP2a, so target alteration does not automatically mean resistance to every drug in the class. Susceptibility must be tested, not assumed.',
  },
  {
    id: 'mic',
    label: 'Lowest effective amount',
    term: 'Minimum inhibitory concentration (MIC)',
    plain: 'The smallest amount of medicine that stops a microbe from growing visibly in a test tube.',
    scientific: 'The lowest antimicrobial concentration that prevents visible growth of a standardised inoculum after defined incubation, reported for a specific organism\u2013drug pair.',
    example: 'MIC values are reported in mg/L, usually from a two-fold dilution series such as 0.5, 1, 2, and 4 mg/L.',
    deeper: 'MIC is method-dependent. Organism, medium, inoculum size, incubation, and the interpretive standard used all affect the number.',
  },
  {
    id: 'breakpoint',
    label: 'Cut-off for the result',
    term: 'Clinical breakpoint',
    plain: 'The agreed cut-off used to label a laboratory result as susceptible or resistant.',
    scientific: 'An MIC or zone-diameter threshold, established by a standards body, above which an organism\u2013drug combination is reported as resistant for a defined dosing scenario.',
    example: 'Breakpoints differ between organisms, agents, and standards bodies, and they are revised as evidence and dosing change.',
    deeper: 'A breakpoint applies only to the species, drug, and method it was defined for. It is not a universal biological constant.',
  },
  {
    id: 'evidence-layers',
    label: 'Finding, switching on, and actually resisting',
    term: 'Genotype, expression, and phenotype',
    plain: 'Finding the gene, seeing the gene switch on, and the microbe actually resisting the drug are three different findings that do not always agree.',
    scientific: 'Genotype (detection of a determinant), expression (transcription or translation of that determinant), and phenotype (measured susceptibility) are distinct evidence layers.',
    example: 'A molecular test can detect a resistance gene that is silent, weakly expressed, or carried by an organism in which it does not raise the MIC.',
    deeper: 'Discordance between layers is expected and informative. It points to follow-up testing rather than to a conclusion.',
  },
  {
    id: 'gene-transfer',
    label: 'Sharing instructions between microbes',
    term: 'Horizontal gene transfer',
    plain: 'Microbes can hand copies of their resistance instructions to other microbes, even of different kinds.',
    scientific: 'Movement of genetic material between organisms by transformation, transduction, or conjugation, frequently mediated by plasmids and other mobile elements.',
    example: 'Many beta-lactamase genes sit on plasmids that can move between different members of the Enterobacterales.',
    deeper: 'A shared gene indicates a shared genetic pool. It is not by itself proof of a transmission event between particular people, farms, or hospitals.',
  },
  {
    id: 'plasmid',
    label: 'Travelling DNA ring',
    term: 'Plasmid',
    plain: 'A small ring of DNA that moves easily between microbes and often carries several resistance genes at once.',
    scientific: 'An extrachromosomal, usually circular, self-replicating DNA element that commonly carries accessory functions, including antimicrobial resistance determinants.',
    example: 'A single plasmid can carry genes for beta-lactam, aminoglycoside, and sulfonamide resistance together.',
    deeper: 'Plasmid host range, copy number, and stability influence how readily a gene spreads and how strongly it is expressed.',
  },
  {
    id: 'one-health',
    label: 'People, animals, and the environment together',
    term: 'One Health',
    plain: 'Looking at human health, animal health, and the environment as one connected picture.',
    scientific: 'An integrated framework that treats human, animal, plant, and environmental health as interconnected when analysing the emergence and spread of antimicrobial resistance.',
    example: 'The same resistance gene family can be detected in clinical isolates, livestock, and wastewater within one region.',
    deeper: 'Shared detections across sectors describe a connected resistome. They do not establish the direction, route, or timing of transfer.',
  },
  {
    id: 'aware',
    label: 'Careful-use groups for antibiotics',
    term: 'WHO AWaRe classification',
    plain: 'A WHO grouping that sorts antibiotics by how carefully they should be used.',
    scientific: 'The WHO AWaRe classification assigns antibiotics to Access, Watch, and Reserve groups to support appropriate use and national stewardship policy.',
    example: 'Access-group agents are preferred first-line options for many common infections; Reserve-group agents are held back for confirmed multidrug-resistant infections.',
    deeper: 'The category describes use priorities, not an indication for an individual patient. The current WHO list and qualified local guidance take precedence.',
  },
  {
    id: 'esbl',
    label: 'Broad-spectrum medicine-destroying enzymes',
    term: 'Extended-spectrum beta-lactamase (ESBL)',
    plain: 'Enzymes that defeat many of the commonly used penicillin-family antibiotics.',
    scientific: 'ESBLs hydrolyse oxyimino-cephalosporins and usually penicillins, but not cephamycins or carbapenems, and most are inhibited by clavulanate in vitro.',
    example: 'CTX-M-type enzymes are widespread in Escherichia coli and Klebsiella pneumoniae.',
    deeper: 'ESBL production is a laboratory-defined phenotype. Detecting an ESBL gene does not confirm the phenotype, and it says nothing about carbapenem activity.',
  },
  {
    id: 'surveillance',
    label: 'Tracking patterns over time',
    term: 'AMR surveillance',
    plain: 'Collecting results in a steady, organised way so patterns can be seen over time.',
    scientific: 'Continuous, method-standardised collection, analysis, and interpretation of resistance and antimicrobial-use data, with feedback to those able to act on it.',
    example: 'National programmes report organism\u2013drug combinations together with the test method and the sampling frame.',
    deeper: 'Comparability depends on harmonised methods, denominators, and metadata. Teaching indices are not measured prevalence.',
  },
  {
    id: 'resistome',
    label: 'The full set of resistance genes',
    term: 'Resistome',
    plain: 'The complete collection of resistance genes found in a sample, microbe, or environment.',
    scientific: 'The ensemble of antimicrobial resistance determinants, their precursors, and associated mobile genetic elements present in a genome, microbial community, or environment.',
    example: 'Sequencing one wastewater sample can reveal dozens of resistance gene families at once.',
    deeper: 'Resistome profiles describe DNA present in the sample. Relative abundance is shaped by extraction method, sequencing depth, and database choice.',
  },
  {
    id: 'susceptibility-testing',
    label: 'Laboratory testing of a medicine',
    term: 'Antimicrobial susceptibility testing (AST)',
    plain: 'Laboratory tests that check whether a specific medicine works against a specific microbe.',
    scientific: 'Standardised phenotypic methods \u2014 broth dilution, gradient diffusion, or disc diffusion \u2014 that measure inhibition of a defined isolate under controlled conditions.',
    example: 'A laboratory reports an isolate as susceptible, susceptible with increased exposure, or resistant for a given agent.',
    deeper: 'Results apply to that isolate, agent, method, and dosing context. They cannot be generalised to other patients, organisms, or settings.',
  },
]

export const glossaryById: Record<string, GlossaryTerm> = Object.fromEntries(glossary.map((term) => [term.id, term]))

export function termToExplanation(term: GlossaryTerm): TermExplanation {
  return { plain: term.plain, scientific: term.scientific, example: term.example, deeper: term.deeper }
}
