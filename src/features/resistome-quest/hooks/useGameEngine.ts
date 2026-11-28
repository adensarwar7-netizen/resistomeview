import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BRANCH_TEST_CLUE_MAP,
  LAB_OBJECT_CLUE_MAP,
} from '../data/isolateK7';
import { soundEngine } from '../game-engine/audio';
import {
  clearSavedProgress,
  createInitialGameState,
  loadSavedProgress,
  saveProgress,
} from '../game-engine/storage';
import {
  BranchTestId,
  CharacterExpression,
  CharacterId,
  GameProgressState,
  LabObjectId,
  Language,
  SceneId,
  VerdictSubmission,
} from '../game-engine/types';
import { evaluateVerdict } from '../game-engine/verdictEvaluator';
import { getTranslation } from '../translations';

function computeAchievements(state: GameProgressState): string[] {
  const unlocked = new Set(state.unlockedAchievements);

  if (state.inspectedObjects.length >= 5) {
    unlocked.add('ach_careful_observer');
  }
  if (state.orderedTests.includes('clavulanate_synergy')) {
    unlocked.add('ach_synergy_seeker');
  }
  if (state.orderedTests.includes('conjugation_plasmid')) {
    unlocked.add('ach_plasmid_tracker');
  }
  if (state.rushedChoiceMade === 'returned_to_lab') {
    unlocked.add('ach_patient_scientist');
  }
  if (state.pinnedClues.length >= 4) {
    unlocked.add('ach_evidence_curator');
  }
  if (state.verdictEvaluation?.endingTier === 'quiet_confirmation') {
    unlocked.add('ach_quiet_confirmation');
  }

  return Array.from(unlocked);
}

