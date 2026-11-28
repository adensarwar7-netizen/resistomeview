import React, { useEffect } from 'react';
import { HelpCircle, Languages, Play, Volume2, VolumeX } from 'lucide-react';
import { CharacterPortrait } from '../characters/CharacterPortrait';
import { Language } from '../game-engine/types';

interface TitleSceneProps {
  language: Language;
  muted: boolean;
  hasSavedProgress: boolean;
  t: (key: string) => string;
  onStart: () => void;
  onToggleLanguage: () => void;
  onToggleMute: () => void;
  onOpenHowToPlay: () => void;
}

export const TitleScene: React.FC<TitleSceneProps> = ({
  muted,
  hasSavedProgress,
  t,
  onStart,
  onToggleLanguage,
  onToggleMute,
  onOpenHowToPlay,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON') return;
        e.preventDefault();
        onStart();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onStart]);

  return (
    <section className="relative flex flex-1 flex-col justify-between overflow-hidden bg-[#FFF7EB]">
      {/* Warm Peach & Butter Sunrise Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <defs>
            <linearGradient id="cozySunrise" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE3CC" />
              <stop offset="55%" stopColor="#FCE8BE" />
              <stop offset="100%" stopColor="#FFF7EB" />
            </linearGradient>
          </defs>

          <rect width="1440" height="900" fill="url(#cozySunrise)" />
          <circle cx="1120" cy="210" r="145" fill="#FBE192" opacity="0.7" />

          {/* Soft mint-sage hills */}
          <path d="M0 645 Q300 570 640 625 T1440 590 L1440 900 L0 900 Z" fill="#D2E4CE" />
          <path d="M0 715 Q420 655 880 705 T1440 680 L1440 900 L0 900 Z" fill="#B5CFAF" />

          {/* Cozy Research House */}
          <g transform="translate(800, 290)">
            <rect x="40" y="130" width="430" height="290" rx="14" fill="#FFF9EE" stroke="#6E5244" strokeWidth="3" />
            <polygon points="10,142 255,22 500,142" fill="#EE8270" stroke="#7B4030" strokeWidth="3.2" strokeLinejoin="round" />
            <rect x="355" y="42" width="40" height="68" rx="4" fill="#D16552" stroke="#7B4030" strokeWidth="2.5" />

            {/* Warm amber lab window */}
            <rect x="92" y="195" width="150" height="120" rx="12" fill="#FBE192" stroke="#6E5244" strokeWidth="2.8" />
            <line x1="167" y1="195" x2="167" y2="315" stroke="#6E5244" strokeWidth="3" />
            <line x1="92" y1="255" x2="242" y2="255" stroke="#6E5244" strokeWidth="3" />

            {/* Door & Parcel K-7 */}
            <rect x="296" y="220" width="96" height="200" rx="10" fill="#A67856" stroke="#6E5244" strokeWidth="2.8" />
            <circle cx="376" cy="322" r="5" fill="#FBE192" />
            <rect x="252" y="390" width="36" height="28" rx="4" fill="#F4C28C" stroke="#7B4030" strokeWidth="2" />
            <text x="270" y="408" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#5A3320">
              K-7
            </text>

            {/* Swaying sign */}
            <g className="rq-anim-sway" transform="translate(425, 195)">
              <line x1="0" y1="0" x2="38" y2="0" stroke="#6E5244" strokeWidth="2.6" />
              <rect x="2" y="14" width="44" height="28" rx="6" fill="#FFFAF2" stroke="#6E5244" strokeWidth="2" />
              <circle cx="24" cy="28" r="6" fill="#3F8286" opacity="0.7" />
            </g>
          </g>

          <path d="M0 785 Q520 755 1080 795 L1440 780 L1440 900 L0 900 Z" fill="#EAD7BC" />
        </svg>

        {/* Subtle warm dust motes */}
        <span className="rq-anim-mote hidden sm:block absolute left-[18%] top-[30%] h-2 w-2 rounded-full bg-[#FFFAF2]" />
        <span className="rq-anim-mote hidden sm:block absolute left-[44%] top-[24%] h-2 w-2 rounded-full bg-[#FBE192]" style={{ animationDelay: '2.1s' }} />
        <span className="rq-anim-mote absolute left-[64%] top-[42%] h-1.5 w-1.5 rounded-full bg-[#FFFAF2]" style={{ animationDelay: '1.2s' }} />
        <span className="rq-anim-mote absolute left-[28%] top-[62%] h-1.5 w-1.5 rounded-full bg-[#FBE192]" style={{ animationDelay: '3.6s' }} />
      </div>

      {/* Top Corner Controls */}
      <div className="relative z-10 flex items-center justify-end gap-2 px-4 py-3 sm:px-8 sm:py-5">
        <button
          type="button"
          onClick={onOpenHowToPlay}
          aria-label={t('controls.howToPlay')}
          className="rq-pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#383044]/15 bg-[#FFFAF2]/90 px-3 py-2 text-xs sm:text-sm font-bold text-[#383044] hover:bg-[#FFE3CC]"
        >
          <HelpCircle className="h-4 w-4 text-[#3F8286]" />
        </button>

        <button
          type="button"
          onClick={onToggleLanguage}
          className="rq-pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#383044]/15 bg-[#FFFAF2]/90 px-3.5 py-2 text-xs sm:text-sm font-bold text-[#383044] hover:bg-[#FFE3CC]"
        >
          <Languages className="h-4 w-4 text-[#3F8286]" />
          <span>{t('controls.languageLabel')}</span>
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? t('controls.unmute') : t('controls.mute')}
          className="rq-pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#383044]/15 bg-[#FFFAF2]/90 text-[#383044] hover:bg-[#FFE3CC]"
        >
          {muted ? <VolumeX className="h-4 w-4 text-[#6E657A]" /> : <Volume2 className="h-4 w-4 text-[#3F8286]" />}
        </button>
      </div>

      {/* Main Title Card + Waving Mascots */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-6 px-5 py-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-lg rounded-3xl border-2 border-[#383044]/12 bg-[#FFFAF2]/92 p-6 sm:p-8 shadow-xl rq-anim-pop" data-rovi="quest-title">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 44 44" className="h-11 w-11 shrink-0" aria-hidden="true">
              <circle cx="22" cy="22" r="19" fill="#FFE3CC" stroke="#3F8286" strokeWidth="2.5" />
              <circle cx="22" cy="22" r="8" fill="#EE8270" />
              <circle cx="17" cy="17" r="2.5" fill="#FFFAF2" />
            </svg>
            <div>
              <p className="text-xs font-bold text-[#3F8286]">{t('titleScreen.kicker')}</p>
              <div className="rq-display text-2xl sm:text-3xl font-bold text-[#383044]">{t('app.title')}</div>
            </div>
          </div>

          <h1 className="rq-display mt-3 text-3xl sm:text-4xl font-bold text-[#D16552]">
            {t('titleScreen.heading')}
          </h1>

          <p className="mt-3 text-sm sm:text-base text-[#383044]">{t('titleScreen.intro')}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStart}
              className="rq-pressable inline-flex min-h-[50px] items-center gap-2.5 rounded-2xl bg-[#3F8286] px-7 py-3 text-base font-bold text-[#FFFAF2] shadow-md hover:bg-[#2C6165]"
            >
              <Play className="h-5 w-5 fill-current" />
              <span>{hasSavedProgress ? t('controls.continueMission') : t('controls.startMission')}</span>
            </button>
          </div>
        </div>

        {/* NOVA & ROVI waving cheerfully */}
        <div className="flex items-end justify-center gap-4 sm:gap-8 lg:pe-8">
          <CharacterPortrait character="nova" expression="happy" waving size="lg" />
          <CharacterPortrait character="rovi" expression="happy" waving size="lg" />
        </div>
      </div>

      <div className="relative z-10 px-5 pb-3 text-end text-[11px] font-medium text-[#6E657A]">
        {t('app.simBanner')}
        <p className="mt-1 text-[10px]">{t('app.credit')}</p>
      </div>
    </section>
  );
};
