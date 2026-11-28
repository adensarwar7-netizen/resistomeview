import React, { useState } from 'react';
import { CharacterPortrait } from '../characters/CharacterPortrait';
import { DialogueBox } from '../components/DialogueBox';
import { ARRIVAL_DIALOGUE } from '../missions/unusualIsolate';
import { CharacterExpression, CharacterId, DialogueHistoryEntry, Language } from '../game-engine/types';

interface ArrivalSceneProps {
  step: number;
  language: Language;
  reducedMotion: boolean;
  history: DialogueHistoryEntry[];
  t: (key: string) => string;
  onAdvance: (totalSteps: number) => void;
  onLineShown: (speaker: CharacterId, expression: CharacterExpression, text: string) => void;
}

export const ArrivalScene: React.FC<ArrivalSceneProps> = ({
  step,
  language,
  reducedMotion,
  history,
  t,
  onAdvance,
  onLineShown,
}) => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const safeIndex = Math.min(step, ARRIVAL_DIALOGUE.length - 1);
  const currentLine = ARRIVAL_DIALOGUE[safeIndex];
  const isLast = safeIndex === ARRIVAL_DIALOGUE.length - 1;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    setParallax({ x: nx, y: ny });
  };

  return (
    <section
      onPointerMove={handlePointerMove}
      className="relative flex flex-1 flex-col justify-end overflow-hidden bg-[#FFE8D4] p-3 sm:p-6"
    >
      <div className="mx-auto w-full max-w-6xl flex-1 flex flex-col justify-between gap-4">
        <div className="relative flex-1 min-h-[250px] sm:min-h-[360px] overflow-hidden rounded-3xl border-2 border-[#7B4030]/20 bg-[#FFE3CC] shadow-md">
          <svg
            viewBox="0 0 1200 520"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            aria-label={t('stages.arrival')}
          >
            <defs>
              <linearGradient id="arrPeach" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFD9BE" />
                <stop offset="55%" stopColor="#FCE5BE" />
                <stop offset="100%" stopColor="#FFF7EB" />
              </linearGradient>
            </defs>

            <rect width="1200" height="520" fill="url(#arrPeach)" />

            <g
              style={{
                transform: `translate3d(${parallax.x * -0.5}px, ${parallax.y * -0.4}px, 0)`,
                transition: 'transform 160ms ease-out',
              }}
            >
              <path d="M0 365 Q240 310 560 350 T1200 330 L1200 520 L0 520 Z" fill="#C2D8BC" />
              <circle cx="150" cy="265" r="76" fill="#7DA47D" />
              <circle cx="1050" cy="275" r="80" fill="#7DA47D" />
            </g>

            <g
              style={{
                transform: `translate3d(${parallax.x * 0.4}px, ${parallax.y * 0.3}px, 0)`,
                transition: 'transform 160ms ease-out',
              }}
            >
              <rect x="290" y="380" width="620" height="36" rx="4" fill="#E3D2BA" stroke="#6E5244" strokeWidth="2" />
              <rect x="315" y="155" width="570" height="225" rx="10" fill="#FFF9EE" stroke="#6E5244" strokeWidth="2.5" />
              <polygon points="275,165 600,45 925,165" fill="#EE8270" stroke="#7B4030" strokeWidth="2.8" strokeLinejoin="round" />

              {/* Lab window */}
              <rect x="370" y="205" width="185" height="122" rx="8" fill="#FBE192" stroke="#6E5244" strokeWidth="2.5" />
              <rect x="396" y="290" width="136" height="34" fill="#E6C999" />
              <path d="M420 290 L429 264 L437 264 L446 290 Z" fill="#3F8286" />
              <line x1="462" y1="205" x2="462" y2="327" stroke="#6E5244" strokeWidth="3" />
              <line x1="370" y1="266" x2="555" y2="266" stroke="#6E5244" strokeWidth="3" />

              {/* Open door */}
              <rect x="635" y="214" width="110" height="166" rx="6" fill="#9E6E4E" stroke="#6E5244" strokeWidth="2.5" />

              {/* Swaying sign */}
              <g className="rq-anim-sway" transform="translate(778, 220)">
                <line x1="0" y1="0" x2="56" y2="0" stroke="#6E5244" strokeWidth="2.4" />
                <rect x="4" y="14" width="52" height="32" rx="6" fill="#FFFAF2" stroke="#6E5244" strokeWidth="1.8" />
                <text x="30" y="34" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#3F8286">
                  LAB
                </text>
              </g>

              {/* Parcel K-7 */}
              <g transform="translate(580, 348)">
                <rect x="0" y="0" width="44" height="34" rx="5" fill="#F4C28C" stroke="#7B4030" strokeWidth="2" />
                <line x1="0" y1="14" x2="44" y2="14" stroke="#D16552" strokeWidth="2.4" />
                <rect x="9" y="18" width="26" height="11" rx="2" fill="#FFFAF2" />
                <text x="22" y="26.5" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#5A3320">
                  K-7
                </text>
              </g>
            </g>

            <path d="M0 416 L1200 416 L1200 520 L0 520 Z" fill="#DFCAAD" />
          </svg>

          {/* NOVA peeks out from doorway on line 3 */}
          {isLast && (
            <div className="pointer-events-none absolute bottom-5 right-[24%] rq-anim-hop-in">
              <CharacterPortrait character="nova" expression="happy" waving size="md" />
            </div>
          )}

          <span className="rq-anim-mote hidden sm:block absolute left-[28%] top-[36%] h-2 w-2 rounded-full bg-[#FFFAF2]" />
          <span className="rq-anim-mote absolute left-[62%] top-[44%] h-1.5 w-1.5 rounded-full bg-[#FBE192]" style={{ animationDelay: '2.5s' }} />
        </div>

        <DialogueBox
          speaker={currentLine.speaker}
          expression={currentLine.expression}
          text={t(currentLine.textKey)}
          language={language}
          reducedMotion={reducedMotion}
          t={t}
          history={history}
          onLineShown={onLineShown}
          onContinue={() => onAdvance(ARRIVAL_DIALOGUE.length)}
          continueLabel={isLast ? t('controls.enterHouse') : t('controls.continue')}
        />
      </div>
    </section>
  );
};
