import React from 'react';
import { CharacterExpression, CharacterId } from '../game-engine/types';

interface CharacterPortraitProps {
  character: CharacterId;
  expression: CharacterExpression;
  isSpeaking?: boolean;
  waving?: boolean;
  lookAt?: { x: number; y: number };
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({
  character,
  expression,
  isSpeaking = false,
  waving = false,
  lookAt,
  size = 'md',
}) => {
  const dimensions =
    size === 'xs'
      ? 'w-12 h-12'
      : size === 'sm'
      ? 'w-16 h-16'
      : size === 'lg'
      ? 'w-32 h-32 sm:w-36 sm:h-36'
      : 'w-20 h-20 sm:w-24 sm:h-24';

  if (character === 'narrator') {
    return (
      <div className={`${dimensions} shrink-0 flex items-center justify-center rq-anim-hop-in`} aria-hidden="true">
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="52" fill="#FFE6CC" stroke="#9B664A" strokeWidth="2.2" />
          <rect x="26" y="28" width="68" height="50" rx="10" fill="#FFF9EE" stroke="#9B664A" strokeWidth="2" />
          <rect x="33" y="34" width="54" height="36" rx="6" fill="#FCE09A" />
          <line x1="60" y1="34" x2="60" y2="70" stroke="#9B664A" strokeWidth="2.2" />
          <line x1="33" y1="52" x2="87" y2="52" stroke="#9B664A" strokeWidth="2.2" />
          {/* Little parcel K-7 */}
          <rect x="54" y="56" width="26" height="18" rx="4" fill="#F2B880" stroke="#8C5332" strokeWidth="1.8" />
          <text x="67" y="68" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#5A3320">
            K-7
          </text>
          {/* Leaf */}
          <ellipse cx="38" cy="86" rx="9" ry="4.5" transform="rotate(-18 38 86)" fill="#678F6C" />
          <ellipse cx="52" cy="89" rx="9" ry="4.5" transform="rotate(14 52 89)" fill="#81AB84" />
        </svg>
      </div>
    );
  }

  const isNova = character === 'nova';
  const outlineColor = isNova ? '#7B4030' : '#2C4952';
  const hairOutline = isNova ? '#7E4424' : '#2E3454';

  const lookX = lookAt ? Math.max(-2.2, Math.min(2.2, lookAt.x * 2.2)) : expression === 'curious' ? 1.4 : expression === 'thinking' ? -1.5 : 0;
  const lookY = lookAt ? Math.max(-1.6, Math.min(1.6, lookAt.y * 1.6)) : expression === 'thinking' ? -1 : 0;

  const browLift =
    expression === 'surprised' ? -3.5 : expression === 'curious' ? -2 : expression === 'concerned' ? 1 : 0;

  const headTilt =
    expression === 'curious'
      ? 'rotate(-4deg)'
      : expression === 'thinking'
      ? 'rotate(4deg)'
      : expression === 'proud'
      ? 'rotate(-2deg)'
      : 'rotate(0deg)';

  const renderEyes = () => {
    if (expression === 'happy') {
      return (
        <g>
          <path d="M40 53 Q46 46 52 53" fill="none" stroke={outlineColor} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M68 53 Q74 46 80 53" fill="none" stroke={outlineColor} strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    }

    const irisColor = isNova ? '#8D4E28' : '#31626B';
    const eyeRy = expression === 'surprised' ? 7.2 : 6.2;

    return (
      <g className="rq-anim-blink">
        {/* Left big shiny hand-painted eye */}
        <ellipse cx="46" cy="52" rx="6.2" ry={eyeRy} fill="#FFFDF9" stroke={outlineColor} strokeWidth="1.5" />
        <circle cx={46 + lookX} cy={52.5 + lookY} r="4.2" fill={irisColor} />
        <circle cx={46 + lookX} cy={52.5 + lookY} r="2.2" fill={outlineColor} />
        <circle cx={44.2 + lookX} cy={50.2 + lookY} r="1.7" fill="#FFFFFF" />
        <circle cx={47.8 + lookX} cy={54.2 + lookY} r="0.9" fill="#FFFFFF" />

        {/* Right big shiny hand-painted eye */}
        <ellipse cx="74" cy="52" rx="6.2" ry={eyeRy} fill="#FFFDF9" stroke={outlineColor} strokeWidth="1.5" />
        <circle cx={74 + lookX} cy={52.5 + lookY} r="4.2" fill={irisColor} />
        <circle cx={74 + lookX} cy={52.5 + lookY} r="2.2" fill={outlineColor} />
        <circle cx={72.2 + lookX} cy={50.2 + lookY} r="1.7" fill="#FFFFFF" />
        <circle cx={75.8 + lookX} cy={54.2 + lookY} r="0.9" fill="#FFFFFF" />
      </g>
    );
  };

  const renderMouth = () => {
    if (isSpeaking) {
      return <ellipse cx="60" cy="65" rx="4.5" ry="3.4" fill="#B55A4A" className="rq-anim-talk" />;
    }
    if (expression === 'happy' || expression === 'proud') {
      return (
        <path
          d="M53 63 Q60 70 67 63"
          fill="none"
          stroke={outlineColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      );
    }
    if (expression === 'surprised') {
      return <circle cx="60" cy="65.5" r="3.4" fill="#B55A4A" />;
    }
    if (expression === 'concerned') {
      return (
        <path
          d="M54 66 Q60 62.5 66 66"
          fill="none"
          stroke={outlineColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      );
    }
    if (expression === 'thinking') {
      return (
        <path
          d="M55 64.5 Q60 64 64 63"
          fill="none"
          stroke={outlineColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      );
    }
    return (
      <path
        d="M55 63.5 Q60 67 65 63.5"
        fill="none"
        stroke={outlineColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
    );
  };

  if (isNova) {
    // NOVA: Chubby round sunny coral-amber mascot with bouncy curls
    return (
      <div
        key={expression}
        className={`${dimensions} shrink-0 relative rq-anim-hop-in`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Warm sunny halo */}
          <circle cx="60" cy="62" r="52" fill="#FCE09A" opacity="0.45" />

          {/* Chubby compact body & stubby waving arm */}
          <g className="rq-anim-breathe">
            {/* Left stubby arm */}
            <ellipse cx="33" cy="94" rx="10" ry="7" transform="rotate(24 33 94)" fill="#F28D7B" stroke={outlineColor} strokeWidth="1.8" />
            {/* Right stubby arm (waves when waving=true) */}
            <g className={waving ? 'rq-anim-wave' : ''}>
              <ellipse
                cx="88"
                cy={waving ? 78 : 94}
                rx="10"
                ry="7"
                transform={waving ? 'rotate(-36 88 78)' : 'rotate(-24 88 94)'}
                fill="#F28D7B"
                stroke={outlineColor}
                strokeWidth="1.8"
              />
            </g>
            {/* Round cosy sweater */}
            <path
              d="M34 110 Q34 80 60 80 Q86 80 86 110 Z"
              fill="#F28D7B"
              stroke={outlineColor}
              strokeWidth="2"
            />
            {/* Cream collar */}
            <ellipse cx="60" cy="83" rx="14" ry="6" fill="#FFF9EE" stroke={outlineColor} strokeWidth="1.6" />
            {/* Sunny badge */}
            <circle cx="71" cy="97" r="4" fill="#FBE192" stroke={outlineColor} strokeWidth="1.2" />
          </g>

          {/* Big round head with subtle tilt */}
          <g
            style={{
              transform: headTilt,
              transformOrigin: '60px 58px',
              transition: 'transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            {/* Fluffy back bun & swaying side puffs */}
            <g className="rq-anim-sway">
              <circle cx="60" cy="18" r="12" fill="#D57B48" stroke={hairOutline} strokeWidth="1.8" />
              <circle cx="31" cy="48" r="11" fill="#D57B48" stroke={hairOutline} strokeWidth="1.7" />
              <circle cx="89" cy="48" r="11" fill="#D57B48" stroke={hairOutline} strokeWidth="1.7" />
            </g>

            {/* Big round chubby face */}
            <ellipse cx="60" cy="52" rx="30" ry="26" fill="#FFE0C8" stroke={outlineColor} strokeWidth="2" />

            {/* Rosy cheeks (puffier when happy/proud/surprised) */}
            <ellipse
              cx="39"
              cy="59"
              rx={expression === 'happy' || expression === 'proud' ? 6.5 : 5}
              ry="3.4"
              fill="#F28D7B"
              opacity="0.55"
            />
            <ellipse
              cx="81"
              cy="59"
              rx={expression === 'happy' || expression === 'proud' ? 6.5 : 5}
              ry="3.4"
              fill="#F28D7B"
              opacity="0.55"
            />

            {/* Expressive tiny brows */}
            <path
              d="M41 42 Q46 40 51 42"
              fill="none"
              stroke={hairOutline}
              strokeWidth="1.8"
              strokeLinecap="round"
              transform={`translate(0, ${browLift})`}
            />
            <path
              d="M69 42 Q74 40 79 42"
              fill="none"
              stroke={hairOutline}
              strokeWidth="1.8"
              strokeLinecap="round"
              transform={`translate(0, ${browLift})`}
            />

            {renderEyes()}
            {renderMouth()}

            {/* Rounded fringe + sunny leaf hairpin */}
            <path
              d="M30 48 Q33 22 60 22 Q87 22 90 48 Q78 34 65 39 Q55 31 44 40 Q36 37 30 48 Z"
              fill="#DC824D"
              stroke={hairOutline}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <ellipse cx="76" cy="31" rx="6" ry="3" transform="rotate(-22 76 31)" fill="#678F6C" stroke={outlineColor} strokeWidth="1.2" />

            {/* Sparkle on proud/surprised */}
            {(expression === 'proud' || expression === 'surprised') && (
              <path d="M94 24 L96 29 L101 31 L96 33 L94 38 L92 33 L87 31 L92 29 Z" fill="#FBE192" stroke={outlineColor} strokeWidth="1" />
            )}
          </g>
        </svg>
      </div>
    );
  }

  // ROVI: Chubby, calmer, slightly pear-shaped teal & indigo bookish mascot with cozy lab scarf & round glasses
  return (
    <div
      key={expression}
      className={`${dimensions} shrink-0 relative rq-anim-hop-in`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
        <circle cx="60" cy="62" r="52" fill="#D8EFE6" opacity="0.55" />

        {/* Chubby body & tiny scarf */}
        <g className="rq-anim-breathe">
          {/* Stubby arms */}
          <ellipse cx="32" cy="95" rx="9.5" ry="7" transform="rotate(20 32 95)" fill="#FFF9EE" stroke={outlineColor} strokeWidth="1.8" />
          <g className={waving ? 'rq-anim-wave' : ''}>
            <ellipse
              cx="88"
              cy={waving ? 80 : 95}
              rx="9.5"
              ry="7"
              transform={waving ? 'rotate(-34 88 80)' : 'rotate(-20 88 95)'}
              fill="#FFF9EE"
              stroke={outlineColor}
              strokeWidth="1.8"
            />
          </g>
          {/* Cozy lab smock */}
          <path
            d="M32 110 Q32 78 60 78 Q88 78 88 110 Z"
            fill="#FFF9EE"
            stroke={outlineColor}
            strokeWidth="2"
          />
          {/* Teal scarf */}
          <path d="M44 79 Q60 88 76 79 L72 91 Q60 95 48 91 Z" fill="#3F8286" stroke={outlineColor} strokeWidth="1.6" />
          <rect x="61" y="88" width="9" height="16" rx="4" fill="#4C969A" stroke={outlineColor} strokeWidth="1.5" />
        </g>

        {/* Big round head */}
        <g
          style={{
            transform: headTilt,
            transformOrigin: '60px 58px',
            transition: 'transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          {/* Soft dark indigo rounded hair tufts */}
          <circle cx="33" cy="49" r="9" fill="#494B72" stroke={hairOutline} strokeWidth="1.6" />
          <circle cx="87" cy="49" r="9" fill="#494B72" stroke={hairOutline} strokeWidth="1.6" />

          <ellipse cx="60" cy="52" rx="29" ry="25" fill="#F9DEC9" stroke={outlineColor} strokeWidth="2" />

          {/* Soft rosy cheeks */}
          <ellipse cx="39" cy="59" rx="4.5" ry="2.8" fill="#EE8270" opacity="0.4" />
          <ellipse cx="81" cy="59" rx="4.5" ry="2.8" fill="#EE8270" opacity="0.4" />

          {/* Expressive brows */}
          <path
            d="M41 41 Q46 39.5 51 41"
            fill="none"
            stroke={hairOutline}
            strokeWidth="1.8"
            strokeLinecap="round"
            transform={`translate(0, ${browLift})`}
          />
          <path
            d="M69 41 Q74 39.5 79 41"
            fill="none"
            stroke={hairOutline}
            strokeWidth="1.8"
            strokeLinecap="round"
            transform={`translate(0, ${browLift})`}
          />

          {renderEyes()}

          {/* Round cozy brass glasses */}
          <g fill="none" stroke="#9B6F32" strokeWidth="1.9">
            <circle cx="46" cy="52" r="9.2" fill="rgba(255,255,255,0.14)" />
            <circle cx="74" cy="52" r="9.2" fill="rgba(255,255,255,0.14)" />
            <path d="M55.2 51.5 Q60 49.5 64.8 51.5" />
          </g>

          {renderMouth()}

          {/* Soft tousled indigo hair */}
          <path
            d="M31 48 Q33 21 60 21 Q87 21 89 48 Q79 34 67 38 Q59 29 50 38 Q39 34 31 48 Z"
            fill="#494B72"
            stroke={hairOutline}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {expression === 'proud' && (
            <path d="M26 24 L28 29 L33 31 L28 33 L26 38 L24 33 L19 31 L24 29 Z" fill="#FBE192" stroke={outlineColor} strokeWidth="1" />
          )}
        </g>
      </svg>
    </div>
  );
};
