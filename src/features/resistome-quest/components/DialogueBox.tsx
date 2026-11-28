import React, { useEffect, useRef, useState } from 'react';
import { History, ChevronRight, ChevronLeft } from 'lucide-react';
import { CharacterPortrait } from '../characters/CharacterPortrait';
import { ScienceTermChip } from './StickerVisual';
import {
  CharacterExpression,
  CharacterId,
  DialogueHistoryEntry,
  Language,
} from '../game-engine/types';

interface DialogueBoxProps {
  speaker: CharacterId;
  expression: CharacterExpression;
  text: string;
  language: Language;
  reducedMotion: boolean;
  t: (key: string) => string;
  onContinue: () => void;
  continueLabel?: string;
  history: DialogueHistoryEntry[];
  onLineShown?: (speaker: CharacterId, expression: CharacterExpression, text: string) => void;
  lookAt?: { x: number; y: number };
  scienceTermKey?: string;
  hideContinue?: boolean;
}

export const DialogueBox: React.FC<DialogueBoxProps> = ({
  speaker,
  expression,
  text,
  language,
  reducedMotion,
  t,
  onContinue,
  continueLabel,
  history,
  onLineShown,
  lookAt,
  scienceTermKey,
  hideContinue = false,
}) => {
  const [revealedCount, setRevealedCount] = useState<number>(reducedMotion ? text.length : 0);
  const [showHistory, setShowHistory] = useState(false);
  const timerRef = useRef<number | null>(null);

  const isComplete = revealedCount >= text.length;

  useEffect(() => {
    onLineShown?.(speaker, expression, text);
  }, [speaker, expression, text, onLineShown]);

  useEffect(() => {
    if (reducedMotion) {
      setRevealedCount(text.length);
      return;
    }
    setRevealedCount(0);
    const stepMs = language === 'ur' ? 16 : 14;
    timerRef.current = window.setInterval(() => {
      setRevealedCount((prev) => {
        if (prev + 1 >= text.length) {
          if (timerRef.current !== null) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
          }
          return text.length;
        }
        return prev + 1;
      });
    }, stepMs);

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [text, reducedMotion, language]);

  const finishTypingNow = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setRevealedCount(text.length);
  };

  const handleBoxInteract = () => {
    if (!isComplete) {
      finishTypingNow();
    } else if (!hideContinue) {
      onContinue();
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      if (showHistory) return;
      if (e.key === 'Enter' || e.key === ' ') {
        if (target && target.tagName === 'BUTTON') return;
        e.preventDefault();
        if (!isComplete) {
          finishTypingNow();
        } else if (!hideContinue) {
          onContinue();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const speakerName = t(`app.characters.${speaker}`);
  const speakerAccent =
    speaker === 'nova'
      ? 'text-[#D16552]'
      : speaker === 'rovi'
      ? 'text-[#3F8286]'
      : 'text-[#6E657A]';

  const displayedText = text.slice(0, revealedCount);

  return (
    <div className="relative w-full">
      {showHistory && (
        <div
          className="mb-3 max-h-56 overflow-y-auto rounded-2xl border border-[#383044]/15 bg-[#FFFAF2] p-4 shadow-lg rq-anim-pop"
          role="region"
          aria-label={t('controls.dialogueHistory')}
        >
          <div className="mb-2 flex items-center justify-between border-b border-[#383044]/10 pb-2">
            <span className="text-sm font-bold text-[#383044]">{t('controls.dialogueHistory')}</span>
            <button
              type="button"
              onClick={() => setShowHistory(false)}
              className="rq-pressable min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold text-[#3F8286] hover:bg-[#F6EAD6]"
            >
              {t('controls.close')}
            </button>
          </div>
          <div className="space-y-2.5 text-sm">
            {history.length === 0 ? (
              <p className="text-[#6E657A]">–</p>
            ) : (
              history.map((entry) => (
                <div key={entry.id} className="border-b border-[#383044]/5 pb-2 last:border-b-0">
                  <span className="font-bold text-[#383044]">{t(`app.characters.${entry.speaker}`)}</span>
                  <p className="mt-0.5 text-[#383044]">{entry.text}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      <div
        onClick={handleBoxInteract}
        className="rq-painted-panel relative flex items-center gap-3.5 sm:gap-5 rounded-3xl p-3.5 sm:p-4 cursor-pointer select-none"
      >
        <CharacterPortrait
          character={speaker}
          expression={expression}
          isSpeaking={!isComplete && speaker !== 'narrator'}
          lookAt={lookAt}
          size="sm"
        />

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
            <span className={`text-sm sm:text-base font-extrabold ${speakerAccent}`}>{speakerName}</span>
            {scienceTermKey && isComplete && (
              <div onClick={(e) => e.stopPropagation()}>
                <ScienceTermChip
                  term={t(`${scienceTermKey}.term`)}
                  plainHint={t(`${scienceTermKey}.plain`)}
                  badgeLabel={t('controls.tapToRevealTerm')}
                />
              </div>
            )}
          </div>

          <p className="text-[15px] sm:text-base leading-snug text-[#383044]">
            {displayedText}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => setShowHistory((s) => !s)}
            aria-label={t('controls.dialogueHistory')}
            className="rq-pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#6E657A] hover:bg-[#F6EAD6] hover:text-[#383044]"
          >
            <History className="h-4 w-4" />
          </button>

          {!hideContinue && (
            <button
              type="button"
              onClick={handleBoxInteract}
              className="rq-pressable inline-flex min-h-[44px] items-center gap-1 rounded-xl bg-[#3F8286] px-4 py-2 text-sm font-bold text-[#FFFAF2] hover:bg-[#2C6165] whitespace-nowrap"
            >
              <span>{!isComplete ? t('controls.continue') : continueLabel ?? t('controls.continue')}</span>
              {language === 'ur' ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
