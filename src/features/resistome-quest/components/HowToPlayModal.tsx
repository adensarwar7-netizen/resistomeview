import React from 'react';
import { Award, FlaskConical, Hand, Highlighter, X } from 'lucide-react';

interface HowToPlayModalProps {
  t: (key: string) => string;
  onClose: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ t, onClose }) => {
  const steps = [
    { icon: <Hand className="h-5 w-5 text-[#D16552]" />, title: t('howToPlay.step1Title'), body: t('howToPlay.step1Body') },
    { icon: <Highlighter className="h-5 w-5 text-[#F0A84B]" />, title: t('howToPlay.step2Title'), body: t('howToPlay.step2Body') },
    { icon: <FlaskConical className="h-5 w-5 text-[#3F8286]" />, title: t('howToPlay.step3Title'), body: t('howToPlay.step3Body') },
    { icon: <Award className="h-5 w-5 text-[#678F6C]" />, title: t('howToPlay.step4Title'), body: t('howToPlay.step4Body') },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#383044]/45 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={t('howToPlay.title')}
    >
      <div className="rq-anim-pop w-full max-w-lg rounded-3xl border-2 border-[#383044]/15 bg-[#FFFAF2] p-5 sm:p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#383044]/10 pb-3">
          <h2 className="rq-display text-xl font-bold text-[#383044]">{t('howToPlay.title')}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('controls.close')}
            className="rq-pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#383044] hover:bg-[#F6EAD6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {steps.map((step) => (
            <div key={step.title} className="rounded-2xl border border-[#383044]/10 bg-[#FFF7EB] p-3.5 space-y-1.5">
              <div className="flex items-center gap-2">
                {step.icon}
                <h3 className="text-sm font-bold text-[#383044]">{step.title}</h3>
              </div>
              <p className="text-xs text-[#6E657A]">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rq-pressable min-h-[44px] rounded-2xl bg-[#3F8286] px-5 py-2 text-sm font-bold text-[#FFFAF2] hover:bg-[#2C6165]"
          >
            {t('controls.close')}
          </button>
        </div>
      </div>
    </div>
  );
};
