import type { Mechanism } from '../types'

export const mechanisms: Mechanism[] = [
  {
    id: 'enzymatic-inactivation',
    title: 'Enzymatic antimicrobial inactivation',
    shortTitle: 'Enzymatic inactivation',
    diagram: 'enzyme',
    description: 'Bacterial enzymes chemically modify or hydrolyze an antimicrobial, reducing its ability to reach and inhibit its target.',
    significance: 'Enzyme families can have narrow or broad substrate profiles. Variant-level differences matter, so a family name alone rarely predicts the complete resistance phenotype.',
    markers: ['blaCTX-M', 'blaTEM', 'blaSHV'],
    antimicrobialClasses: ['β-lactams'],
    color: '#138A83',
    steps: [
      { id: 'approach', title: 'Antimicrobial approaches', description: 'The molecule moves toward a bacterial target; for β-lactams, the relevant targets are penicillin-binding proteins.' },
      { id: 'enzyme', title: 'Resistance enzyme acts', description: 'A β-lactamase binds the antibiotic and hydrolyzes its β-lactam ring.' },
      { id: 'outcome', title: 'Target inhibition is reduced', description: 'The modified antibiotic is less able to inhibit cell-wall synthesis. The magnitude depends on enzyme, variant, expression, and bacterial context.' },
    ],
  },
  {
    id: 'target-alteration',
    title: 'Alteration of antimicrobial targets',
    shortTitle: 'Target alteration',
    diagram: 'target',
    description: 'A target is structurally changed, replaced, or protected so that the antimicrobial no longer binds effectively while retaining enough biological function.',
    significance: 'This mechanism can produce high-level resistance to a drug class. It may arise through mutation or acquisition of an alternative target, depending on the organism.',
    markers: ['mecA', 'vanA', 'sul1'],
    antimicrobialClasses: ['β-lactams', 'Glycopeptides', 'Sulfonamides'],
    color: '#6686A5',
    steps: [
      { id: 'normal', title: 'Normal target is available', description: 'The antimicrobial normally recognizes a specific cellular structure or enzyme.' },
      { id: 'change', title: 'Target structure changes', description: 'Examples include PBP2a, altered peptidoglycan precursors, or an insensitive metabolic enzyme.' },
      { id: 'outcome', title: 'Binding affinity falls', description: 'The drug may still be present, but it no longer inhibits the altered target efficiently.' },
    ],
  },
  {
    id: 'reduced-permeability',
    title: 'Reduced membrane permeability',
    shortTitle: 'Reduced permeability',
    diagram: 'permeability',
    description: 'Changes in the outer membrane reduce antibiotic entry, lowering the concentration that reaches an intracellular target.',
    significance: 'Permeability often acts together with efflux or enzymatic resistance. Its contribution depends on membrane composition, porins, species, and the compound.',
    markers: ['ompF / ompC regulation'],
    antimicrobialClasses: ['Multiple antimicrobial classes'],
    color: '#D69B36',
    steps: [
      { id: 'outside', title: 'Extracellular antibiotic', description: 'Drug concentration outside the cell is only one part of the exposure equation.' },
      { id: 'entry', title: 'Entry becomes limiting', description: 'Reduced or altered porin-mediated passage limits influx across the Gram-negative outer membrane.' },
      { id: 'outcome', title: 'Intracellular exposure falls', description: 'Less antibiotic reaches its target; combined mechanisms can increase resistance further.' },
    ],
  },
  {
    id: 'active-efflux',
    title: 'Active efflux',
    shortTitle: 'Active efflux',
    diagram: 'efflux',
    description: 'Membrane transport systems export antimicrobials from the cell, lowering intracellular drug accumulation.',
    significance: 'Efflux may be intrinsic or acquired and can affect one drug or multiple classes. Expression and regulatory state strongly influence its impact.',
    markers: ['acrB', 'tetA'],
    antimicrobialClasses: ['Tetracyclines', 'Multiple antimicrobial classes'],
    color: '#C94C4C',
    steps: [
      { id: 'entry', title: 'Drug enters the cell', description: 'The antimicrobial crosses the cell envelope to a variable degree.' },
      { id: 'export', title: 'Transporter exports drug', description: 'Energy-coupled pumps move substrates across the cytoplasmic or outer membrane system.' },
      { id: 'outcome', title: 'Intracellular concentration drops', description: 'Reduced accumulation protects the target. Efflux often collaborates with reduced permeability.' },
    ],
  },
  {
    id: 'pathway-bypass',
    title: 'Metabolic pathway bypass',
    shortTitle: 'Pathway bypass',
    diagram: 'bypass',
    description: 'An alternative metabolic route or resistant enzyme allows an essential process to continue despite inhibition of the usual pathway.',
    significance: 'Bypass mechanisms emphasize that resistance can reflect network-level metabolism rather than a single altered drug target.',
    markers: ['Alternative folate enzymes', 'trimethoprim-resistant DHFR variants'],
    antimicrobialClasses: ['Folate-pathway inhibitors'],
    color: '#7A6FA8',
    steps: [
      { id: 'pathway', title: 'Normal metabolic route', description: 'A pathway supplies an essential cellular product such as a folate cofactor.' },
      { id: 'block', title: 'Antimicrobial blocks a step', description: 'The drug inhibits an enzyme in the usual route.' },
      { id: 'outcome', title: 'Alternative route sustains growth', description: 'An insensitive enzyme or alternative substrate route permits pathway output to continue.' },
    ],
  },
  {
    id: 'biofilm-tolerance',
    title: 'Biofilm-associated tolerance',
    shortTitle: 'Biofilm tolerance',
    diagram: 'biofilm',
    description: 'Cells in structured surface-associated communities can survive antimicrobial exposure through multiple community-level physiological changes.',
    significance: 'Biofilm-associated tolerance is not identical to inherited resistance. Persister cells, gradients, and matrix effects can increase survival without a stable MIC shift.',
    markers: ['Community phenotype — no single defining gene'],
    antimicrobialClasses: ['Multiple antimicrobial classes'],
    color: '#3D8B6D',
    steps: [
      { id: 'community', title: 'Community forms', description: 'Bacteria attach and produce an extracellular matrix on a surface.' },
      { id: 'gradients', title: 'Local conditions vary', description: 'Oxygen, nutrient, and drug gradients create physiologically diverse microenvironments.' },
      { id: 'outcome', title: 'Tolerance can increase', description: 'Some cells survive exposure and may regrow. This does not automatically mean genetic resistance has emerged.' },
    ],
  },
]

export const mechanismColors = ['#138A83', '#6686A5', '#D69B36', '#C94C4C', '#7A6FA8', '#3D8B6D']

export const markerDistribution = mechanisms.map((mechanism) => ({
  id: mechanism.id,
  name: mechanism.shortTitle,
  value: mechanism.markers.length,
  color: mechanism.color,
}))
