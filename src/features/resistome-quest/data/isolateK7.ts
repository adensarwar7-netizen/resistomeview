import { AntibioticResult, BranchTestId, ClueItem, LabObjectId, MechanismId } from '../game-engine/types';

export const ISOLATE_K7_SUSCEPTIBILITY: AntibioticResult[] = [
  { id: 'amp', antibioticKey: 'abx.ampicillin', classKey: 'abxClass.penicillin', zoneMm: 6, status: 'Resistant' },
  { id: 'cro', antibioticKey: 'abx.ceftriaxone', classKey: 'abxClass.ceph3', zoneMm: 11, status: 'Resistant', notable: true },
  { id: 'ctx', antibioticKey: 'abx.cefotaxime', classKey: 'abxClass.ceph3', zoneMm: 10, status: 'Resistant', notable: true },
  { id: 'caz', antibioticKey: 'abx.ceftazidime', classKey: 'abxClass.ceph3', zoneMm: 12, status: 'Resistant', notable: true },
  { id: 'fox', antibioticKey: 'abx.cefoxitin', classKey: 'abxClass.cephamycin', zoneMm: 22, status: 'Susceptible', notable: true },
  { id: 'mem', antibioticKey: 'abx.meropenem', classKey: 'abxClass.carbapenem', zoneMm: 27, status: 'Susceptible', notable: true },
  { id: 'ipm', antibioticKey: 'abx.imipenem', classKey: 'abxClass.carbapenem', zoneMm: 26, status: 'Susceptible', notable: true },
  { id: 'gen', antibioticKey: 'abx.gentamicin', classKey: 'abxClass.aminoglycoside', zoneMm: 9, status: 'Resistant' },
  { id: 'sxt', antibioticKey: 'abx.tmpsmx', classKey: 'abxClass.folate', zoneMm: 8, status: 'Resistant' },
  { id: 'cip', antibioticKey: 'abx.ciprofloxacin', classKey: 'abxClass.fluoroquinolone', zoneMm: 19, status: 'Intermediate', notable: true },
];

export const ALL_CLUES: Record<string, ClueItem> = {
  clue_smudged_parcel: {
    id: 'clue_smudged_parcel',
    titleKey: 'clues.smudgedParcel.title',
    summaryKey: 'clues.smudgedParcel.summary',
    epistemicCategory: 'observation',
    source: 'sample_container',
    stickerIcon: 'parcel',
  },
  clue_colony_morphology: {
    id: 'clue_colony_morphology',
    titleKey: 'clues.colonyMorphology.title',
    summaryKey: 'clues.colonyMorphology.summary',
    epistemicCategory: 'observation',
    source: 'petri_dishes',
    stickerIcon: 'petri',
  },
  clue_gram_rods: {
    id: 'clue_gram_rods',
    titleKey: 'clues.gramRods.title',
    summaryKey: 'clues.gramRods.summary',
    epistemicCategory: 'observation',
    source: 'microscope',
    stickerIcon: 'microscope',
    scienceTermKey: 'terms.gramNegative',
  },
  clue_incubator_temp: {
    id: 'clue_incubator_temp',
    titleKey: 'clues.incubatorTemp.title',
    summaryKey: 'clues.incubatorTemp.summary',
    epistemicCategory: 'observation',
    source: 'incubator',
    stickerIcon: 'thermo',
  },
  clue_ast_pattern: {
    id: 'clue_ast_pattern',
    titleKey: 'clues.astPattern.title',
    summaryKey: 'clues.astPattern.summary',
    epistemicCategory: 'observation',
    source: 'disc_plate',
    stickerIcon: 'scissors',
    scienceTermKey: 'terms.cephalosporin',
  },
  clue_carbapenem_susceptible: {
    id: 'clue_carbapenem_susceptible',
    titleKey: 'clues.carbapenemSusceptible.title',
    summaryKey: 'clues.carbapenemSusceptible.summary',
    epistemicCategory: 'inference',
    source: 'disc_plate',
    stickerIcon: 'shield',
    scienceTermKey: 'terms.carbapenem',
  },
  clue_cefoxitin_susceptible: {
    id: 'clue_cefoxitin_susceptible',
    titleKey: 'clues.cefoxitinSusceptible.title',
    summaryKey: 'clues.cefoxitinSusceptible.summary',
    epistemicCategory: 'inference',
    source: 'disc_plate',
    stickerIcon: 'key',
    scienceTermKey: 'terms.cefoxitin',
  },
  clue_clavulanate_synergy: {
    id: 'clue_clavulanate_synergy',
    titleKey: 'clues.clavulanateSynergy.title',
    summaryKey: 'clues.clavulanateSynergy.summary',
    epistemicCategory: 'observation',
    source: 'clavulanate_synergy',
    stickerIcon: 'shield',
    scienceTermKey: 'terms.esbl',
  },
  clue_efflux_minor: {
    id: 'clue_efflux_minor',
    titleKey: 'clues.effluxMinor.title',
    summaryKey: 'clues.effluxMinor.summary',
    epistemicCategory: 'observation',
    source: 'efflux_inhibitor',
    stickerIcon: 'door',
    scienceTermKey: 'terms.effluxPump',
  },
  clue_plasmid_conjugation: {
    id: 'clue_plasmid_conjugation',
    titleKey: 'clues.plasmidConjugation.title',
    summaryKey: 'clues.plasmidConjugation.summary',
    epistemicCategory: 'observation',
    source: 'conjugation_plasmid',
    stickerIcon: 'satchel',
    scienceTermKey: 'terms.plasmid',
  },
};

