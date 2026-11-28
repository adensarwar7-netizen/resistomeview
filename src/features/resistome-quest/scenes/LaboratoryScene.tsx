import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  Hand,
  Heart,
  Scale,
  Sparkles,
} from 'lucide-react';
import { CharacterPortrait } from '../characters/CharacterPortrait';
import { DialogueBox } from '../components/DialogueBox';
import {
  CharacterExpression,
  CharacterId,
  DialogueHistoryEntry,
  LabObjectId,
  Language,
} from '../game-engine/types';

interface LaboratorySceneProps {
  inspectedObjects: LabObjectId[];
  language: Language;
  reducedMotion: boolean;
  history: DialogueHistoryEntry[];
  t: (key: string) => string;
  onInspectObject: (id: LabObjectId) => void;
  onOpenInvestigation: () => void;
  onOpenEvidenceBoard: () => void;
  onGoToVerdict: () => void;
  onLineShown: (speaker: CharacterId, expression: CharacterExpression, text: string) => void;
}

const LAB_OBJECTS: LabObjectId[] = [
  'sample_container',
  'petri_dishes',
  'microscope',
  'disc_plate',
  'incubator',
  'notice_board',
  'field_notes',
];

const OBJECT_LOOK_TARGETS: Record<LabObjectId, { x: number; y: number }> = {
  sample_container: { x: -1, y: 0.3 },
  petri_dishes: { x: -0.5, y: 0.3 },
  microscope: { x: -0.1, y: -0.1 },
  disc_plate: { x: 0.2, y: 0.3 },
  incubator: { x: 1, y: -0.2 },
  notice_board: { x: -0.3, y: -0.8 },
  field_notes: { x: 0.6, y: 0.4 },
};

