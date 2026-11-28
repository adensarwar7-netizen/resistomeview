export type Language = 'en' | 'ur';

export type CharacterId = 'nova' | 'rovi' | 'narrator';

export type CharacterExpression =
  | 'neutral'
  | 'happy'
  | 'curious'
  | 'thinking'
  | 'concerned'
  | 'surprised'
  | 'proud';

export type SceneId =
  | 'title'
  | 'arrival'
  | 'briefing'
  | 'laboratory'
  | 'microscope'
  | 'evidence_board'
  | 'verdict';

export type SusceptibilityStatus = 'Resistant' | 'Intermediate' | 'Susceptible';

export interface AntibioticResult {
  id: string;
  antibioticKey: string;
  classKey: string;
  zoneMm: number;
  status: SusceptibilityStatus;
  notable?: boolean;
}

export type LabObjectId =
  | 'sample_container'
  | 'petri_dishes'
  | 'microscope'
  | 'disc_plate'
  | 'incubator'
  | 'notice_board'
  | 'field_notes';

export type BranchTestId =
  | 'clavulanate_synergy'
  | 'efflux_inhibitor'
  | 'conjugation_plasmid';

export type MechanismId =
  | 'esbl'
  | 'efflux'
  | 'target_mod'
  | 'carbapenemase'
  | 'ampc';

export type AlternativeRating = 'supported' | 'uncertain' | 'not_supported';

export type CertaintyLevel = 'preliminary' | 'well_supported' | 'conclusive';

export interface ClueItem {
  id: string;
  titleKey: string;
  summaryKey: string;
  epistemicCategory: 'observation' | 'hypothesis' | 'inference';
  source: string;
  stickerIcon: 'parcel' | 'petri' | 'microscope' | 'thermo' | 'shield' | 'lock' | 'key' | 'scissors' | 'door' | 'satchel';
  scienceTermKey?: string;
}

export interface DialogueLine {
  id: string;
  speaker: CharacterId;
  expression: CharacterExpression;
  textKey: string;
}

export interface DialogueHistoryEntry {
  id: string;
  speaker: CharacterId;
  expression: CharacterExpression;
  text: string;
  timestamp: number;
}

export interface VerdictSubmission {
  primaryMechanism: MechanismId;
  supportingClueIds: string[];
  alternativeRatings: Record<Exclude<MechanismId, 'esbl'>, AlternativeRating>;
  certainty: CertaintyLevel;
  rushedSubmission: boolean;
}

export type ClaimFeedbackCategory = 'supported' | 'uncertain' | 'not_supported';

export interface VerdictClaimFeedback {
  id: string;
  labelKey: string;
  category: ClaimFeedbackCategory;
  explanationKey: string;
}

export type EndingTier = 'quiet_confirmation' | 'promising_lead' | 'back_to_bench';

export interface VerdictEvaluation {
  endingTier: EndingTier;
  score: number;
  claims: VerdictClaimFeedback[];
  roviSummaryKey: string;
  novaClosingKey: string;
}

export interface AchievementDef {
  id: string;
  titleKey: string;
  descriptionKey: string;
  iconName: 'microscope' | 'flask' | 'compass' | 'book' | 'award' | 'sparkles';
}

export interface GameProgressState {
  version: 1;
  language: Language;
  muted: boolean;
  currentScene: SceneId;
  arrivalStep: number;
  briefingStep: number;
  briefingCompleted: boolean;
  inspectedObjects: LabObjectId[];
  astInspected: boolean;
  orderedTests: BranchTestId[];
  exploredMechanisms: string[];
  collectedClues: string[];
  pinnedClues: string[];
  rushedWarningSeen: boolean;
  rushedChoiceMade: 'none' | 'returned_to_lab' | 'insisted_early';
  verdictSubmission: VerdictSubmission | null;
  verdictEvaluation: VerdictEvaluation | null;
  missionCompleted: boolean;
  unlockedAchievements: string[];
  dialogueHistory: DialogueHistoryEntry[];
  replayCount: number;
}