export function useGameEngine() {
  const [state, setState] = useState<GameProgressState>(() => loadSavedProgress());

  // Sync audio mute state
  useEffect(() => {
    soundEngine.setMuted(state.muted);
  }, [state.muted]);

  // Persist to localStorage under resistomeview:quest:v1
  useEffect(() => {
    saveProgress(state);
  }, [state]);

  const t = useCallback(
    (key: string) => getTranslation(state.language, key),
    [state.language]
  );

  const toggleLanguage = useCallback(() => {
    soundEngine.playTone('click');
    setState((prev) => ({
      ...prev,
      language: prev.language === 'en' ? 'ur' : 'en',
    }));
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setState((prev) => ({ ...prev, language: lang }));
  }, []);

  const toggleMute = useCallback(() => {
    setState((prev) => {
      const nextMuted = !prev.muted;
      soundEngine.setMuted(nextMuted);
      if (!nextMuted) {
        soundEngine.playTone('click');
      }
      return { ...prev, muted: nextMuted };
    });
  }, []);

  const setScene = useCallback((scene: SceneId) => {
    soundEngine.playTone('advance');
    setState((prev) => ({ ...prev, currentScene: scene }));
  }, []);

  const appendDialogueHistory = useCallback(
    (speaker: CharacterId, expression: CharacterExpression, text: string) => {
      setState((prev) => {
        const last = prev.dialogueHistory[prev.dialogueHistory.length - 1];
        if (last && last.text === text && last.speaker === speaker) {
          return prev;
        }
        const nextHistory = [
          ...prev.dialogueHistory.slice(-39),
          {
            id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            speaker,
            expression,
            text,
            timestamp: Date.now(),
          },
        ];
        return { ...prev, dialogueHistory: nextHistory };
      });
    },
    []
  );

  const startMission = useCallback(() => {
    soundEngine.playTone('chime');
    setState((prev) => ({
      ...prev,
      currentScene: prev.briefingCompleted
        ? 'laboratory'
        : prev.arrivalStep > 0
        ? 'arrival'
        : 'arrival',
    }));
  }, []);

  const advanceArrival = useCallback((totalSteps: number) => {
    soundEngine.playTone('advance');
    setState((prev) => {
      if (prev.arrivalStep + 1 >= totalSteps) {
        return { ...prev, arrivalStep: totalSteps, currentScene: 'briefing' };
      }
      return { ...prev, arrivalStep: prev.arrivalStep + 1 };
    });
  }, []);

  const advanceBriefing = useCallback((totalSteps: number) => {
    soundEngine.playTone('advance');
    setState((prev) => {
      if (prev.briefingStep + 1 >= totalSteps) {
        return {
          ...prev,
          briefingStep: totalSteps,
          briefingCompleted: true,
          currentScene: 'laboratory',
        };
      }
      return { ...prev, briefingStep: prev.briefingStep + 1 };
    });
  }, []);

  const inspectLabObject = useCallback((objId: LabObjectId) => {
    soundEngine.playTone('clue');
    setState((prev) => {
      const inspectedObjects = prev.inspectedObjects.includes(objId)
        ? prev.inspectedObjects
        : [...prev.inspectedObjects, objId];

      const newClues = LAB_OBJECT_CLUE_MAP[objId] ?? [];
      const collectedClues = Array.from(new Set([...prev.collectedClues, ...newClues]));

      const updated: GameProgressState = {
        ...prev,
        inspectedObjects,
        collectedClues,
      };
      return {
        ...updated,
        unlockedAchievements: computeAchievements(updated),
      };
    });
  }, []);

  const markAstInspected = useCallback(() => {
    soundEngine.playTone('clue');
    setState((prev) => {
      const collectedClues = Array.from(
        new Set([
          ...prev.collectedClues,
          'clue_ast_pattern',
          'clue_carbapenem_susceptible',
          'clue_cefoxitin_susceptible',
        ])
      );
      const updated: GameProgressState = {
        ...prev,
        astInspected: true,
        collectedClues,
      };
      return {
        ...updated,
        unlockedAchievements: computeAchievements(updated),
      };
    });
  }, []);

  const orderFollowUpTest = useCallback((testId: BranchTestId) => {
    soundEngine.playTone('clue');
    setState((prev) => {
      const orderedTests = prev.orderedTests.includes(testId)
        ? prev.orderedTests
        : [...prev.orderedTests, testId];
      const newClues = BRANCH_TEST_CLUE_MAP[testId] ?? [];
      const collectedClues = Array.from(new Set([...prev.collectedClues, ...newClues]));

      const updated: GameProgressState = {
        ...prev,
        orderedTests,
        collectedClues,
      };
      return {
        ...updated,
        unlockedAchievements: computeAchievements(updated),
      };
    });
  }, []);

  const markMechanismExplored = useCallback((mechId: string) => {
    soundEngine.playTone('click');
    setState((prev) => ({
      ...prev,
      exploredMechanisms: prev.exploredMechanisms.includes(mechId)
        ? prev.exploredMechanisms
        : [...prev.exploredMechanisms, mechId],
    }));
  }, []);

  const togglePinClue = useCallback((clueId: string) => {
    soundEngine.playTone('click');
    setState((prev) => {
      const isPinned = prev.pinnedClues.includes(clueId);
      const pinnedClues = isPinned
        ? prev.pinnedClues.filter((id) => id !== clueId)
        : [...prev.pinnedClues, clueId];
      const updated: GameProgressState = { ...prev, pinnedClues };
      return {
        ...updated,
        unlockedAchievements: computeAchievements(updated),
      };
    });
  }, []);

  const recordRushedChoice = useCallback((choice: 'returned_to_lab' | 'insisted_early') => {
    soundEngine.playTone(choice === 'returned_to_lab' ? 'advance' : 'warning');
    setState((prev) => {
      const updated: GameProgressState = {
        ...prev,
        rushedWarningSeen: true,
        rushedChoiceMade: choice,
        currentScene: choice === 'returned_to_lab' ? 'microscope' : 'verdict',
      };
      return {
        ...updated,
        unlockedAchievements: computeAchievements(updated),
      };
    });
  }, []);

  const submitVerdict = useCallback((submission: VerdictSubmission) => {
    setState((prev) => {
      const evaluation = evaluateVerdict(submission, prev.orderedTests, prev.collectedClues);
      soundEngine.playTone(evaluation.endingTier === 'quiet_confirmation' ? 'chime' : 'advance');
      const updated: GameProgressState = {
        ...prev,
        verdictSubmission: submission,
        verdictEvaluation: evaluation,
        missionCompleted: true,
      };
      return {
        ...updated,
        unlockedAchievements: computeAchievements(updated),
      };
    });
  }, []);

  const reviseVerdict = useCallback(() => {
    soundEngine.playTone('click');
    setState((prev) => ({
      ...prev,
      verdictSubmission: null,
      verdictEvaluation: null,
    }));
  }, []);

  const replayMission = useCallback(() => {
    soundEngine.playTone('chime');
    setState((prev) =>
      createInitialGameState({
        language: prev.language,
        muted: prev.muted,
        unlockedAchievements: prev.unlockedAchievements,
        replayCount: prev.replayCount + 1,
      })
    );
  }, []);

  const resetAllSavedData = useCallback(() => {
    clearSavedProgress();
    soundEngine.playTone('click');
    setState((prev) =>
      createInitialGameState({
        language: prev.language,
        muted: prev.muted,
      })
    );
  }, []);

  const hasSavedProgress = useMemo(
    () =>
      state.arrivalStep > 0 ||
      state.briefingCompleted ||
      state.inspectedObjects.length > 0 ||
      state.collectedClues.length > 0 ||
      state.missionCompleted,
    [state]
  );

  const needsMoreConfirmatoryTests = useMemo(
    () =>
      !state.orderedTests.includes('clavulanate_synergy') ||
      !state.orderedTests.includes('conjugation_plasmid'),
    [state.orderedTests]
  );

  return {
    state,
    t,
    hasSavedProgress,
    needsMoreConfirmatoryTests,
    toggleLanguage,
    setLanguage,
    toggleMute,
    setScene,
    appendDialogueHistory,
    startMission,
    advanceArrival,
    advanceBriefing,
    inspectLabObject,
    markAstInspected,
    orderFollowUpTest,
    markMechanismExplored,
    togglePinClue,
    recordRushedChoice,
    submitVerdict,
    reviseVerdict,
    replayMission,
    resetAllSavedData,
  };
}
