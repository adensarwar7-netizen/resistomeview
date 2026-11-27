import type { HealthSector } from '../types'

export const healthSectors: HealthSector[] = [
  {
    id: 'human',
    title: 'Human / Clinical Health',
    shortTitle: 'Human',
    description: 'Clinical AMR surveillance connects microorganisms, patient care, infection prevention, and antimicrobial use.',
    surveillance: [
      'Clinical microbiology and susceptibility testing',
      'Hospital and community infection-prevention programs',
      'Antimicrobial consumption and prescribing review',
      'Genomic surveillance interpreted with epidemiological data',
    ],
    examples: [
      'Healthcare-associated infections',
      'Community-acquired resistant infections',
      'Diagnostic stewardship',
    ],
    connectionNote: 'People move between homes, healthcare settings, food systems, and shared environments, creating opportunities for microbial exchange.',
    emphasis: [
      { label: 'Clinical sampling', value: 94 },
      { label: 'Phenotypic testing', value: 88 },
      { label: 'Agricultural link', value: 54 },
      { label: 'Environmental link', value: 62 },
      { label: 'Stewardship review', value: 86 },
    ],
  },
  {
    id: 'animal',
    title: 'Animal / Agricultural Health',
    shortTitle: 'Animal',
    description: 'Veterinary and agricultural surveillance considers animal health, husbandry, food production, and antimicrobial use.',
    surveillance: [
      'Veterinary diagnostic and susceptibility networks',
      'On-farm infection prevention and biosecurity',
      'Responsible antimicrobial use under veterinary oversight',
      'Food-chain and production-system monitoring',
    ],
    examples: [
      'Livestock and aquaculture health',
      'Companion-animal medicine',
      'Food-production quality assurance',
    ],
    connectionNote: 'Animals, people, food, manure, and water form linked systems. These relationships require evidence before being described as specific transmission events.',
    emphasis: [
      { label: 'Clinical sampling', value: 48 },
      { label: 'Phenotypic testing', value: 72 },
      { label: 'Agricultural link', value: 96 },
      { label: 'Environmental link', value: 78 },
      { label: 'Stewardship review', value: 84 },
    ],
  },
  {
    id: 'environment',
    title: 'Environmental Health',
    shortTitle: 'Environment',
    description: 'Environmental surveillance examines microbial communities, resistance determinants, and the pathways connecting ecosystems.',
    surveillance: [
      'Standardized water, soil, and sediment sampling',
      'Culture-based and molecular resistance monitoring',
      'Host attribution and method-aware interpretation',
      'Assessment of wastewater and agricultural pressures',
    ],
    examples: [
      'Wastewater and surface-water monitoring',
      'Soil and sediment microbial communities',
      'Pharmaceutical and agricultural runoff pressures',
    ],
    connectionNote: 'Environmental waters and soils receive inputs from multiple sectors. They can redistribute microorganisms and genes without a simple, provable source-to-recipient route.',
    emphasis: [
      { label: 'Clinical sampling', value: 42 },
      { label: 'Phenotypic testing', value: 56 },
      { label: 'Agricultural link', value: 76 },
      { label: 'Environmental link', value: 98 },
      { label: 'Stewardship review', value: 52 },
    ],
  },
]

export const sectorConnections = [
  { from: 'human', to: 'animal', label: 'Food, work & companionship' },
  { from: 'animal', to: 'environment', label: 'Water, soil & waste' },
  { from: 'environment', to: 'human', label: 'Water, food & ecosystems' },
]