export const LaboratoryScene: React.FC<LaboratorySceneProps> = ({
  inspectedObjects,
  language,
  reducedMotion,
  history,
  t,
  onInspectObject,
  onOpenInvestigation,
  onOpenEvidenceBoard,
  onGoToVerdict,
  onLineShown,
}) => {
  const [activeObject, setActiveObject] = useState<LabObjectId | null>(null);
  const [catPetted, setCatPetted] = useState(false);
  const [flyingSparkle, setFlyingSparkle] = useState<number>(0);

  const handleSelectObject = (id: LabObjectId) => {
    setCatPetted(false);
    setActiveObject(id);
    onInspectObject(id);
    setFlyingSparkle((c) => c + 1);
  };

  const handlePetCat = () => {
    setCatPetted(true);
    setActiveObject(null);
  };

  const handleSvgKeyDown = (e: React.KeyboardEvent, id: LabObjectId) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSelectObject(id);
    }
  };

  const speaker: CharacterId = catPetted
    ? 'nova'
    : activeObject
    ? (t(`lab.objects.${activeObject}.dialogueSpeaker`) as CharacterId)
    : 'nova';

  const expression: CharacterExpression = catPetted
    ? 'happy'
    : activeObject
    ? (t(`lab.objects.${activeObject}.dialogueExp`) as CharacterExpression)
    : 'happy';

  const dialogueText = catPetted
    ? t('lab.catPurr')
    : activeObject
    ? t(`lab.objects.${activeObject}.dialogue`)
    : inspectedObjects.length >= 3
    ? t('lab.promptToBench')
    : t('lab.roomSubtitle');

  const scienceTermKey = activeObject === 'microscope' ? 'terms.gramNegative' : undefined;
  const lookAt = activeObject ? OBJECT_LOOK_TARGETS[activeObject] : undefined;
  const showFirstTimeHand = inspectedObjects.length === 0;
  const isInspected = (id: LabObjectId) => inspectedObjects.includes(id);

  return (
    <section className="flex flex-1 flex-col gap-3.5 bg-[#FCEAD0] p-3 sm:p-5">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-3.5">
        {/* Compact Room Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-baseline gap-2.5">
            <h1 className="rq-display text-xl sm:text-2xl font-bold text-[#383044]">
              {t('lab.roomTitle')}
            </h1>
            <span className="rq-mono text-xs font-bold text-[#3F8286]">
              {inspectedObjects.length}/{LAB_OBJECTS.length}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenInvestigation}
              className="rq-pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl bg-[#3F8286] px-4 py-2 text-sm font-bold text-[#FFFAF2] hover:bg-[#2C6165] whitespace-nowrap"
            >
              <FlaskConical className="h-4 w-4" />
              <span>{t('controls.openMicroscopeLab')}</span>
            </button>

            <button
              type="button"
              onClick={onOpenEvidenceBoard}
              className="rq-pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border border-[#383044]/15 bg-[#FFFAF2] px-3.5 py-2 text-sm font-semibold text-[#383044] hover:bg-[#F6EAD6] whitespace-nowrap"
            >
              <ClipboardList className="h-4 w-4 text-[#3F8286]" />
              <span>{t('controls.openEvidenceBoard')}</span>
            </button>

            <button
              type="button"
              onClick={onGoToVerdict}
              className="rq-pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border border-[#D16552]/35 bg-[#FFFAF2] px-3.5 py-2 text-sm font-semibold text-[#D16552] hover:bg-[#FFE3CC] whitespace-nowrap"
            >
              <Scale className="h-4 w-4" />
              <span>{t('controls.goToVerdict')}</span>
            </button>
          </div>
        </div>

        {/* Interactive Cozy Laboratory Scene */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-[#7B4030]/18 bg-[#FFF2DF] shadow-md">
          {/* Flying clue sparkle into Notebook */}
          {flyingSparkle > 0 && !reducedMotion && (
            <div
              key={flyingSparkle}
              className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rq-anim-clue-fly"
              aria-hidden="true"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FBE192] border-2 border-[#7B4030] shadow-md">
                <Sparkles className="h-5 w-5 text-[#D16552]" />
              </div>
            </div>
          )}

          <svg
            viewBox="0 0 1200 470"
            className="h-auto w-full block select-none"
            role="img"
            aria-label={t('lab.roomTitle')}
          >
            <defs>
              <linearGradient id="cozyLabWall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFF5E6" />
                <stop offset="100%" stopColor="#F7E3C6" />
              </linearGradient>
              <linearGradient id="cozyLamp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FBE192" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#FBE192" stopOpacity="0" />
              </linearGradient>
            </defs>

            <rect width="1200" height="470" fill="url(#cozyLabWall)" />
            <rect x="0" y="336" width="1200" height="134" fill="#E6CFAF" />

            {/* Sunny window with sleeping curled cat & sleepy plant */}
            <rect x="44" y="42" width="190" height="205" rx="10" fill="#FBE192" stroke="#6E5244" strokeWidth="3" />
            <line x1="139" y1="42" x2="139" y2="247" stroke="#6E5244" strokeWidth="2.8" />
            <line x1="44" y1="145" x2="234" y2="145" stroke="#6E5244" strokeWidth="2.8" />
            <rect x="34" y="245" width="210" height="16" rx="4" fill="#B7855E" stroke="#6E5244" strokeWidth="1.8" />

            {/* Sleepy plant */}
            <g className="rq-anim-sway" transform="translate(62, 218)">
              <rect x="0" y="0" width="32" height="27" rx="5" fill="#EE8270" stroke="#7B4030" strokeWidth="1.6" />
              <path d="M16 0 Q0 -24 -8 -14 Q4 -5 16 0 Z" fill="#678F6C" />
              <path d="M16 0 Q18 -28 28 -22 Q24 -6 16 0 Z" fill="#81AB84" />
            </g>

            {/* Miso the curled sleeping cat on window sill (interactive!) */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t('controls.petCat')}
              onClick={handlePetCat}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handlePetCat();
                }
              }}
              className="rq-lab-hotspot rq-anim-breathe"
            >
              <ellipse cx="182" cy="237" rx="26" ry="12" fill="#F2B880" stroke="#7B4030" strokeWidth="1.8" />
              <circle cx="164" cy="233" r="10" fill="#F2B880" stroke="#7B4030" strokeWidth="1.8" />
              <polygon points="157,226 160,218 165,224" fill="#F2B880" stroke="#7B4030" strokeWidth="1.5" />
              <polygon points="165,224 170,218 172,226" fill="#F2B880" stroke="#7B4030" strokeWidth="1.5" />
              <path d="M159 233 Q162 235 164 233" fill="none" stroke="#7B4030" strokeWidth="1.3" />
              <path d="M196 239 Q214 238 210 230" fill="none" stroke="#7B4030" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* Wooden Lab Bench */}
            <rect x="35" y="314" width="1130" height="28" rx="6" fill="#B7855E" stroke="#6E5244" strokeWidth="2.2" />
            <rect x="55" y="342" width="1090" height="105" fill="#CCA079" stroke="#6E5244" strokeWidth="2" />

            {/* Smiling Mug with steam */}
            <g transform="translate(245, 286)">
              <rect x="0" y="0" width="22" height="28" rx="5" fill="#FFFAF2" stroke="#6E5244" strokeWidth="1.8" />
              <circle cx="7" cy="11" r="1.4" fill="#6E5244" />
              <circle cx="15" cy="11" r="1.4" fill="#6E5244" />
              <path d="M8 15 Q11 18 14 15" fill="none" stroke="#6E5244" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M9 -6 Q13 -14 9 -20" fill="none" stroke="#FFFAF2" strokeWidth="2" className="rq-anim-steam" />
            </g>

            {/* Warm lamp glow */}
            <polygon points="620,158 735,314 505,314" fill="url(#cozyLamp)" />
            <path d="M620 135 L650 163 L590 163 Z" fill="#3F8286" stroke="#2C4952" strokeWidth="2" />
            <path d="M620 135 Q642 114 656 148 L656 314" fill="none" stroke="#6E5244" strokeWidth="3.2" />

            {/* 1. Wall Note (Notice Board) */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t('lab.objects.notice_board.name')}
              onClick={() => handleSelectObject('notice_board')}
              onKeyDown={(e) => handleSvgKeyDown(e, 'notice_board')}
              className="rq-lab-hotspot"
            >
              <rect
                x="285"
                y="58"
                width="245"
                height="145"
                rx="10"
                fill="#E7CAA1"
                stroke={activeObject === 'notice_board' ? '#3F8286' : '#7B5A42'}
                strokeWidth={activeObject === 'notice_board' ? '4' : '2.5'}
              />
              <rect x="305" y="78" width="88" height="60" rx="4" fill="#FFFAF2" stroke="#6E5244" strokeWidth="1.4" transform="rotate(-2 305 78)" />
              <circle cx="348" cy="84" r="4.5" fill="#EE8270" />
              {/* Cute doodle germs */}
              <circle cx="336" cy="106" r="6" fill="#D8EFE6" stroke="#3F8286" strokeWidth="1.4" />
              <circle cx="358" cy="108" r="6" fill="#FFE3CC" stroke="#D16552" strokeWidth="1.4" />
              <rect x="415" y="84" width="96" height="80" rx="4" fill="#FBE192" stroke="#6E5244" strokeWidth="1.4" transform="rotate(2 415 84)" />
              <circle cx="463" cy="90" r="4.5" fill="#3F8286" />
              <line x1="430" y1="114" x2="495" y2="114" stroke="#6E5244" strokeWidth="2" opacity="0.55" />
              <line x1="430" y1="130" x2="485" y2="130" stroke="#6E5244" strokeWidth="2" opacity="0.55" />
              {isInspected('notice_board') && <circle cx="516" cy="72" r="10" fill="#3F8286" />}
            </g>

            {/* 2. Warm Box (Incubator) */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t('lab.objects.incubator.name')}
              onClick={() => handleSelectObject('incubator')}
              onKeyDown={(e) => handleSvgKeyDown(e, 'incubator')}
              className="rq-lab-hotspot"
            >
              <rect
                x="930"
                y="142"
                width="195"
                height="172"
                rx="12"
                fill="#FFFAF2"
                stroke={activeObject === 'incubator' ? '#3F8286' : '#6E5244'}
                strokeWidth={activeObject === 'incubator' ? '4' : '2.4'}
              />
              <rect x="952" y="164" width="122" height="114" rx="8" fill="#D8EFE6" stroke="#2C4952" strokeWidth="1.8" />
              <line x1="955" y1="208" x2="1071" y2="208" stroke="#6E657A" strokeWidth="2" />
              <line x1="955" y1="244" x2="1071" y2="244" stroke="#6E657A" strokeWidth="2" />
              <ellipse cx="992" cy="203" rx="14" ry="4" fill="#FFFAF2" stroke="#2C4952" strokeWidth="1.2" />
              <ellipse cx="1032" cy="239" rx="14" ry="4" fill="#FFFAF2" stroke="#2C4952" strokeWidth="1.2" />
              <rect x="1082" y="170" width="34" height="22" rx="4" fill="#383044" />
              <text x="1099" y="185" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#FBE192">
                37C
              </text>
              {isInspected('incubator') && <circle cx="1112" cy="154" r="10" fill="#3F8286" />}
            </g>

            {/* 3. Parcel K-7 */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t('lab.objects.sample_container.name')}
              onClick={() => handleSelectObject('sample_container')}
              onKeyDown={(e) => handleSvgKeyDown(e, 'sample_container')}
              className="rq-lab-hotspot"
            >
              <rect
                x="88"
                y="260"
                width="96"
                height="54"
                rx="7"
                fill="#F4C28C"
                stroke={activeObject === 'sample_container' ? '#3F8286' : '#7B4030'}
                strokeWidth={activeObject === 'sample_container' ? '3.8' : '2'}
              />
              {/* Wobbling broth flask */}
              <g className="rq-anim-sway" transform="translate(196, 245)">
                <rect x="0" y="6" width="24" height="63" rx="8" fill="#FFFAF2" stroke="#6E5244" strokeWidth="2" />
                <rect x="2" y="34" width="20" height="32" rx="6" fill="#FBE192" />
                <rect x="-2" y="0" width="28" height="10" rx="3" fill="#EE8270" stroke="#7B4030" strokeWidth="1.5" />
              </g>
              <rect x="104" y="274" width="64" height="24" rx="4" fill="#FFFAF2" />
              <text x="136" y="290" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#5A3320">
                K-7
              </text>
              {isInspected('sample_container') && <circle cx="222" cy="242" r="9" fill="#3F8286" />}
            </g>

            {/* 4. Petri Stack */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t('lab.objects.petri_dishes.name')}
              onClick={() => handleSelectObject('petri_dishes')}
              onKeyDown={(e) => handleSvgKeyDown(e, 'petri_dishes')}
              className="rq-lab-hotspot"
            >
              <ellipse cx="335" cy="304" rx="48" ry="11" fill="#FFFAF2" stroke="#6E5244" strokeWidth="2" />
              <ellipse cx="335" cy="292" rx="48" ry="11" fill="#FBE192" opacity="0.75" stroke="#6E5244" strokeWidth="2" />
              <ellipse cx="335" cy="280" rx="48" ry="11" fill="#FFFAF2" stroke={activeObject === 'petri_dishes' ? '#3F8286' : '#6E5244'} strokeWidth="2.2" />
              <ellipse cx="335" cy="277" rx="38" ry="7" fill="#EE8270" opacity="0.45" />
              {isInspected('petri_dishes') && <circle cx="382" cy="272" r="9" fill="#3F8286" />}
            </g>

            {/* 5. Brass Scope */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t('lab.objects.microscope.name')}
              onClick={() => handleSelectObject('microscope')}
              onKeyDown={(e) => handleSvgKeyDown(e, 'microscope')}
              className="rq-lab-hotspot"
            >
              <rect x="442" y="295" width="84" height="19" rx="6" fill="#3F8286" stroke="#2C4952" strokeWidth="2" />
              <path d="M506 295 Q530 240 498 195" fill="none" stroke="#2C4952" strokeWidth="9" strokeLinecap="round" />
              <path d="M506 295 Q530 240 498 195" fill="none" stroke="#489397" strokeWidth="5" strokeLinecap="round" />
              <rect x="472" y="172" width="16" height="44" rx="4" transform="rotate(-18 472 172)" fill="#F0A84B" stroke="#7B4030" strokeWidth="1.8" />
              <rect x="448" y="263" width="52" height="7" rx="3" fill="#383044" />
              {isInspected('microscope') && <circle cx="524" cy="186" r="9" fill="#3F8286" />}
            </g>

            {/* 6. Test Plate */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t('lab.objects.disc_plate.name')}
              onClick={() => handleSelectObject('disc_plate')}
              onKeyDown={(e) => handleSvgKeyDown(e, 'disc_plate')}
              className="rq-lab-hotspot"
            >
              <ellipse
                cx="625"
                cy="297"
                rx="64"
                ry="19"
                fill="#FBE192"
                stroke={activeObject === 'disc_plate' ? '#D16552' : '#6E5244'}
                strokeWidth={activeObject === 'disc_plate' ? '3.5' : '2.2'}
              />
              <circle cx="595" cy="295" r="9" fill="#DFF0DF" />
              <circle cx="595" cy="295" r="3.5" fill="#FFFAF2" stroke="#6E5244" strokeWidth="1" />
              <circle cx="628" cy="292" r="3.5" fill="#FFFAF2" stroke="#D16552" strokeWidth="1.2" />
              <circle cx="655" cy="299" r="11" fill="#DFF0DF" />
              <circle cx="655" cy="299" r="3.5" fill="#FFFAF2" stroke="#6E5244" strokeWidth="1" />
              {isInspected('disc_plate') && <circle cx="688" cy="282" r="9" fill="#3F8286" />}
            </g>

            {/* 7. Old Notes */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t('lab.objects.field_notes.name')}
              onClick={() => handleSelectObject('field_notes')}
              onKeyDown={(e) => handleSvgKeyDown(e, 'field_notes')}
              className="rq-lab-hotspot"
            >
              <polygon
                points="745,285 865,279 882,313 758,319"
                fill="#FFFAF2"
                stroke={activeObject === 'field_notes' ? '#3F8286' : '#6E5244'}
                strokeWidth="2.2"
              />
              <line x1="808" y1="282" x2="820" y2="316" stroke="#9B664A" strokeWidth="1.6" />
              <line x1="762" y1="295" x2="800" y2="293" stroke="#6E657A" strokeWidth="1.6" />
              <line x1="825" y1="292" x2="862" y2="290" stroke="#EE8270" strokeWidth="1.8" />
              {isInspected('field_notes') && <circle cx="878" cy="277" r="9" fill="#3F8286" />}
            </g>
          </svg>

          {/* Animated first-time hand nudge over Parcel K-7 */}
          {showFirstTimeHand && (
            <div className="pointer-events-none absolute left-[12%] bottom-[26%] z-10 flex items-center gap-1.5 rounded-full bg-[#FFFAF2]/95 px-2.5 py-1 shadow-md rq-anim-hand">
              <Hand className="h-4 w-4 text-[#D16552]" />
              <span className="text-[11px] font-bold text-[#383044]">{t('lab.nudgeHint')}</span>
            </div>
          )}

          {/* Heart sparkle when Miso the cat is petted */}
          {catPetted && (
            <div className="pointer-events-none absolute left-[15%] top-[44%] z-10 rq-anim-pop">
              <Heart className="h-6 w-6 fill-[#EE8270] text-[#7B4030]" />
            </div>
          )}

          {/* Mascots peeking inside the lab! */}
          <div className="pointer-events-none hidden sm:flex absolute bottom-2 right-4 gap-1 opacity-95">
            <CharacterPortrait character="nova" expression={speaker === 'nova' ? expression : 'happy'} lookAt={lookAt} size="xs" />
            <CharacterPortrait character="rovi" expression={speaker === 'rovi' ? expression : 'curious'} lookAt={lookAt} size="xs" />
          </div>
        </div>

        {/* Playful Hands-On Action Strip */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {LAB_OBJECTS.map((objId, idx) => {
            const done = isInspected(objId);
            const selected = activeObject === objId;
            return (
              <button
                key={objId}
                type="button"
                style={{ animationDelay: `${idx * 55}ms` }}
                onClick={() => handleSelectObject(objId)}
                className={`rq-pressable rq-anim-pop flex min-h-[48px] flex-col justify-center rounded-2xl border-2 px-3 py-2 text-start transition-colors ${
                  selected
                    ? 'border-[#3F8286] bg-[#3F8286] text-[#FFFAF2]'
                    : done
                    ? 'border-[#678F6C]/45 bg-[#DFF0DF]/75 text-[#383044] hover:bg-[#DFF0DF]'
                    : 'border-[#383044]/15 bg-[#FFFAF2] text-[#383044] hover:bg-[#FFE3CC]/55'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-bold truncate">{t(`lab.objects.${objId}.name`)}</span>
                  {done && (
                    <CheckCircle2
                      className={`h-3.5 w-3.5 shrink-0 ${selected ? 'text-[#FBE192]' : 'text-[#3F8286]'}`}
                    />
                  )}
                </div>
                <span className={`text-[10px] truncate ${selected ? 'text-[#FFE3CC]' : 'text-[#6E657A]'}`}>
                  {t(`lab.objects.${objId}.actionHint`)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Single Crisp Dialogue Bubble */}
        <DialogueBox
          speaker={speaker}
          expression={expression}
          text={dialogueText}
          language={language}
          reducedMotion={reducedMotion}
          t={t}
          history={history}
          lookAt={lookAt}
          scienceTermKey={scienceTermKey}
          onLineShown={onLineShown}
          onContinue={onOpenInvestigation}
          continueLabel={t('controls.openMicroscopeLab')}
        />

        {inspectedObjects.length >= 2 && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onOpenInvestigation}
              className="rq-pressable inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#D16552] px-5 py-2.5 text-sm font-bold text-[#FFFAF2] hover:bg-[#B8503E]"
            >
              <span>{t('controls.openMicroscopeLab')}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
