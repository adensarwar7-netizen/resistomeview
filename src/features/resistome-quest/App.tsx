import { useState } from 'react';
import { AchievementsModal } from './components/AchievementsModal';
import { EvidenceBoardModal } from './components/EvidenceBoardModal';
import { GameShell } from './components/GameShell';
import { HowToPlayModal } from './components/HowToPlayModal';
import { NotebookModal } from './components/NotebookModal';
import { PauseMenuModal } from './components/PauseMenuModal';
import { SceneTransition } from './components/SceneTransition';
import { ACHIEVEMENTS } from './data/achievements';
import { useGameEngine } from './hooks/useGameEngine';
import { useReducedMotion } from './hooks/useReducedMotion';
import { ArrivalScene } from './scenes/ArrivalScene';
import { BriefingScene } from './scenes/BriefingScene';
import { LaboratoryScene } from './scenes/LaboratoryScene';
import { MicroscopeScene } from './scenes/MicroscopeScene';
import { TitleScene } from './scenes/TitleScene';
import { VerdictScene } from './scenes/VerdictScene';

interface ResistomeQuestAppProps {
  onExit: () => void;
}

export default function App({ onExit }: ResistomeQuestAppProps) {
  const {
    state,
    t,
    hasSavedProgress,
    needsMoreConfirmatoryTests,
    toggleLanguage,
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
  } = useGameEngine();

  const { reducedMotion, pageHidden } = useReducedMotion();

  const [notebookOpen, setNotebookOpen] = useState(false);
  const [boardOpen, setBoardOpen] = useState(false);
  const [howToPlayOpen, setHowToPlayOpen] = useState(false);
  const [achievementsOpen, setAchievementsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <GameShell
      currentScene={state.currentScene}
      language={state.language}
      muted={state.muted}
      clueCount={state.collectedClues.length}
      pinnedCount={state.pinnedClues.length}
      achievementCount={state.unlockedAchievements.length}
      totalAchievements={ACHIEVEMENTS.length}
      reducedMotion={reducedMotion}
      pageHidden={pageHidden}
      t={t}
      onToggleLanguage={toggleLanguage}
      onToggleMute={toggleMute}
      onOpenNotebook={() => setNotebookOpen(true)}
      onOpenEvidenceBoard={() => setBoardOpen(true)}
      onOpenAchievements={() => setAchievementsOpen(true)}
      onOpenMenu={() => setMenuOpen(true)}
      onExit={onExit}
    >
      <SceneTransition scene={state.currentScene} reducedMotion={reducedMotion}>
        {state.currentScene === 'title' && (
          <TitleScene
            language={state.language}
            muted={state.muted}
            hasSavedProgress={hasSavedProgress}
            t={t}
            onStart={startMission}
            onToggleLanguage={toggleLanguage}
            onToggleMute={toggleMute}
            onOpenHowToPlay={() => setHowToPlayOpen(true)}
          />
        )}

        {state.currentScene === 'arrival' && (
          <ArrivalScene
            step={state.arrivalStep}
            language={state.language}
            reducedMotion={reducedMotion}
            history={state.dialogueHistory}
            t={t}
            onAdvance={advanceArrival}
            onLineShown={appendDialogueHistory}
          />
        )}

        {state.currentScene === 'briefing' && (
          <BriefingScene
            step={state.briefingStep}
            language={state.language}
            reducedMotion={reducedMotion}
            history={state.dialogueHistory}
            t={t}
            onAdvance={advanceBriefing}
            onLineShown={appendDialogueHistory}
          />
        )}

        {(state.currentScene === 'laboratory' || state.currentScene === 'evidence_board') && (
          <LaboratoryScene
            inspectedObjects={state.inspectedObjects}
            language={state.language}
            reducedMotion={reducedMotion}
            history={state.dialogueHistory}
            t={t}
            onInspectObject={inspectLabObject}
            onOpenInvestigation={() => setScene('microscope')}
            onOpenEvidenceBoard={() => setBoardOpen(true)}
            onGoToVerdict={() => setScene('verdict')}
            onLineShown={appendDialogueHistory}
          />
        )}

        {state.currentScene === 'microscope' && (
          <MicroscopeScene
            astInspected={state.astInspected}
            orderedTests={state.orderedTests}
            exploredMechanisms={state.exploredMechanisms}
            t={t}
            onInspectAst={markAstInspected}
            onOrderTest={orderFollowUpTest}
            onExploreMechanism={markMechanismExplored}
            onBackToLab={() => setScene('laboratory')}
            onGoToVerdict={() => setScene('verdict')}
          />
        )}

        {state.currentScene === 'verdict' && (
          <VerdictScene
            collectedClues={state.collectedClues}
            pinnedClues={state.pinnedClues}
            orderedTests={state.orderedTests}
            unlockedAchievements={state.unlockedAchievements}
            needsMoreConfirmatoryTests={needsMoreConfirmatoryTests}
            rushedChoiceMade={state.rushedChoiceMade}
            verdictEvaluation={state.verdictEvaluation}
            t={t}
            onRushedChoice={recordRushedChoice}
            onSubmitVerdict={submitVerdict}
            onReviseVerdict={reviseVerdict}
            onBackToBench={() => setScene('microscope')}
            onReplayMission={replayMission}
          />
        )}
      </SceneTransition>

      {notebookOpen && (
        <NotebookModal
          collectedClues={state.collectedClues}
          pinnedClues={state.pinnedClues}
          astInspected={state.astInspected}
          t={t}
          onTogglePin={togglePinClue}
          onClose={() => setNotebookOpen(false)}
        />
      )}

      {boardOpen && (
        <EvidenceBoardModal
          collectedClues={state.collectedClues}
          pinnedClues={state.pinnedClues}
          t={t}
          onTogglePin={togglePinClue}
          onClose={() => setBoardOpen(false)}
        />
      )}

      {howToPlayOpen && (
        <HowToPlayModal t={t} onClose={() => setHowToPlayOpen(false)} />
      )}

      {achievementsOpen && (
        <AchievementsModal
          unlockedIds={state.unlockedAchievements}
          t={t}
          onClose={() => setAchievementsOpen(false)}
        />
      )}

      {menuOpen && (
        <PauseMenuModal
          t={t}
          onResume={() => setMenuOpen(false)}
          onOpenHowToPlay={() => setHowToPlayOpen(true)}
          onOpenAchievements={() => setAchievementsOpen(true)}
          onReplayMission={replayMission}
          onResetProgress={resetAllSavedData}
        />
      )}
    </GameShell>
  );
}
