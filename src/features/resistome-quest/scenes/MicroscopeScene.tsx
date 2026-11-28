import React, { useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  DoorOpen,
  FlaskConical,
  HelpCircle,
  Highlighter,
  KeyRound,
  Lock,
  Microscope,
  Pill,
  RotateCcw,
  Scale,
  Scissors,
  Shield,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { CharacterPortrait } from '../characters/CharacterPortrait';
import { ScienceTermChip } from '../components/StickerVisual';
import { ISOLATE_K7_SUSCEPTIBILITY } from '../data/isolateK7';
import { BranchTestId } from '../game-engine/types';

interface MicroscopeSceneProps {
  astInspected: boolean;
  orderedTests: BranchTestId[];
  exploredMechanisms: string[];
  t: (key: string) => string;
  onInspectAst: () => void;
  onOrderTest: (testId: BranchTestId) => void;
  onExploreMechanism: (mechId: string) => void;
  onBackToLab: () => void;
  onGoToVerdict: () => void;
}

export const MicroscopeScene: React.FC<MicroscopeSceneProps> = ({
  astInspected,
  orderedTests,
  exploredMechanisms,
  t,
  onInspectAst,
  onOrderTest,
  onExploreMechanism,
  onBackToLab,
  onGoToVerdict,
}) => {
  const [activeTab, setActiveTab] = useState<'ast' | 'tests' | 'mechanisms'>('ast');
  const [highlighted, setHighlighted] = useState(astInspected);
  const [patternChoice, setPatternChoice] = useState<'carbapenem' | 'ceph3' | 'ciproOnly' | null>(
    astInspected ? 'ceph3' : null
  );

  // Interactive Hands-On Toy states
  // 1. Beta-lactamase: 'intact' | 'snipped' | 'shielded'
  const [betaState, setBetaState] = useState<'intact' | 'snipped' | 'shielded'>('intact');
  // 2. Efflux pump: taps & blocker
  const [effluxPushCount, setEffluxPushCount] = useState(0);
  const [effluxInhibited, setEffluxInhibited] = useState(false);
  // 3. Target mod: normal vs changed lock
  const [targetChanged, setTargetChanged] = useState(false);
  // 4. Gene transfer: satchel transferred or not
  const [satchelTransferred, setSatchelTransferred] = useState(false);

  const handlePatternAnswer = (choice: 'carbapenem' | 'ceph3' | 'ciproOnly') => {
    setPatternChoice(choice);
    if (choice === 'ceph3') {
      setHighlighted(true);
      onInspectAst();
    }
  };

  const hasSynergy = orderedTests.includes('clavulanate_synergy');
  const hasEfflux = orderedTests.includes('efflux_inhibitor');
  const hasConjugation = orderedTests.includes('conjugation_plasmid');

  return (
    <section className="flex flex-1 flex-col gap-4 bg-[#E6F2EC] p-3 sm:p-6">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4">
        {/* Compact Header */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBackToLab}
              className="rq-pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border border-[#383044]/15 bg-[#FFFAF2] px-3.5 py-2 text-sm font-semibold text-[#383044] hover:bg-[#F6EAD6]"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              <span>{t('controls.backToLab')}</span>
            </button>
            <h1 className="rq-display text-xl sm:text-2xl font-bold text-[#383044]">
              {t('investigation.title')}
            </h1>
          </div>

          <button
            type="button"
            onClick={onGoToVerdict}
            className="rq-pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl bg-[#D16552] px-4 py-2 text-sm font-bold text-[#FFFAF2] hover:bg-[#B8503E]"
          >
            <Scale className="h-4 w-4" />
            <span>{t('controls.goToVerdict')}</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('ast')}
            className={`rq-pressable inline-flex min-h-[44px] items-center gap-2 rounded-2xl px-4 py-2 text-sm font-bold ${
              activeTab === 'ast'
                ? 'bg-[#3F8286] text-[#FFFAF2]'
                : 'bg-[#FFFAF2] text-[#383044] hover:bg-[#F6EAD6]'
            }`}
          >
            <Microscope className="h-4 w-4" />
            <span>{t('investigation.tabs.susceptibility')}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('tests')}
            className={`rq-pressable inline-flex min-h-[44px] items-center gap-2 rounded-2xl px-4 py-2 text-sm font-bold ${
              activeTab === 'tests'
                ? 'bg-[#3F8286] text-[#FFFAF2]'
                : 'bg-[#FFFAF2] text-[#383044] hover:bg-[#F6EAD6]'
            }`}
          >
            <FlaskConical className="h-4 w-4" />
            <span>
              {t('investigation.tabs.followUpTests')} ({orderedTests.length}/3)
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('mechanisms')}
            className={`rq-pressable inline-flex min-h-[44px] items-center gap-2 rounded-2xl px-4 py-2 text-sm font-bold ${
              activeTab === 'mechanisms'
                ? 'bg-[#3F8286] text-[#FFFAF2]'
                : 'bg-[#FFFAF2] text-[#383044] hover:bg-[#F6EAD6]'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span>
              {t('investigation.tabs.mechanisms')} ({exploredMechanisms.length}/4)
            </span>
          </button>
        </div>

        {/* TAB 1: COLOURFUL VISUAL MEDICINE CHART + HIGHLIGHTER SWIPE */}
        {activeTab === 'ast' && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rq-painted-panel rounded-3xl p-4 sm:p-5 lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="rq-display text-lg font-bold text-[#383044]">
                    {t('investigation.ast.heading')}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6E657A]">{t('investigation.ast.intro')}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setHighlighted(true);
                    onInspectAst();
                  }}
                  className="rq-pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl bg-[#FBE192] px-3.5 py-2 text-xs sm:text-sm font-bold text-[#5A4212] hover:bg-[#F7D36A]"
                >
                  <Highlighter className="h-4 w-4" />
                  <span>{t('controls.swipeHighlighter')}</span>
                </button>
              </div>

              {/* Colourful Visual Pill Cards */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {ISOLATE_K7_SUSCEPTIBILITY.map((row, idx) => {
                  const isCephPattern = highlighted && row.notable;
                  const tone =
                    row.status === 'Susceptible'
                      ? 'border-[#678F6C]/50 bg-[#DFF0DF] text-[#224B27]'
                      : row.status === 'Intermediate'
                      ? 'border-[#F0A84B]/60 bg-[#FBE192]/75 text-[#644610]'
                      : 'border-[#D16552]/50 bg-[#FFE3CC] text-[#8A2F1F]';

                  return (
                    <div
                      key={row.id}
                      style={{ animationDelay: `${idx * 45}ms` }}
                      className={`rq-anim-pop relative rounded-2xl border-2 p-2.5 text-center transition-transform ${tone} ${
                        isCephPattern ? 'ring-2 ring-[#F0A84B] scale-[1.02]' : ''
                      }`}
                    >
                      <div className="flex justify-center mb-1">
                        {row.status === 'Susceptible' ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : row.status === 'Intermediate' ? (
                          <HelpCircle className="h-5 w-5" />
                        ) : (
                          <XCircle className="h-5 w-5" />
                        )}
                      </div>
                      <div className="text-[11px] font-bold leading-tight">
                        {t(row.antibioticKey)}
                      </div>
                      <div className="mt-1 text-[10px] font-semibold opacity-85">
                        {t(`investigation.ast.status${row.status}`)} ·{' '}
                        <span className="rq-mono">{row.zoneMm}mm</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {highlighted && (
                <div className="rq-anim-pop flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#FBE192]/55 px-3.5 py-2.5">
                  <span className="text-xs sm:text-sm font-bold text-[#5A4212]">
                    {t('investigation.ast.highlightDone')}
                  </span>
                  <ScienceTermChip
                    term={t('terms.cephalosporin.term')}
                    plainHint={t('terms.cephalosporin.plain')}
                    badgeLabel={t('controls.tapToRevealTerm')}
                  />
                </div>
              )}
            </div>

            {/* Plate + Quick Pattern Spotter */}
            <div className="rq-painted-panel rounded-3xl p-4 sm:p-5 lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="grid grid-cols-2 gap-3">
                <svg viewBox="0 0 160 160" className="w-full rounded-2xl bg-[#F6E6C6] border border-[#6E5244]/20">
                  <circle cx="80" cy="80" r="68" fill="#EBD09F" stroke="#6E5244" strokeWidth="2" />
                  <circle cx="52" cy="54" r="22" fill="#DFF0DF" />
                  <circle cx="52" cy="54" r="7.5" fill="#FFFAF2" stroke="#2C4952" strokeWidth="1.2" />
                  <text x="52" y="56.5" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#2C4952">MEM</text>

                  <circle cx="108" cy="54" r="18" fill="#DFF0DF" />
                  <circle cx="108" cy="54" r="7.5" fill="#FFFAF2" stroke="#2C4952" strokeWidth="1.2" />
                  <text x="108" y="56.5" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#2C4952">FOX</text>

                  <circle cx="54" cy="108" r="9.5" fill="#FFE3CC" />
                  <circle cx="54" cy="108" r="7.5" fill="#FFFAF2" stroke="#D16552" strokeWidth="1.4" />
                  <text x="54" y="110.5" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#D16552">CRO</text>

                  <circle cx="106" cy="108" r="9.5" fill="#FFE3CC" />
                  <circle cx="106" cy="108" r="7.5" fill="#FFFAF2" stroke="#D16552" strokeWidth="1.4" />
                  <text x="106" y="110.5" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#D16552">CAZ</text>
                </svg>

                <svg viewBox="0 0 160 160" className="w-full rounded-2xl bg-[#393752] border border-[#383044]/20">
                  <circle cx="80" cy="80" r="66" fill="#FFF7EB" />
                  <ellipse cx="56" cy="62" rx="13" ry="5" transform="rotate(-24 56 62)" fill="#EE8270" />
                  <ellipse cx="82" cy="76" rx="13" ry="5" transform="rotate(14 82 76)" fill="#D16552" />
                  <ellipse cx="106" cy="60" rx="13" ry="5" transform="rotate(38 106 60)" fill="#EE8270" />
                  <ellipse cx="66" cy="104" rx="13" ry="5" transform="rotate(-10 66 104)" fill="#D16552" />
                  <ellipse cx="98" cy="102" rx="13" ry="5" transform="rotate(-35 98 102)" fill="#EE8270" />
                  <circle cx="80" cy="80" r="66" fill="none" stroke="#393752" strokeWidth="6" />
                </svg>
              </div>

              <div>
                <p className="text-sm font-bold text-[#383044]">{t('investigation.ast.patternPrompt')}</p>
                <div className="mt-2 flex flex-col gap-2">
                  {(['carbapenem', 'ceph3', 'ciproOnly'] as const).map((choice) => {
                    const selected = patternChoice === choice;
                    return (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => handlePatternAnswer(choice)}
                        className={`rq-pressable min-h-[44px] rounded-2xl border-2 px-3.5 py-2 text-start text-xs sm:text-sm font-semibold ${
                          selected
                            ? choice === 'ceph3'
                              ? 'border-[#3F8286] bg-[#DFF0DF] text-[#224B27]'
                              : 'border-[#D16552] bg-[#FFE3CC] text-[#8A2F1F]'
                            : 'border-[#383044]/12 bg-[#FFFAF2] text-[#383044] hover:bg-[#F6EAD6]'
                        }`}
                      >
                        {t(`investigation.ast.patternChoices.${choice}`)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {patternChoice && (
                <div className="rq-anim-pop flex items-center gap-3 rounded-2xl bg-[#FFF7EB] p-3 border border-[#3F8286]/25">
                  <CharacterPortrait
                    character="rovi"
                    expression={patternChoice === 'ceph3' ? 'proud' : 'thinking'}
                    size="xs"
                  />
                  <p className="text-xs sm:text-sm font-medium text-[#383044]">
                    {t(`investigation.ast.patternFeedback.${patternChoice}`)}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: BRANCHING FOLLOW-UP TESTS */}
        {activeTab === 'tests' && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {/* Test 1: Shield Synergy */}
            <div className="rq-painted-panel flex flex-col justify-between rounded-3xl p-4 sm:p-5 gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#383044]">
                    {t('investigation.tests.clavulanate.title')}
                  </h3>
                  {hasSynergy && <CheckCircle2 className="h-5 w-5 shrink-0 text-[#3F8286]" />}
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#6E657A]">
                  {t('investigation.tests.clavulanate.summary')}
                </p>

                {hasSynergy && (
                  <div className="rq-anim-pop mt-3 space-y-2.5">
                    <svg viewBox="0 0 220 110" className="w-full rounded-2xl border border-[#6E5244]/20 bg-[#F3E2C3]">
                      <ellipse cx="110" cy="55" rx="54" ry="26" fill="#DFF0DF" />
                      <circle cx="62" cy="55" r="8" fill="#FFFAF2" stroke="#D16552" strokeWidth="1.5" />
                      <text x="62" y="57.5" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#383044">CRO</text>
                      <circle cx="110" cy="55" r="9.5" fill="#3F8286" />
                      <text x="110" y="57.5" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#FFFAF2">AMC</text>
                      <circle cx="158" cy="55" r="8" fill="#FFFAF2" stroke="#D16552" strokeWidth="1.5" />
                      <text x="158" y="57.5" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#383044">CAZ</text>
                    </svg>
                    <div className="rounded-2xl bg-[#D8EFE6]/70 p-3 text-xs space-y-1.5">
                      <div className="font-bold text-[#2C6165]">{t('investigation.tests.clavulanate.resultTitle')}</div>
                      <p className="text-[#383044]">{t('investigation.tests.clavulanate.roviNote')}</p>
                      <ScienceTermChip
                        term={t('terms.esbl.term')}
                        plainHint={t('terms.esbl.plain')}
                        badgeLabel={t('controls.tapToRevealTerm')}
                      />
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onOrderTest('clavulanate_synergy')}
                disabled={hasSynergy}
                className={`rq-pressable min-h-[44px] w-full rounded-2xl px-4 py-2.5 text-sm font-bold ${
                  hasSynergy ? 'bg-[#DFF0DF] text-[#224B27]' : 'bg-[#3F8286] text-[#FFFAF2] hover:bg-[#2C6165]'
                }`}
              >
                {hasSynergy ? t('controls.testCompleted') : t('controls.orderTest')}
              </button>
            </div>

            {/* Test 2: Door Blocker */}
            <div className="rq-painted-panel flex flex-col justify-between rounded-3xl p-4 sm:p-5 gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#383044]">
                    {t('investigation.tests.efflux.title')}
                  </h3>
                  {hasEfflux && <CheckCircle2 className="h-5 w-5 shrink-0 text-[#3F8286]" />}
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#6E657A]">
                  {t('investigation.tests.efflux.summary')}
                </p>

                {hasEfflux && (
                  <div className="rq-anim-pop mt-3 space-y-2.5">
                    <svg viewBox="0 0 220 100" className="w-full rounded-2xl border border-[#6E5244]/20 bg-[#FFFAF2]">
                      <text x="14" y="28" fontSize="9" fontWeight="bold" fill="#383044">CIP</text>
                      <rect x="48" y="18" width="88" height="12" rx="4" fill="#FBE192" stroke="#F0A84B" />
                      <text x="144" y="28" fontSize="8" fill="#6E657A">+2 mm</text>
                      <text x="14" y="58" fontSize="9" fontWeight="bold" fill="#383044">CRO</text>
                      <rect x="48" y="48" width="44" height="12" rx="4" fill="#EE8270" />
                      <text x="100" y="58" fontSize="8" fill="#6E657A">0 mm</text>
                      <text x="14" y="85" fontSize="9" fontWeight="bold" fill="#383044">CTX</text>
                      <rect x="48" y="75" width="40" height="12" rx="4" fill="#EE8270" />
                      <text x="96" y="85" fontSize="8" fill="#6E657A">0 mm</text>
                    </svg>
                    <div className="rounded-2xl bg-[#FBE192]/45 p-3 text-xs space-y-1.5">
                      <div className="font-bold text-[#644610]">{t('investigation.tests.efflux.resultTitle')}</div>
                      <p className="text-[#383044]">{t('investigation.tests.efflux.roviNote')}</p>
                      <ScienceTermChip
                        term={t('terms.effluxPump.term')}
                        plainHint={t('terms.effluxPump.plain')}
                        badgeLabel={t('controls.tapToRevealTerm')}
                      />
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onOrderTest('efflux_inhibitor')}
                disabled={hasEfflux}
                className={`rq-pressable min-h-[44px] w-full rounded-2xl px-4 py-2.5 text-sm font-bold ${
                  hasEfflux ? 'bg-[#DFF0DF] text-[#224B27]' : 'bg-[#3F8286] text-[#FFFAF2] hover:bg-[#2C6165]'
                }`}
              >
                {hasEfflux ? t('controls.testCompleted') : t('controls.orderTest')}
              </button>
            </div>

            {/* Test 3: Satchel Sharing */}
            <div className="rq-painted-panel flex flex-col justify-between rounded-3xl p-4 sm:p-5 gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#383044]">
                    {t('investigation.tests.conjugation.title')}
                  </h3>
                  {hasConjugation && <CheckCircle2 className="h-5 w-5 shrink-0 text-[#3F8286]" />}
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#6E657A]">
                  {t('investigation.tests.conjugation.summary')}
                </p>

                {hasConjugation && (
                  <div className="rq-anim-pop mt-3 space-y-2.5">
                    <svg viewBox="0 0 220 105" className="w-full rounded-2xl bg-[#393752]">
                      <rect x="16" y="14" width="42" height="77" rx="6" fill="#4E4B6E" />
                      <rect x="23" y="28" width="28" height="7" rx="3" fill="#FBE192" />
                      <ellipse cx="105" cy="52" rx="22" ry="14" fill="#EE8270" />
                      <circle cx="105" cy="52" r="6" fill="none" stroke="#FBE192" strokeWidth="2" />
                      <line x1="127" y1="52" x2="152" y2="52" stroke="#FBE192" strokeWidth="2.5" />
                      <ellipse cx="176" cy="52" rx="22" ry="14" fill="#EE8270" opacity="0.85" />
                      <circle cx="176" cy="52" r="6" fill="none" stroke="#FBE192" strokeWidth="2" />
                      <text x="140" y="88" textAnchor="middle" fontSize="7.5" fill="#FBE192">CRO + GEN + SXT</text>
                    </svg>
                    <div className="rounded-2xl bg-[#D8EFE6]/70 p-3 text-xs space-y-1.5">
                      <div className="font-bold text-[#2C6165]">{t('investigation.tests.conjugation.resultTitle')}</div>
                      <p className="text-[#383044]">{t('investigation.tests.conjugation.roviNote')}</p>
                      <ScienceTermChip
                        term={t('terms.plasmid.term')}
                        plainHint={t('terms.plasmid.plain')}
                        badgeLabel={t('controls.tapToRevealTerm')}
                      />
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onOrderTest('conjugation_plasmid')}
                disabled={hasConjugation}
                className={`rq-pressable min-h-[44px] w-full rounded-2xl px-4 py-2.5 text-sm font-bold ${
                  hasConjugation ? 'bg-[#DFF0DF] text-[#224B27]' : 'bg-[#3F8286] text-[#FFFAF2] hover:bg-[#2C6165]'
                }`}
              >
                {hasConjugation ? t('controls.testCompleted') : t('controls.orderTest')}
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: HANDS-ON INTERACTIVE MINI-TOYS */}
        {activeTab === 'mechanisms' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* 1. Drag Scissors & Clavulanate Shield Toy */}
            <div className="rq-painted-panel rounded-3xl p-4 sm:p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#383044]">
                    {t('investigation.mechanisms.betaLactamase.title')}
                  </h3>
                  <p className="text-xs font-semibold text-[#D16552]">
                    {t('investigation.mechanisms.betaLactamase.metaphor')}
                  </p>
                </div>
                {exploredMechanisms.includes('beta_lactamase') && (
                  <span className="rounded-lg bg-[#DFF0DF] px-2 py-0.5 text-[11px] font-bold text-[#224B27]">
                    {t('investigation.mechanisms.exploredTag')}
                  </span>
                )}
              </div>

              {/* Interactive Drag / Tap Playground */}
              <div className="rounded-2xl border-2 border-dashed border-[#383044]/15 bg-[#FFF7EB] p-4 flex flex-wrap items-center justify-between gap-3">
                {/* Draggable Scissors */}
                <button
                  type="button"
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', 'scissors')}
                  onClick={() => {
                    setBetaState('snipped');
                    onExploreMechanism('beta_lactamase');
                  }}
                  className="rq-pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border-2 border-[#D16552]/40 bg-[#FFE3CC] px-3 py-2 text-xs font-bold text-[#8A2F1F] cursor-grab active:cursor-grabbing"
                >
                  <Scissors className="h-4 w-4" />
                  <span>{t('investigation.mechanisms.betaLactamase.dragScissorsHint')}</span>
                </button>

                {/* Target Medicine Pill (drop zone) */}
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const item = e.dataTransfer.getData('text/plain');
                    if (item === 'scissors') setBetaState('snipped');
                    if (item === 'shield') setBetaState('shielded');
                    onExploreMechanism('beta_lactamase');
                  }}
                  className={`flex min-h-[56px] min-w-[110px] items-center justify-center gap-1.5 rounded-2xl border-2 px-3 py-2 text-xs font-extrabold transition-transform ${
                    betaState === 'snipped'
                      ? 'border-[#D16552] bg-[#FFE3CC] text-[#8A2F1F] scale-95'
                      : betaState === 'shielded'
                      ? 'border-[#3F8286] bg-[#DFF0DF] text-[#224B27] scale-105'
                      : 'border-[#3F8286]/40 bg-[#D8EFE6] text-[#2C6165]'
                  }`}
                >
                  {betaState === 'snipped' ? (
                    <>
                      <Scissors className="h-4 w-4" />
                      <XCircle className="h-4 w-4" />
                    </>
                  ) : betaState === 'shielded' ? (
                    <>
                      <Shield className="h-4 w-4" />
                      <Pill className="h-4 w-4" />
                    </>
                  ) : (
                    <Pill className="h-5 w-5" />
                  )}
                </div>

                {/* Draggable Clavulanate Shield */}
                <button
                  type="button"
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', 'shield')}
                  onClick={() => {
                    setBetaState('shielded');
                    onExploreMechanism('beta_lactamase');
                  }}
                  className="rq-pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border-2 border-[#3F8286]/40 bg-[#D8EFE6] px-3 py-2 text-xs font-bold text-[#2C6165] cursor-grab active:cursor-grabbing"
                >
                  <Shield className="h-4 w-4" />
                  <span>{t('investigation.mechanisms.betaLactamase.dragShieldHint')}</span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#383044]">
                <span>
                  {betaState === 'snipped'
                    ? t('investigation.mechanisms.betaLactamase.snippedState')
                    : betaState === 'shielded'
                    ? t('investigation.mechanisms.betaLactamase.shieldedState')
                    : t('investigation.mechanisms.betaLactamase.roviDialogue')}
                </span>
                {betaState !== 'intact' && (
                  <button
                    type="button"
                    onClick={() => setBetaState('intact')}
                    className="rq-pressable shrink-0 rounded-xl bg-[#F6EAD6] p-2 text-[#383044]"
                    aria-label={t('investigation.mechanisms.betaLactamase.interactiveLabel')}
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* 2. Tap Doors Efflux Toy */}
            <div className="rq-painted-panel rounded-3xl p-4 sm:p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#383044]">
                    {t('investigation.mechanisms.effluxPumps.title')}
                  </h3>
                  <p className="text-xs font-semibold text-[#D16552]">
                    {t('investigation.mechanisms.effluxPumps.metaphor')}
                  </p>
                </div>
                {exploredMechanisms.includes('efflux') && (
                  <span className="rounded-lg bg-[#DFF0DF] px-2 py-0.5 text-[11px] font-bold text-[#224B27]">
                    {t('investigation.mechanisms.exploredTag')}
                  </span>
                )}
              </div>

              <div className="rounded-2xl border-2 border-dashed border-[#383044]/15 bg-[#FFF7EB] p-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setEffluxPushCount((c) => c + 1);
                    onExploreMechanism('efflux');
                  }}
                  className="rq-pressable inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#FBE192] px-3.5 py-2 text-xs font-bold text-[#5A4212]"
                >
                  <DoorOpen className="h-4 w-4" />
                  <span>{t('investigation.mechanisms.effluxPumps.tapDoorHint')}</span>
                </button>

                <div className="flex items-center gap-1.5 text-sm font-bold text-[#383044]">
                  <span className="h-3 w-3 rounded-full bg-[#F0A84B]" />
                  <span className="rq-mono text-xs">{effluxInhibited ? '→' : '→→'}</span>
                  <span className="rq-mono text-xs text-[#6E657A]">×{effluxPushCount}</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setEffluxInhibited((v) => !v);
                    onExploreMechanism('efflux');
                  }}
                  className={`rq-pressable min-h-[44px] rounded-2xl border-2 px-3 py-2 text-xs font-bold ${
                    effluxInhibited
                      ? 'border-[#3F8286] bg-[#3F8286] text-[#FFFAF2]'
                      : 'border-[#3F8286]/40 bg-[#FFFAF2] text-[#3F8286]'
                  }`}
                >
                  {t('investigation.mechanisms.effluxPumps.interactiveLabel')}
                </button>
              </div>

              <p className="text-xs font-medium text-[#383044]">
                {effluxInhibited
                  ? t('investigation.mechanisms.effluxPumps.interactiveOn')
                  : t('investigation.mechanisms.effluxPumps.roviDialogue')}
              </p>
            </div>

            {/* 3. Swap Lock Target Modification Toy */}
            <div className="rq-painted-panel rounded-3xl p-4 sm:p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#383044]">
                    {t('investigation.mechanisms.targetModification.title')}
                  </h3>
                  <p className="text-xs font-semibold text-[#D16552]">
                    {t('investigation.mechanisms.targetModification.metaphor')}
                  </p>
                </div>
                {exploredMechanisms.includes('target_mod') && (
                  <span className="rounded-lg bg-[#DFF0DF] px-2 py-0.5 text-[11px] font-bold text-[#224B27]">
                    {t('investigation.mechanisms.exploredTag')}
                  </span>
                )}
              </div>

              <div className="rounded-2xl border-2 border-dashed border-[#383044]/15 bg-[#FFF7EB] p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-bold text-[#383044]">
                  <KeyRound className="h-5 w-5 text-[#3F8286]" />
                  <span>{targetChanged ? '✕' : '→'}</span>
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl border-2 ${
                      targetChanged
                        ? 'border-[#D16552] bg-[#FFE3CC] text-[#8A2F1F]'
                        : 'border-[#678F6C] bg-[#DFF0DF] text-[#224B27]'
                    }`}
                  >
                    <Lock className="h-5 w-5" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setTargetChanged((v) => !v);
                    onExploreMechanism('target_mod');
                  }}
                  className="rq-pressable min-h-[44px] rounded-2xl bg-[#3F8286] px-4 py-2 text-xs font-bold text-[#FFFAF2] hover:bg-[#2C6165]"
                >
                  {t('investigation.mechanisms.targetModification.interactiveLabel')}
                </button>
              </div>

              <p className="text-xs font-medium text-[#383044]">
                {targetChanged
                  ? t('investigation.mechanisms.targetModification.interactiveOn')
                  : t('investigation.mechanisms.targetModification.roviDialogue')}
              </p>
            </div>

            {/* 4. Drag Travelling Satchel (Plasmid) Toy */}
            <div className="rq-painted-panel rounded-3xl p-4 sm:p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#383044]">
                    {t('investigation.mechanisms.horizontalTransfer.title')}
                  </h3>
                  <p className="text-xs font-semibold text-[#D16552]">
                    {t('investigation.mechanisms.horizontalTransfer.metaphor')}
                  </p>
                </div>
                {exploredMechanisms.includes('horizontal_transfer') && (
                  <span className="rounded-lg bg-[#DFF0DF] px-2 py-0.5 text-[11px] font-bold text-[#224B27]">
                    {t('investigation.mechanisms.exploredTag')}
                  </span>
                )}
              </div>

              <div className="rounded-2xl border-2 border-dashed border-[#383044]/15 bg-[#FFF7EB] p-4 flex items-center justify-between gap-3">
                {/* Donor + Draggable Satchel */}
                <button
                  type="button"
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', 'satchel')}
                  onClick={() => {
                    setSatchelTransferred((v) => !v);
                    onExploreMechanism('horizontal_transfer');
                  }}
                  className="rq-pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border-2 border-[#D16552]/45 bg-[#FFE3CC] px-3 py-2 text-xs font-bold text-[#8A2F1F] cursor-grab"
                >
                  <Briefcase className="h-4 w-4" />
                  <span>{t('investigation.mechanisms.horizontalTransfer.dragSatchelHint')}</span>
                </button>

                {/* Recipient Neighbour Drop Zone */}
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (e.dataTransfer.getData('text/plain') === 'satchel') {
                      setSatchelTransferred(true);
                      onExploreMechanism('horizontal_transfer');
                    }
                  }}
                  className={`flex min-h-[48px] min-w-[92px] items-center justify-center gap-1.5 rounded-full border-2 px-4 py-2 text-xs font-bold transition-colors ${
                    satchelTransferred
                      ? 'border-[#D16552] bg-[#EE8270] text-[#FFFAF2]'
                      : 'border-[#678F6C] bg-[#DFF0DF] text-[#224B27]'
                  }`}
                >
                  <Briefcase className="h-4 w-4" />
                  <span>{satchelTransferred ? 'K-7+' : '\u2013'}</span>
                </div>
              </div>

              <p className="text-xs font-medium text-[#383044]">
                {satchelTransferred
                  ? t('investigation.mechanisms.horizontalTransfer.interactiveOn')
                  : t('investigation.mechanisms.horizontalTransfer.roviDialogue')}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
