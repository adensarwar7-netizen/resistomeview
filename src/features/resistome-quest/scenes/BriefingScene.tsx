import React from 'react';
import { CharacterPortrait } from '../characters/CharacterPortrait';
import { DialogueBox } from '../components/DialogueBox';
import { BRIEFING_DIALOGUE } from '../missions/unusualIsolate';
import { CharacterExpression, CharacterId, DialogueHistoryEntry, Language } from '../game-engine/types';

interface BriefingSceneProps {
  step: number;
  language: Language;
  reducedMotion: boolean;
  history: DialogueHistoryEntry[];
  t: (key: string) => string;
  onAdvance: (totalSteps: number) => void;
  onLineShown: (speaker: CharacterId, expression: CharacterExpression, text: string) => void;
}

export const BriefingScene: React.FC<BriefingSceneProps> = ({
  step,
  language,
  reducedMotion,
  history,
  t,
  onAdvance,
  onLineShown,
}) => {
  const safeIndex = Math.min(step, BRIEFING_DIALOGUE.length - 1);
  const currentLine = BRIEFING_DIALOGUE[safeIndex];
  const isLast = safeIndex === BRIEFING_DIALOGUE.length - 1;

  return (
    <section className="relative flex flex-1 flex-col justify-end bg-[#FCE9CD] p-3 sm:p-6">
      <div className="mx-auto w-full max-w-6xl flex-1 flex flex-col justify-between gap-4">
        <div className="relative flex-1 min-h-[250px] sm:min-h-[340px] overflow-hidden rounded-3xl border-2 border-[#7B4030]/18 bg-[#FFF2DF] shadow-md">
          <svg
            viewBox="0 0 1200 500"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            aria-label={t('stages.briefing')}
          >
            <rect width="1200" height="500" fill="#FFF2DF" />
            <rect x="0" y="340" width="1200" height="160" fill="#F0D8B8" />
            <line x1="0" y1="340" x2="1200" y2="340" stroke="#A67856" strokeWidth="3" />

            {/* Sunlit window */}
            <rect x="80" y="65" width="210" height="235" rx="10" fill="#FBE192" stroke="#6E5244" strokeWidth="3" />
            <line x1="185" y1="65" x2="185" y2="300" stroke="#6E5244" strokeWidth="3" />
            <line x1="80" y1="182" x2="290" y2="182" stroke="#6E5244" strokeWidth="3" />

            {/* Swaying sleepy plant */}
            <g className="rq-anim-sway" transform="translate(110, 268)">
              <rect x="0" y="0" width="40" height="34" rx="6" fill="#EE8270" stroke="#7B4030" strokeWidth="1.8" />
              <path d="M20 0 Q2 -26 -8 -18 Q8 -6 20 0 Z" fill="#678F6C" />
              <path d="M20 0 Q22 -32 34 -26 Q28 -8 20 0 Z" fill="#81AB84" />
            </g>

            {/* Whiteboard doodles */}
            <rect x="460" y="84" width="280" height="165" rx="10" fill="#FFFAF2" stroke="#6E5244" strokeWidth="2.8" />
            <circle cx="545" cy="165" r="38" fill="#FFE3CC" stroke="#3F8286" strokeWidth="2" />
            <ellipse cx="536" cy="160" rx="10" ry="4.5" transform="rotate(-18 536 160)" fill="#EE8270" />
            <ellipse cx="556" cy="174" rx="10" ry="4.5" transform="rotate(24 556 174)" fill="#EE8270" />
            {/* Cute doodle heart & arrow */}
            <path d="M625 145 L695 145 M625 168 L680 168" stroke="#6E657A" strokeWidth="2.5" strokeLinecap="round" />

            {/* Table with smiling mug & steam */}
            <rect x="260" y="368" width="680" height="26" rx="6" fill="#B7855E" stroke="#6E5244" strokeWidth="2.2" />
            <ellipse cx="445" cy="348" rx="28" ry="19" fill="#3F8286" stroke="#2C4952" strokeWidth="2" />
            <circle cx="445" cy="327" r="6" fill="#FBE192" stroke="#2C4952" strokeWidth="1.4" />
            {/* Smiling Mug */}
            <g transform="translate(495, 342)">
              <rect x="0" y="0" width="24" height="26" rx="5" fill="#FFFAF2" stroke="#6E5244" strokeWidth="1.8" />
              <circle cx="8" cy="11" r="1.4" fill="#6E5244" />
              <circle cx="16" cy="11" r="1.4" fill="#6E5244" />
              <path d="M9 15 Q12 18 15 15" fill="none" stroke="#6E5244" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M8 -6 Q12 -14 8 -20" fill="none" stroke="#FFFAF2" strokeWidth="2" className="rq-anim-steam" />
            </g>
          </svg>

          {/* Chubby mascots standing in room */}
          <div className="pointer-events-none absolute inset-x-0 bottom-4 flex items-end justify-center gap-8 sm:gap-20 px-4">
            <div className={`transition-transform duration-200 ${currentLine.speaker === 'nova' ? 'scale-105' : 'opacity-80 scale-95'}`}>
              <CharacterPortrait
                character="nova"
                expression={currentLine.speaker === 'nova' ? currentLine.expression : 'neutral'}
                waving={currentLine.id === 'brf_1'}
                size="lg"
              />
            </div>
            <div className={`transition-transform duration-200 ${currentLine.speaker === 'rovi' ? 'scale-105' : 'opacity-80 scale-95'}`}>
              <CharacterPortrait
                character="rovi"
                expression={currentLine.speaker === 'rovi' ? currentLine.expression : 'neutral'}
                size="lg"
              />
            </div>
          </div>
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
          onContinue={() => onAdvance(BRIEFING_DIALOGUE.length)}
          continueLabel={isLast ? t('controls.enterLab') : t('controls.continue')}
        />
      </div>
    </section>
  );
};
