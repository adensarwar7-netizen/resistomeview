import React, { useState } from 'react';
import { Award, BookOpen, HelpCircle, RotateCcw, Trash2, X } from 'lucide-react';

interface PauseMenuModalProps {
  t: (key: string) => string;
  onResume: () => void;
  onOpenHowToPlay: () => void;
  onOpenAchievements: () => void;
  onReplayMission: () => void;
  onResetProgress: () => void;
}

export const PauseMenuModal: React.FC<PauseMenuModalProps> = ({
  t,
  onResume,
  onOpenHowToPlay,
  onOpenAchievements,
  onReplayMission,
  onResetProgress,
}) => {
  const [confirmingReset, setConfirmingReset] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#383044]/45 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={t('controls.pauseMenu')}
    >
      <div className="rq-anim-pop w-full max-w-md rounded-3xl border-2 border-[#383044]/15 bg-[#FFFAF2] p-5 sm:p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#383044]/10 pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#3F8286]" />
            <h2 className="rq-display text-xl font-bold text-[#383044]">{t('controls.pauseMenu')}</h2>
          </div>
          <button
            type="button"
            onClick={onResume}
            aria-label={t('controls.close')}
            className="rq-pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#383044] hover:bg-[#F6EAD6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onResume}
            className="rq-pressable min-h-[44px] w-full rounded-xl bg-[#3F8286] px-4 py-2.5 text-sm font-bold text-[#FFFAF2] hover:bg-[#2C6165]"
          >
            {t('controls.resume')}
          </button>

          <button
            type="button"
            onClick={() => {
              onResume();
              onOpenHowToPlay();
            }}
            className="rq-pressable inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#383044]/15 bg-[#FFF7EB] px-4 py-2.5 text-sm font-semibold text-[#383044] hover:bg-[#F6EAD6]"
          >
            <HelpCircle className="h-4 w-4 text-[#3F8286]" />
            <span>{t('controls.howToPlay')}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onResume();
              onOpenAchievements();
            }}
            className="rq-pressable inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#383044]/15 bg-[#FFF7EB] px-4 py-2.5 text-sm font-semibold text-[#383044] hover:bg-[#F6EAD6]"
          >
            <Award className="h-4 w-4 text-[#F0A84B]" />
            <span>{t('controls.achievements')}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onReplayMission();
              onResume();
            }}
            className="rq-pressable inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#383044]/15 bg-[#FFF7EB] px-4 py-2.5 text-sm font-semibold text-[#383044] hover:bg-[#F6EAD6]"
          >
            <RotateCcw className="h-4 w-4 text-[#D16552]" />
            <span>{t('controls.replayMission')}</span>
          </button>

          {!confirmingReset ? (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="rq-pressable inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#D16552]/30 px-4 py-2.5 text-sm font-semibold text-[#D16552] hover:bg-[#FFE3CC]/50"
            >
              <Trash2 className="h-4 w-4" />
              <span>{t('controls.resetProgress')}</span>
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmingReset(false);
                  onResume();
                }}
                className="rq-pressable min-h-[44px] flex-1 rounded-xl bg-[#D16552] px-3 py-2 text-xs font-bold text-[#FFFAF2]"
              >
                {t('controls.confirmReset')}
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="rq-pressable min-h-[44px] flex-1 rounded-xl border border-[#383044]/20 px-3 py-2 text-xs font-bold text-[#383044]"
              >
                {t('controls.cancel')}
              </button>
            </div>
          )}
        </div>

        <p className="mt-4 border-t border-[#383044]/10 pt-3 text-center text-[11px] font-medium text-[#6E657A]">
          {t('app.simBanner')}
        </p>
      </div>
    </div>
  );
};
