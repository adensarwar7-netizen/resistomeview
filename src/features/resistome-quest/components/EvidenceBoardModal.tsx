import React, { useEffect, useRef, useState } from 'react';
import { ClipboardList, Pin, X } from 'lucide-react';
import { ALL_CLUES } from '../data/isolateK7';
import { StickerIcon } from './StickerVisual';

interface EvidenceBoardModalProps {
  collectedClues: string[];
  pinnedClues: string[];
  t: (key: string) => string;
  onTogglePin: (clueId: string) => void;
  onClose: () => void;
}

export const EvidenceBoardModal: React.FC<EvidenceBoardModalProps> = ({
  collectedClues,
  pinnedClues,
  t,
  onTogglePin,
  onClose,
}) => {
  const [justPinned, setJustPinned] = useState<string | null>(null);
  const justPinnedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (justPinnedTimerRef.current !== null) {
        window.clearTimeout(justPinnedTimerRef.current);
      }
    };
  }, []);

  const hasFullThread =
    pinnedClues.includes('clue_ast_pattern') &&
    pinnedClues.includes('clue_clavulanate_synergy') &&
    pinnedClues.includes('clue_plasmid_conjugation');

  const handlePin = (id: string) => {
    if (!pinnedClues.includes(id)) {
      if (justPinnedTimerRef.current !== null) {
        window.clearTimeout(justPinnedTimerRef.current);
      }
      setJustPinned(id);
      justPinnedTimerRef.current = window.setTimeout(() => {
        setJustPinned(null);
        justPinnedTimerRef.current = null;
      }, 500);
    }
    onTogglePin(id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#383044]/45 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={t('evidenceBoard.title')}
    >
      <div className="rq-trans-page relative flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border-4 border-[#9B664A] bg-[#F2E0C3] shadow-2xl">
        <div className="flex items-center justify-between gap-3 bg-[#9B664A] px-5 py-3.5 text-[#FFFAF2]">
          <div className="flex items-center gap-3 min-w-0">
            <ClipboardList className="h-6 w-6 text-[#FBE192] shrink-0" />
            <div className="min-w-0">
              <h2 className="rq-display text-lg sm:text-xl font-bold truncate">{t('evidenceBoard.title')}</h2>
              <p className="text-xs text-[#FFE3CC]">{t('evidenceBoard.subtitle')}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('controls.close')}
            className="rq-pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#FFFAF2] hover:bg-white/15"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {/* Pinned Polaroids */}
          <section>
            <h3 className="mb-2.5 text-sm font-extrabold text-[#383044]">
              {t('evidenceBoard.pinnedSection')} ({pinnedClues.length})
            </h3>
            {pinnedClues.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-[#9B664A]/40 bg-[#FFFAF2]/65 p-5 text-center text-sm text-[#6E657A]">
                {t('evidenceBoard.emptyPinned')}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {pinnedClues.map((clueId) => {
                  const clue = ALL_CLUES[clueId];
                  if (!clue) return null;
                  return (
                    <div
                      key={clueId}
                      className={`relative rounded-2xl border-2 border-[#383044]/15 bg-[#FFFAF2] p-3.5 shadow-sm ${
                        justPinned === clueId ? 'rq-anim-stamp' : 'rq-anim-pop'
                      }`}
                    >
                      {/* Red pushpin + swaying thread */}
                      <div className="mx-auto mb-2 flex flex-col items-center">
                        <span className="h-3.5 w-3.5 rounded-full bg-[#D16552] border border-[#383044]/40 shadow-sm" />
                        <span className="rq-anim-sway block h-2 w-0.5 bg-[#D16552]/50" />
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#D8EFE6] text-[#2C6165]">
                          <StickerIcon icon={clue.stickerIcon} className="h-4 w-4" />
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-[#383044] leading-tight">
                          {t(clue.titleKey)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handlePin(clueId)}
                        className="mt-2.5 min-h-[36px] w-full rounded-xl bg-[#FFE3CC]/60 px-2 py-1 text-xs font-bold text-[#A24332] hover:bg-[#FFE3CC]"
                      >
                        {t('controls.unpinClue')}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {pinnedClues.length >= 2 && (
            <div className="rounded-2xl border border-[#3F8286]/35 bg-[#FFFAF2] p-3.5 flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-[#3F8286] shrink-0" />
              <p className="text-xs sm:text-sm font-semibold text-[#2C6165]">
                {hasFullThread ? t('evidenceBoard.connectionReady') : t('evidenceBoard.connectionPartial')}
              </p>
            </div>
          )}

          {/* Available Stickers */}
          <section>
            <h3 className="mb-2.5 text-sm font-extrabold text-[#383044]">
              {t('evidenceBoard.unpinnedSection')}
            </h3>
            {collectedClues.length === 0 ? (
              <p className="text-sm text-[#6E657A]">{t('evidenceBoard.emptyCollected')}</p>
            ) : (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {collectedClues
                  .filter((id) => !pinnedClues.includes(id))
                  .map((clueId) => {
                    const clue = ALL_CLUES[clueId];
                    if (!clue) return null;
                    return (
                      <div
                        key={clueId}
                        className="flex items-center justify-between gap-2 rounded-2xl border border-[#383044]/15 bg-[#FFFAF2] p-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FBE192]/75 text-[#383044]">
                            <StickerIcon icon={clue.stickerIcon} className="h-4 w-4" />
                          </div>
                          <span className="font-bold text-xs sm:text-sm text-[#383044] truncate">
                            {t(clue.titleKey)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handlePin(clueId)}
                          className="rq-pressable inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-xl bg-[#3F8286] px-3 py-1.5 text-xs font-bold text-[#FFFAF2] hover:bg-[#2C6165]"
                        >
                          <Pin className="h-3.5 w-3.5" />
                          <span>{t('controls.pinClue')}</span>
                        </button>
                      </div>
                    );
                  })}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