export const LAB_OBJECT_CLUE_MAP: Partial<Record<LabObjectId, string[]>> = {
  sample_container: ['clue_smudged_parcel'],
  petri_dishes: ['clue_colony_morphology'],
  microscope: ['clue_gram_rods'],
  incubator: ['clue_incubator_temp'],
  disc_plate: ['clue_ast_pattern', 'clue_carbapenem_susceptible', 'clue_cefoxitin_susceptible'],
};

export const BRANCH_TEST_CLUE_MAP: Record<BranchTestId, string[]> = {
  clavulanate_synergy: ['clue_clavulanate_synergy'],
  efflux_inhibitor: ['clue_efflux_minor'],
  conjugation_plasmid: ['clue_plasmid_conjugation'],
};

export const MECHANISM_OPTIONS: {
  id: MechanismId;
  titleKey: string;
  metaphorKey: string;
  scientificKey: string;
}[] = [
  {
    id: 'esbl',
    titleKey: 'verdict.mechanisms.esbl.title',
    metaphorKey: 'verdict.mechanisms.esbl.metaphor',
    scientificKey: 'verdict.mechanisms.esbl.scientific',
  },
  {
    id: 'efflux',
    titleKey: 'verdict.mechanisms.efflux.title',
    metaphorKey: 'verdict.mechanisms.efflux.metaphor',
    scientificKey: 'verdict.mechanisms.efflux.scientific',
  },
  {
    id: 'target_mod',
    titleKey: 'verdict.mechanisms.targetMod.title',
    metaphorKey: 'verdict.mechanisms.targetMod.metaphor',
    scientificKey: 'verdict.mechanisms.targetMod.scientific',
  },
  {
    id: 'carbapenemase',
    titleKey: 'verdict.mechanisms.carbapenemase.title',
    metaphorKey: 'verdict.mechanisms.carbapenemase.metaphor',
    scientificKey: 'verdict.mechanisms.carbapenemase.scientific',
  },
  {
    id: 'ampc',
    titleKey: 'verdict.mechanisms.ampc.title',
    metaphorKey: 'verdict.mechanisms.ampc.metaphor',
    scientificKey: 'verdict.mechanisms.ampc.scientific',
  },
];

export const ESSENTIAL_EVIDENCE_IDS = [
  'clue_ast_pattern',
  'clue_clavulanate_synergy',
  'clue_plasmid_conjugation',
];
