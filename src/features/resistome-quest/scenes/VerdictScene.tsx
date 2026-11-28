import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { CharacterPortrait } from '../characters/CharacterPortrait';
import { StickerIcon } from '../components/StickerVisual';
import { ALL_CLUES, MECHANISM_OPTIONS } from '../data/isolateK7';
import {
  AlternativeRating,
  BranchTestId,
  CertaintyLevel,
  MechanismId,
  VerdictEvaluation,
  VerdictSubmission,
} from '../game-engine/types';

interface VerdictSceneProps {
  collectedClues: string[];
  pinnedClues: string[];
  orderedTests: BranchTestId[];
  unlockedAchievements: string[];
  needsMoreConfirmatoryTests: boolean;
  rushedChoiceMade: 'none' | 'returned_to_lab' | 'insisted_early';
  verdictEvaluation: VerdictEvaluation | null;
  t: (key: string) => string;
  onRushedChoice: (choice: 'returned_to_lab' | 'insisted_early') => void;
  onSubmitVerdict: (submission: VerdictSubmission) => void;
  onReviseVerdict: () => void;
  onBackToBench: () => void;
  onReplayMission: () => void;
}

const ALT_MECHANISMS: Exclude<MechanismId, 'esbl'>[] = [
  'efflux',
  'target_mod',
  'carbapenemase',
  'ampc',
];

const CERTAINTY_STEPS: CertaintyLevel[] = ['preliminary', 'well_supported', 'conclusive'];

