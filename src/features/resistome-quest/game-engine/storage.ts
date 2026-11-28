import { GameProgressState, LabObjectId, BranchTestId, SceneId } from './types';

export const STORAGE_KEY = 'resistomeview:quest:v1';

const VALID_SCENES: SceneId[] = [
  'title',
  'arrival',
  'briefing',
  'laboratory',
  'microscope',
  'evidence_board',
  'verdict',
];

const VALID_OBJECTS: LabObjectId[] = [
  'sample_container',
  'petri_dishes',
  'microscope',
  'disc_plate',
  'incubator',
  'notice_board',
  'field_notes',
];

const VALID_TESTS: BranchTestId[] = [
  'clavulanate_synergy',
  'efflux_inhibitor',
  'conjugation_plasmid',
];

export function createInitialGameState(preservePrefs?: Partial<Pick<GameProgressState, 'language' | 'muted' | 'unlockedAchievements' | 'replayCount'>>): GameProgressState {
  return {
    version: 1,
    language: preservePrefs?.language === 'ur' ? 'ur' : 'en',
    muted: Boolean(preservePrefs?.muted),
    currentScene: 'title',
    arrivalStep: 0,
    briefingStep: 0,
    briefingCompleted: false,
    inspectedObjects: [],
    astInspected: false,
    orderedTests: [],
    exploredMechanisms: [],
    collectedClues: [],
    pinnedClues: [],
    rushedWarningSeen: false,
    rushedChoiceMade: 'none',
    verdictSubmission: null,
    verdictEvaluation: null,
    missionCompleted: false,
    unlockedAchievements: Array.isArray(preservePrefs?.unlockedAchievements)
      ? preservePrefs.unlockedAchievements.filter((item): item is string => typeof item === 'string')
      : [],
    dialogueHistory: [],
    replayCount: typeof preservePrefs?.replayCount === 'number' ? preservePrefs.replayCount : 0,
  };
}

export function loadSavedProgress(): GameProgressState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createInitialGameState();
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialGameState();
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return createInitialGameState();
    }

    const record = parsed as Record<string, unknown>;
    if (record.version !== 1) {
      return createInitialGameState();
    }

    const base = createInitialGameState();

    const language = record.language === 'ur' ? 'ur' : 'en';
    const currentScene =
      typeof record.currentScene === 'string' && VALID_SCENES.includes(record.currentScene as SceneId)
        ? (record.currentScene as SceneId)
        : 'title';

    const inspectedObjects = Array.isArray(record.inspectedObjects)
      ? record.inspectedObjects.filter((v): v is LabObjectId => VALID_OBJECTS.includes(v as LabObjectId))
      : [];

    const orderedTests = Array.isArray(record.orderedTests)
      ? record.orderedTests.filter((v): v is BranchTestId => VALID_TESTS.includes(v as BranchTestId))
      : [];

    const stringArray = (val: unknown): string[] =>
      Array.isArray(val) ? val.filter((v): v is string => typeof v === 'string') : [];

    const rushedChoiceMade =
      record.rushedChoiceMade === 'returned_to_lab' || record.rushedChoiceMade === 'insisted_early'
        ? record.rushedChoiceMade
        : 'none';

    return {
      ...base,
      language,
      muted: Boolean(record.muted),
      currentScene,
      arrivalStep: typeof record.arrivalStep === 'number' && record.arrivalStep >= 0 ? Math.min(record.arrivalStep, 10) : 0,
      briefingStep: typeof record.briefingStep === 'number' && record.briefingStep >= 0 ? Math.min(record.briefingStep, 10) : 0,
      briefingCompleted: Boolean(record.briefingCompleted),
      inspectedObjects,
      astInspected: Boolean(record.astInspected),
      orderedTests,
      exploredMechanisms: stringArray(record.exploredMechanisms),
      collectedClues: stringArray(record.collectedClues),
      pinnedClues: stringArray(record.pinnedClues),
      rushedWarningSeen: Boolean(record.rushedWarningSeen),
      rushedChoiceMade,
      verdictSubmission:
        record.verdictSubmission && typeof record.verdictSubmission === 'object'
          ? (record.verdictSubmission as GameProgressState['verdictSubmission'])
          : null,
      verdictEvaluation:
        record.verdictEvaluation && typeof record.verdictEvaluation === 'object'
          ? (record.verdictEvaluation as GameProgressState['verdictEvaluation'])
          : null,
      missionCompleted: Boolean(record.missionCompleted),
      unlockedAchievements: stringArray(record.unlockedAchievements),
      dialogueHistory: Array.isArray(record.dialogueHistory)
        ? record.dialogueHistory.slice(-40)
        : [],
      replayCount: typeof record.replayCount === 'number' && record.replayCount >= 0 ? record.replayCount : 0,
    };
  } catch {
    // Gracefully recover from corrupted JSON or blocked storage
    return createInitialGameState();
  }
}

export function saveProgress(state: GameProgressState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota or private-mode errors safely
  }
}

export function clearSavedProgress(): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors safely
  }
}
