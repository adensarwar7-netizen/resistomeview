import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  ClipboardList,
  Languages,
  Menu,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Language, SceneId } from '../game-engine/types';

interface GameShellProps {
  currentScene: SceneId;
  language: Language;
  muted: boolean;
  clueCount: number;
  pinnedCount: number;
  achievementCount: number;
  totalAchievements: number;
  reducedMotion: boolean;
  pageHidden: boolean;
  t: (key: string) => string;
  onToggleLanguage: () => void;
  onToggleMute: () => void;
  onOpenNotebook: () => void;
  onOpenEvidenceBoard: () => void;
  onOpenAchievements: () => void;
  onOpenMenu: () => void;
  onExit: () => void;
  children: React.ReactNode;
}

const STAGE_ORDER: SceneId[] = [
  'arrival',
  'briefing',
  'laboratory',
  'microscope',
  'verdict',
];

export const GameShell: React.FC<GameShellProps> = ({
  currentScene,
  language,
  muted,
  clueCount,
  pinnedCount,
  achievementCount,
  totalAchievements,
  reducedMotion,
  pageHidden,
  t,
  onToggleLanguage,
  onToggleMute,
  onOpenNotebook,
  onOpenEvidenceBoard,
  onOpenAchievements,
  onOpenMenu,
  onExit,
  children,
}) => {
  const isTitle = currentScene === 'title';
  const normalizedStage = currentScene === 'evidence_board' ? 'laboratory' : currentScene;
  const BackIcon = language === 'ur' ? ArrowRight : ArrowLeft;
  const stageIdx = Math.max(0, STAGE_ORDER.indexOf(normalizedStage));

  const prevClueRef = useRef(clueCount);
  const [notebookBounce, setNotebookBounce] = useState(false);

  useEffect(() => {
    if (clueCount > prevClueRef.current) {
      setNotebookBounce(true);
      const timer = window.setTimeout(() => setNotebookBounce(false), 500);
      prevClueRef.current = clueCount;
      return () => window.clearTimeout(timer);
    }
    prevClueRef.current = clueCount;
  }, [clueCount]);

  return (
    <div
      dir={language === 'ur' ? 'rtl' : 'ltr'}
      className={`rq-root rq-paper-grain relative flex min-h-[100dvh] flex-col ${
        reducedMotion ? 'rq-reduced-motion' : ''
      } ${pageHidden ? 'rq-paused-anims' : ''}`}
    >
      {isTitle && (
        <button
          type="button"
          onClick={onExit}
          aria-label={t('controls.backToDiscover')}
          className="rq-pressable absolute top-3 start-3 z-40 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#383044]/15 bg-[#FFFAF2]/90 px-3 py-2 text-xs font-bold text-[#383044] hover:bg-[#FFE3CC]"
        >
          <BackIcon className="h-4 w-4 text-[#3F8286]" />
          <span>{t('controls.backToDiscover')}</span>
        </button>
      )}

      {!isTitle && (
        <header className="sticky top-0 z-30 border-b border-[#383044]/10 bg-[#FFFAF2]/94 backdrop-blur-sm">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:px-6">
            {/* Brand + Stage Dots */}
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={onExit}
                aria-label={t('controls.backToDiscover')}
                title={t('controls.backToDiscover')}
                className="rq-pressable inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl text-[#383044] hover:bg-[#F6EAD6]"
              >
                <BackIcon className="h-4 w-4 text-[#3F8286]" />
              </button>
              <span className="rq-display text-base sm:text-lg font-bold text-[#383044] whitespace-nowrap shrink-0">
                {t('app.title')}
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-[#6E657A]">·</span>
              <span className="hidden md:inline text-xs font-bold text-[#3F8286] truncate">
                {t(`stages.${currentScene}`)}
              </span>
              <div
                className="hidden lg:flex items-center gap-1"
                aria-label={`${stageIdx + 1} / ${STAGE_ORDER.length}`}
              >
                {STAGE_ORDER.map((stage, i) => (
                  <span
                    key={stage}
                    className={`h-2 w-4 rounded-full transition-colors ${
                      i <= stageIdx ? 'bg-[#3F8286]' : 'bg-[#383044]/15'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Action buttons >= 44px */}
            <nav className="flex items-center gap-1 sm:gap-1.5 shrink-0" aria-label={t('controls.gameTools')}>
              <button
                type="button"
                onClick={onOpenNotebook}
                aria-label={t('controls.openNotebook')}
                className={`rq-pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-semibold text-[#383044] hover:bg-[#F6EAD6] whitespace-nowrap ${
                  notebookBounce ? 'rq-anim-notebook-bounce bg-[#FBE192]/55' : ''
                }`}
              >
                <BookOpen className="h-4 w-4 text-[#D16552] shrink-0" />
                <span className="hidden sm:inline">{t('controls.openNotebook')}</span>
                <span className="rq-mono text-xs font-bold text-[#3F8286]">{clueCount}</span>
              </button>

              <button
                type="button"
                onClick={onOpenEvidenceBoard}
                aria-label={t('controls.openEvidenceBoard')}
                className="rq-pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-semibold text-[#383044] hover:bg-[#F6EAD6] whitespace-nowrap"
              >
                <ClipboardList className="h-4 w-4 text-[#3F8286] shrink-0" />
                <span className="hidden md:inline">{t('controls.openEvidenceBoard')}</span>
                <span className="rq-mono text-xs text-[#6E657A]">{pinnedCount}</span>
              </button>

              <button
                type="button"
                onClick={onOpenAchievements}
                aria-label={t('controls.achievements')}
                className="rq-pressable inline-flex min-h-[44px] items-center gap-1 rounded-xl px-2.5 py-2 text-xs font-semibold text-[#383044] hover:bg-[#F6EAD6] whitespace-nowrap"
              >
                <Award className="h-4 w-4 text-[#F0A84B] shrink-0" />
                <span className="rq-mono text-xs text-[#6E657A]">
                  {achievementCount}/{totalAchievements}
                </span>
              </button>

              <button
                type="button"
                onClick={onToggleLanguage}
                className="rq-pressable inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-[#383044]/15 bg-[#FFF7EB] px-2.5 sm:px-3 py-2 text-xs font-bold text-[#383044] hover:bg-[#F6EAD6] whitespace-nowrap"
              >
                <Languages className="h-4 w-4 text-[#3F8286] shrink-0" />
                <span>{t('controls.languageLabel')}</span>
              </button>

              <button
                type="button"
                onClick={onToggleMute}
                aria-label={muted ? t('controls.unmute') : t('controls.mute')}
                className="rq-pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#383044] hover:bg-[#F6EAD6]"
              >
                {muted ? <VolumeX className="h-4 w-4 text-[#6E657A]" /> : <Volume2 className="h-4 w-4 text-[#3F8286]" />}
              </button>

              <button
                type="button"
                onClick={onOpenMenu}
                aria-label={t('controls.pauseMenu')}
                className="rq-pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#383044] hover:bg-[#F6EAD6]"
              >
                <Menu className="h-4 w-4" />
              </button>
            </nav>
          </div>
        </header>
      )}

      <main className="flex-1 flex flex-col">{children}</main>
    </div>
  );
};
