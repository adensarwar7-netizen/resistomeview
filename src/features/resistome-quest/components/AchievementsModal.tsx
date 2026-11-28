import React from 'react';
import { Award, BookOpen, Compass, FlaskConical, Microscope, Sparkles, X } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';

interface AchievementsModalProps {
  unlockedIds: string[];
  t: (key: string) => string;
  onClose: () => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  unlockedIds,
  t,
  onClose,
}) => {
  const renderIcon = (name: string, unlocked: boolean) => {
    const cls = `h-5 w-5 ${unlocked ? 'text-[#FBF7EE]' : 'text-[#575C6B]'}`;
    switch (name) {
      case 'microscope':
        return <Microscope className={cls} />;
      case 'flask':
        return <FlaskConical className={cls} />;
      case 'compass':
        return <Compass className={cls} />;
      case 'book':
        return <BookOpen className={cls} />;
      case 'sparkles':
        return <Sparkles className={cls} />;
      default:
        return <Award className={cls} />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#232B42]/55 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={t('achievements.title')}
    >
      <div className="flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#232B42]/20 bg-[#FBF7EE] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#232B42]/12 bg-[#ECE2CF] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-[#B55941]" />
            <h2 className="rq-display text-xl font-bold text-[#232B42]">{t('achievements.title')}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('controls.close')}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#232B42] hover:bg-[#232B42]/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = unlockedIds.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`flex items-start gap-3 rounded-xl border p-4 transition-colors ${
                  unlocked
                    ? 'border-[#3C6E71]/35 bg-[#F6F0E4]'
                    : 'border-[#232B42]/10 bg-[#F6F0E4]/45 opacity-75'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    unlocked ? 'bg-[#3C6E71]' : 'bg-[#ECE2CF]'
                  }`}
                >
                  {renderIcon(ach.iconName, unlocked)}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#232B42]">{t(ach.titleKey)}</div>
                  <p className="mt-1 text-xs text-[#252936]">{t(ach.descriptionKey)}</p>
                  {!unlocked && (
                    <div className="mt-1.5 text-[11px] font-medium text-[#575C6B]">
                      {t('achievements.locked')}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
