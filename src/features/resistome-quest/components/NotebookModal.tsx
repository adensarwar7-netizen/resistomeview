import React, { useState } from 'react';
import { BookOpen, Check, CheckCircle2, HelpCircle, Pin, X, XCircle } from 'lucide-react';
import { ALL_CLUES, ISOLATE_K7_SUSCEPTIBILITY } from '../data/isolateK7';
import { EpistemicBadge, ScienceTermChip, StickerIcon } from './StickerVisual';

interface NotebookModalProps {
  collectedClues: string[];
  pinnedClues: string[];
  astInspected: boolean;
  t: (key: string) => string;
  onTogglePin: (clueId: string) => void;
  onClose: () => void;
}

export const NotebookModal: React.FC<NotebookModalProps> = ({
  collectedClues,
  pinnedClues,
  astInspected,
  t,
  onTogglePin,
  onClose,
}) => {
  const [tab, setTab] = useState<'notes' | 'ast'>('notes');
  const [openStickerId, setOpenStickerId] = useState<string | null>(null);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#383044]/45 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={t('notebook.title')}
    >
      <div className="rq-trans-page relative flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border-2 border-[#9B664A]/35 bg-[#FFFAF2] shadow-2xl">
        {/* Cozy stitched header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#383044]/10 bg-[#FFE3CC] px-5 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#D16552] text-[#FFFAF2]">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2 className="rq-display text-lg sm:text-xl font-bold text-[#383044] truncate">
                {t('notebook.title')}
              </h2>
              <p className="text-xs text-[#6E657A]">{t('notebook.subtitle')}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('controls.close')}
            className="rq-pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#383044] hover:bg-[#383044]/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-[#383044]/10 bg-[#FFF7EB] px-5 py-2.5">
          <button
            type="button"
            onClick={() => setTab('notes')}
            className={`rq-pressable min-h-[40px] rounded-xl px-4 py-1.5 text-sm font-bold whitespace-nowrap ${
              tab === 'notes' ? 'bg-[#3F8286] text-[#FFFAF2]' : 'text-[#383044] hover:bg-[#F6EAD6]'
            }`}
          >
            {t('notebook.observationsTab')} ({collectedClues.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('ast')}
            className={`rq-pressable min-h-[40px] rounded-xl px-4 py-1.5 text-sm font-bold whitespace-nowrap ${
              tab === 'ast' ? 'bg-[#3F8286] text-[#FFFAF2]' : 'text-[#383044] hover:bg-[#F6EAD6]'
            }`}
          >
            {t('notebook.susceptibilityTab')}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {/* ROVI's Visual 4-Way Badge Strip */}
          <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-[#F6EAD6]/60 px-3.5 py-2.5">
            <EpistemicBadge type="seen" label={t('epistemicBadges.seen')} />
            <EpistemicBadge type="likely" label={t('epistemicBadges.likely')} />
            <EpistemicBadge type="unsure" label={t('epistemicBadges.unsure')} />
            <EpistemicBadge type="doesnt_fit" label={t('epistemicBadges.doesnt_fit')} />
          </div>

          {tab === 'notes' ? (
            collectedClues.length === 0 ? (
              <p className="py-10 text-center text-sm text-[#6E657A]">{t('notebook.empty')}</p>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {collectedClues.map((clueId, idx) => {
                  const clue = ALL_CLUES[clueId];
                  if (!clue) return null;
                  const isPinned = pinnedClues.includes(clueId);
                  const isOpen = openStickerId === clueId;
                  const badgeType = clue.epistemicCategory === 'observation' ? 'seen' : 'likely';

                  return (
                    <div
                      key={clueId}
                      style={{ animationDelay: `${idx * 60}ms` }}
                      onClick={() => setOpenStickerId(isOpen ? null : clueId)}
                      className={`rq-anim-pop rq-pressable cursor-pointer rounded-2xl border-2 p-3 transition-colors flex flex-col justify-between gap-2 ${
                        isOpen
                          ? 'col-span-2 sm:col-span-3 border-[#3F8286] bg-[#FFF7EB]'
                          : 'border-[#383044]/15 bg-[#FFFAF2] hover:border-[#F0A84B]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FBE192]/75 text-[#383044]">
                            <StickerIcon icon={clue.stickerIcon} className="h-5 w-5" />
                          </div>
                          <span className="font-bold text-xs sm:text-sm text-[#383044] leading-tight">
                            {t(clue.titleKey)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onTogglePin(clueId);
                          }}
                          aria-label={isPinned ? t('controls.unpinClue') : t('controls.pinClue')}
                          className={`rq-pressable inline-flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-xl ${
                            isPinned ? 'bg-[#3F8286] text-[#FFFAF2]' : 'bg-[#F6EAD6] text-[#383044]'
                          }`}
                        >
                          {isPinned ? <Check className="h-4 w-4" /> : <Pin className="h-4 w-4" />}
                        </button>
                      </div>

                      {isOpen && (
                        <div className="mt-1 space-y-2 border-t border-[#383044]/10 pt-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <EpistemicBadge
                              type={badgeType}
                              label={t(`epistemic.${clue.epistemicCategory}`)}
                            />
                            <p className="text-xs sm:text-sm text-[#383044]">{t(clue.summaryKey)}</p>
                          </div>
                          {clue.scienceTermKey && (
                            <ScienceTermChip
                              term={t(`${clue.scienceTermKey}.term`)}
                              plainHint={t(`${clue.scienceTermKey}.plain`)}
                              badgeLabel={t('controls.tapToRevealTerm')}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )
          ) : !astInspected ? (
            <p className="py-8 text-center text-sm text-[#6E657A]">{t('notebook.empty')}</p>
          ) : (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {ISOLATE_K7_SUSCEPTIBILITY.map((row) => {
                const bg =
                  row.status === 'Susceptible'
                    ? 'border-[#678F6C]/45 bg-[#DFF0DF]/75 text-[#27512C]'
                    : row.status === 'Intermediate'
                    ? 'border-[#F0A84B]/60 bg-[#FBE192]/60 text-[#6D4D14]'
                    : 'border-[#D16552]/45 bg-[#FFE3CC]/75 text-[#8E3524]';
                return (
                  <div key={row.id} className={`rounded-2xl border p-3 text-center ${bg}`}>
                    <div className="flex justify-center mb-1">
                      {row.status === 'Susceptible' ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : row.status === 'Intermediate' ? (
                        <HelpCircle className="h-5 w-5" />
                      ) : (
                        <XCircle className="h-5 w-5" />
                      )}
                    </div>
                    <div className="text-xs font-bold truncate">{t(row.antibioticKey)}</div>
                    <div className="rq-mono text-[11px] opacity-80">{row.zoneMm} mm</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