export const VerdictScene: React.FC<VerdictSceneProps> = ({
  collectedClues,
  pinnedClues,
  orderedTests,
  unlockedAchievements,
  needsMoreConfirmatoryTests,
  rushedChoiceMade,
  verdictEvaluation,
  t,
  onRushedChoice,
  onSubmitVerdict,
  onReviseVerdict,
  onBackToBench,
  onReplayMission,
}) => {
  const [primaryMechanism, setPrimaryMechanism] = useState<MechanismId>('esbl');
  const [supportingClueIds, setSupportingClueIds] = useState<string[]>(() =>
    pinnedClues.length > 0 ? pinnedClues : collectedClues.slice(0, 3)
  );
  const [alternativeRatings, setAlternativeRatings] = useState<
    Record<Exclude<MechanismId, 'esbl'>, AlternativeRating>
  >({
    efflux: 'uncertain',
    target_mod: 'not_supported',
    carbapenemase: 'not_supported',
    ampc: 'not_supported',
  });
  const [certaintyIdx, setCertaintyIdx] = useState<number>(1);

  const certainty = CERTAINTY_STEPS[certaintyIdx];

  const showRushedGate =
    !verdictEvaluation &&
    needsMoreConfirmatoryTests &&
    rushedChoiceMade !== 'insisted_early';

  const toggleSupportClue = (id: string) => {
    setSupportingClueIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitVerdict({
      primaryMechanism,
      supportingClueIds,
      alternativeRatings,
      certainty,
      rushedSubmission: rushedChoiceMade === 'insisted_early' && needsMoreConfirmatoryTests,
    });
  };

  // CELEBRATORY ENDING SCREEN
  if (verdictEvaluation) {
    const endingKey =
      verdictEvaluation.endingTier === 'quiet_confirmation'
        ? 'quietConfirmation'
        : verdictEvaluation.endingTier === 'promising_lead'
        ? 'promisingLead'
        : 'backToBench';

    return (
      <section className="flex flex-1 flex-col justify-between gap-4 bg-[#EAE6F3] p-3 sm:p-6">
        <div className="mx-auto w-full max-w-4xl space-y-4">
          <div className="rq-painted-panel rounded-3xl p-5 sm:p-7 space-y-5">
            {/* Stamp & Cheering Mascots */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#383044]/10 pb-4">
              <div>
                <div className="rq-anim-stamp inline-block rounded-xl border-2 border-[#3F8286] bg-[#D8EFE6] px-3 py-1 text-xs font-extrabold text-[#2C6165]">
                  {verdictEvaluation.score}/100
                </div>
                <h1 className="rq-display mt-2 text-2xl sm:text-3xl font-bold text-[#383044]">
                  {t(`verdict.endings.${endingKey}.title`)}
                </h1>
              </div>

              <div className="flex items-end gap-2">
                <CharacterPortrait
                  character="nova"
                  expression={verdictEvaluation.endingTier === 'quiet_confirmation' ? 'happy' : 'curious'}
                  waving={verdictEvaluation.endingTier === 'quiet_confirmation'}
                  size="sm"
                />
                <CharacterPortrait
                  character="rovi"
                  expression={verdictEvaluation.endingTier === 'quiet_confirmation' ? 'proud' : 'thinking'}
                  waving={verdictEvaluation.endingTier === 'quiet_confirmation'}
                  size="sm"
                />
              </div>
            </div>

            {/* Two crisp 1-line character reactions */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#D8EFE6]/60 p-3.5 text-sm text-[#383044]">
                <span className="font-extrabold text-[#2C6165]">{t('app.characters.rovi')}: </span>
                {t(verdictEvaluation.roviSummaryKey)}
              </div>
              <div className="rounded-2xl bg-[#FFE3CC]/65 p-3.5 text-sm text-[#383044]">
                <span className="font-extrabold text-[#D16552]">{t('app.characters.nova')}: </span>
                {t(verdictEvaluation.novaClosingKey)}
              </div>
            </div>

            {/* Tiny 3-icon summary */}
            <div className="grid grid-cols-3 gap-2.5 rounded-2xl bg-[#FFF7EB] p-3.5 text-center">
              <div className="flex flex-col items-center">
                <Sparkles className="h-5 w-5 text-[#F0A84B]" />
                <div className="rq-mono text-lg font-bold text-[#383044]">{collectedClues.length}</div>
                <div className="text-[11px] font-semibold text-[#6E657A]">{t('verdict.summary.cluesCollected')}</div>
              </div>
              <div className="flex flex-col items-center">
                <FlaskConical className="h-5 w-5 text-[#3F8286]" />
                <div className="rq-mono text-lg font-bold text-[#383044]">{orderedTests.length}/3</div>
                <div className="text-[11px] font-semibold text-[#6E657A]">{t('verdict.summary.testsCompleted')}</div>
              </div>
              <div className="flex flex-col items-center">
                <Award className="h-5 w-5 text-[#D16552]" />
                <div className="rq-mono text-lg font-bold text-[#3F8286]">{unlockedAchievements.length}</div>
                <div className="text-[11px] font-semibold text-[#6E657A]">{t('verdict.summary.achievementsUnlocked')}</div>
              </div>
            </div>

            {unlockedAchievements.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {unlockedAchievements.map((achId) => {
                  const mapKey =
                    achId === 'ach_careful_observer'
                      ? 'carefulObserver'
                      : achId === 'ach_synergy_seeker'
                      ? 'synergySeeker'
                      : achId === 'ach_plasmid_tracker'
                      ? 'plasmidTracker'
                      : achId === 'ach_patient_scientist'
                      ? 'patientScientist'
                      : achId === 'ach_evidence_curator'
                      ? 'evidenceCurator'
                      : 'quietConfirmation';
                  return (
                    <span
                      key={achId}
                      className="rq-anim-pop inline-flex items-center gap-1.5 rounded-xl border border-[#F0A84B]/50 bg-[#FBE192]/55 px-2.5 py-1 text-xs font-bold text-[#5A4212]"
                    >
                      <Award className="h-3.5 w-3.5 text-[#D16552]" />
                      <span>{t(`achievements.${mapKey}.title`)}</span>
                    </span>
                  );
                })}
              </div>
            )}

            {/* One short line + badge per claim */}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {verdictEvaluation.claims.map((claim) => {
                const isSupported = claim.category === 'supported';
                const isUncertain = claim.category === 'uncertain';
                return (
                  <div
                    key={claim.id}
                    className="rounded-2xl border border-[#383044]/12 bg-[#FFFAF2] p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#383044]">{t(claim.labelKey)}</span>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                          isSupported
                            ? 'text-[#2C6165]'
                            : isUncertain
                            ? 'text-[#6D4D14]'
                            : 'text-[#A24332]'
                        }`}
                      >
                        {isSupported ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : isUncertain ? (
                          <HelpCircle className="h-3.5 w-3.5" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5" />
                        )}
                        <span>{t(`verdict.eval.categories.${claim.category}`)}</span>
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#6E657A]">{t(claim.explanationKey)}</p>
                  </div>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  onReviseVerdict();
                  onBackToBench();
                }}
                className="rq-pressable inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-[#383044]/20 bg-[#FFFAF2] px-4 py-2 text-sm font-bold text-[#383044] hover:bg-[#F6EAD6]"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
                <span>{t('controls.returnToGatherEvidence')}</span>
              </button>

              <button
                type="button"
                onClick={onReplayMission}
                className="rq-pressable inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#3F8286] px-6 py-2.5 text-sm font-bold text-[#FFFAF2] hover:bg-[#2C6165]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{t('controls.replayMission')}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="text-end text-[11px] font-medium text-[#6E657A]">
          {t('app.simBanner')}
          <p className="mt-1 text-[10px]">{t('app.credit')}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-1 flex-col gap-4 bg-[#EAE6F3] p-3 sm:p-6">
      <div className="mx-auto w-full max-w-4xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <h1 className="rq-display text-2xl font-bold text-[#383044]">{t('verdict.title')}</h1>
            <p className="text-xs sm:text-sm text-[#6E657A]">{t('verdict.subtitle')}</p>
          </div>
          <button
            type="button"
            onClick={onBackToBench}
            className="rq-pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border border-[#383044]/15 bg-[#FFFAF2] px-3.5 py-2 text-sm font-semibold text-[#383044] hover:bg-[#F6EAD6]"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            <span>{t('controls.openMicroscopeLab')}</span>
          </button>
        </div>

        {/* RUSHED-CONCLUSION BRANCH GATE */}
        {showRushedGate ? (
          <div className="rq-painted-panel rq-anim-pop rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#D16552]">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <h2 className="rq-display text-xl font-bold">{t('verdict.rushedDialog.title')}</h2>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl bg-[#D8EFE6]/60 p-3.5">
              <CharacterPortrait character="rovi" expression="concerned" size="sm" />
              <p className="text-sm font-medium text-[#383044]">
                {t('verdict.rushedDialog.roviQuestion')}
              </p>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl bg-[#FFE3CC]/65 p-3.5">
              <CharacterPortrait character="nova" expression="curious" size="sm" />
              <p className="text-sm font-medium text-[#383044]">
                {t('verdict.rushedDialog.novaNote')}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onRushedChoice('returned_to_lab')}
                className="rq-pressable min-h-[44px] flex-1 rounded-2xl bg-[#3F8286] px-4 py-2.5 text-sm font-bold text-[#FFFAF2] hover:bg-[#2C6165]"
              >
                {t('controls.returnToGatherEvidence')}
              </button>
              <button
                type="button"
                onClick={() => onRushedChoice('insisted_early')}
                className="rq-pressable min-h-[44px] rounded-2xl border-2 border-[#D16552] px-4 py-2.5 text-sm font-bold text-[#D16552] hover:bg-[#FFE3CC]/50"
              >
                {t('controls.insistEarlyVerdict')}
              </button>
            </div>
          </div>
        ) : (
          /* STICKER-CARD VERDICT BUILDER */
          <form onSubmit={handleSubmit} className="rq-painted-panel rounded-3xl p-5 sm:p-6 space-y-5">
            {/* 1. Drag or Tap Main Suspect Sticker */}
            <fieldset className="space-y-2.5">
              <legend className="text-sm sm:text-base font-extrabold text-[#383044]">{t('verdict.step1')}</legend>

              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const dropped = e.dataTransfer.getData('text/plain') as MechanismId;
                  if (MECHANISM_OPTIONS.some((m) => m.id === dropped)) {
                    setPrimaryMechanism(dropped);
                  }
                }}
                className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
              >
                {MECHANISM_OPTIONS.map((mech) => {
                  const selected = primaryMechanism === mech.id;
                  return (
                    <button
                      key={mech.id}
                      type="button"
                      draggable
                      onDragStart={(e) => e.dataTransfer.setData('text/plain', mech.id)}
                      onClick={() => setPrimaryMechanism(mech.id)}
                      className={`rq-pressable min-h-[54px] rounded-2xl border-2 p-3 text-start transition-colors ${
                        selected
                          ? 'border-[#3F8286] bg-[#D8EFE6] shadow-sm'
                          : 'border-[#383044]/12 bg-[#FFFAF2] hover:bg-[#F6EAD6]/55'
                      }`}
                    >
                      <div className="text-xs sm:text-sm font-bold text-[#383044]">{t(mech.titleKey)}</div>
                      <div className="mt-0.5 text-[11px] text-[#6E657A]">{t(mech.metaphorKey)}</div>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 2. Pin 2-3 Clue Stickers */}
            <fieldset className="space-y-2">
              <legend className="text-sm sm:text-base font-extrabold text-[#383044]">{t('verdict.step2')}</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {collectedClues.map((clueId) => {
                  const clue = ALL_CLUES[clueId];
                  if (!clue) return null;
                  const checked = supportingClueIds.includes(clueId);
                  return (
                    <button
                      key={clueId}
                      type="button"
                      onClick={() => toggleSupportClue(clueId)}
                      className={`rq-pressable flex min-h-[44px] items-center gap-2 rounded-2xl border-2 px-3 py-2 text-start text-xs font-bold ${
                        checked
                          ? 'border-[#3F8286] bg-[#D8EFE6] text-[#2C6165]'
                          : 'border-[#383044]/12 bg-[#FFFAF2] text-[#383044]'
                      }`}
                    >
                      <StickerIcon icon={clue.stickerIcon} className="h-4 w-4 shrink-0" />
                      <span className="truncate">{t(clue.titleKey)}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 3. Judge Alternative Suspects */}
            <fieldset className="space-y-2">
              <legend className="text-sm sm:text-base font-extrabold text-[#383044]">{t('verdict.step3')}</legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ALT_MECHANISMS.map((altId) => {
                  const titleKey =
                    altId === 'target_mod'
                      ? 'verdict.mechanisms.targetMod.title'
                      : `verdict.mechanisms.${altId}.title`;
                  return (
                    <div
                      key={altId}
                      className="flex flex-col justify-between gap-2 rounded-2xl border border-[#383044]/12 bg-[#FFFAF2] p-3"
                    >
                      <span className="text-xs font-bold text-[#383044]">{t(titleKey)}</span>
                      <div className="flex gap-1.5">
                        {(['supported', 'uncertain', 'not_supported'] as AlternativeRating[]).map(
                          (rating) => {
                            const active = alternativeRatings[altId] === rating;
                            return (
                              <button
                                key={rating}
                                type="button"
                                onClick={() =>
                                  setAlternativeRatings((prev) => ({
                                    ...prev,
                                    [altId]: rating,
                                  }))
                                }
                                className={`rq-pressable min-h-[38px] flex-1 rounded-xl px-2 py-1 text-[11px] font-bold ${
                                  active
                                    ? 'bg-[#383044] text-[#FFFAF2]'
                                    : 'bg-[#FFF7EB] text-[#383044] hover:bg-[#F6EAD6]'
                                }`}
                              >
                                {t(`verdict.ratings.${rating}`)}
                              </button>
                            );
                          }
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </fieldset>

            {/* 4. Certainty Slider with Happy-to-Unsure Face */}
            <fieldset className="space-y-2">
              <legend className="text-sm sm:text-base font-extrabold text-[#383044]">{t('verdict.step4')}</legend>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-[#383044]/12 bg-[#FFF7EB] p-4">
                <CharacterPortrait
                  character="rovi"
                  expression={
                    certaintyIdx === 0 ? 'thinking' : certaintyIdx === 1 ? 'happy' : 'proud'
                  }
                  size="xs"
                />
                <div className="flex-1 space-y-2">
                  <input
                    type="range"
                    min={0}
                    max={2}
                    step={1}
                    value={certaintyIdx}
                    onChange={(e) => setCertaintyIdx(Number(e.target.value))}
                    aria-label={t('verdict.step4')}
                    className="w-full accent-[#3F8286] cursor-pointer"
                  />
                  <div className="flex items-center justify-between text-xs font-bold text-[#383044]">
                    <span>{t(`verdict.certaintyOptions.${certainty}.label`)}</span>
                    <span className="text-[#6E657A] font-medium">
                      {t(`verdict.certaintyOptions.${certainty}.desc`)}
                    </span>
                  </div>
                </div>
              </div>
            </fieldset>

            <div className="flex justify-end">
              <button
                type="submit"
                className="rq-pressable inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#3F8286] px-6 py-3 text-base font-bold text-[#FFFAF2] hover:bg-[#2C6165]"
              >
                <Award className="h-5 w-5" />
                <span>{t('controls.submitVerdict')}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
