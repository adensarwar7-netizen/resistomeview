export type RoviState =
  | 'idle'
  | 'greeting'
  | 'walking'
  | 'pointing'
  | 'explaining'
  | 'observing'
  | 'celebrating'
  | 'thinking'
  | 'resting'

const NAVY = '#16324F'
const TEAL = '#138A83'
const AMBER = '#D69B36'
const BODY = '#FFFFFF'
const BODY_SHADE = '#EDF2F6'

const roviStateLabels: Record<RoviState, string> = {
  idle: 'Rovi is resting nearby, ready to help.',
  greeting: 'Rovi says hello.',
  walking: 'Rovi is moving to the next part of the activity.',
  pointing: 'Rovi is pointing at the highlighted area.',
  explaining: 'Rovi is explaining this part of the screen.',
  observing: 'Rovi is looking at the visualisation with you.',
  celebrating: 'Rovi marks the step you just finished.',
  thinking: 'Rovi is checking what is on the screen.',
  resting: 'Rovi is paused. Guidance can be restarted at any time.',
}

function Eyes({ state }: { state: RoviState }) {
  if (state === 'resting') {
    return (
      <g stroke="#8FD8D2" strokeWidth="2.6" strokeLinecap="round">
        <path d="M47 54h9" />
        <path d="M64 54h9" />
      </g>
    )
  }
  if (state === 'greeting' || state === 'celebrating') {
    return (
      <g stroke="#8FD8D2" strokeWidth="2.8" strokeLinecap="round" fill="none">
        <path d="M46.5 56c1.6-4.4 8.4-4.4 10 0" />
        <path d="M63.5 56c1.6-4.4 8.4-4.4 10 0" />
      </g>
    )
  }
  const pupilShift = state === 'observing' ? 2.4 : state === 'pointing' ? 1.6 : 0
  return (
    <g>
      <ellipse cx={51 + pupilShift} cy="54" rx="3.5" ry={state === 'thinking' ? 4.4 : 4.8} fill="#8FD8D2" />
      <ellipse cx={68 + pupilShift} cy="54" rx="3.5" ry={state === 'thinking' ? 4.4 : 4.8} fill="#8FD8D2" />
      <circle cx={52.2 + pupilShift} cy="52.4" r="1.1" fill={BODY} opacity=".85" />
      <circle cx={69.2 + pupilShift} cy="52.4" r="1.1" fill={BODY} opacity=".85" />
    </g>
  )
}

function Arms({ state }: { state: RoviState }) {
  if (state === 'pointing') {
    return (
      <g stroke={NAVY} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M88 96c8 1 14 3 18 6" />
        <path d="M32 98c-6 3-8 8-8 13" />
        <circle cx="107.5" cy="103" r="4" fill={AMBER} stroke="none" />
      </g>
    )
  }
  if (state === 'greeting') {
    return (
      <g stroke={NAVY} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M88 94c7-4 11-11 11-18" />
        <path d="M32 98c-6 3-8 8-8 13" />
        <circle cx="99" cy="75" r="4" fill={TEAL} stroke="none" />
      </g>
    )
  }
  if (state === 'celebrating') {
    return (
      <g stroke={NAVY} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M88 92c7-5 10-12 10-19" />
        <path d="M32 92c-7-5-10-12-10-19" />
      </g>
    )
  }
  if (state === 'explaining') {
    return (
      <g stroke={NAVY} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M88 96c8 3 12 8 13 14" />
        <path d="M32 96c-8 3-12 8-13 14" />
      </g>
    )
  }
  if (state === 'thinking') {
    return (
      <g stroke={NAVY} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M88 92c6-4 9-10 8-16" />
        <path d="M32 98c-6 3-8 8-8 13" />
      </g>
    )
  }
  return (
    <g stroke={NAVY} strokeWidth="4" strokeLinecap="round" fill="none">
      <path d="M88 97c6 2 9 7 9 12" />
      <path d="M32 97c-6 2-9 7-9 12" />
    </g>
  )
}

export function Rovi({
  state = 'idle',
  size = 96,
  animate = true,
  className = '',
}: {
  state?: RoviState
  size?: number
  animate?: boolean
  className?: string
}) {
  const moving = state === 'walking'
  const bobClass = animate && !moving ? 'rovi-bob' : ''
  const walkClass = animate && moving ? 'rovi-walk' : ''

  return (
    <svg
      width={size}
      height={size * 1.25}
      viewBox="0 0 120 150"
      className={`${bobClass} ${walkClass} ${className}`.trim()}
      role="img"
      aria-label={roviStateLabels[state]}
      focusable="false"
    >
      <defs>
        <radialGradient id="rovi-glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={TEAL} stopOpacity=".22" />
          <stop offset="100%" stopColor={TEAL} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rovi-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={BODY} />
          <stop offset="100%" stopColor={BODY_SHADE} />
        </linearGradient>
      </defs>

      {(state === 'explaining' || state === 'celebrating' || state === 'greeting') && (
        <circle cx="60" cy="60" r="52" fill="url(#rovi-glow)" className={animate ? 'pulse-ring' : ''} />
      )}

      <ellipse cx="60" cy="143" rx="27" ry="4.5" fill={NAVY} opacity=".12" />

      {moving && animate && (
        <g stroke={TEAL} strokeWidth="2" strokeLinecap="round" opacity=".45">
          <path d="M8 108h12" />
          <path d="M4 118h16" />
        </g>
      )}

      <g stroke={NAVY} strokeWidth="3" strokeLinecap="round">
        <path d="M60 28V16" fill="none" />
      </g>
      <circle cx="60" cy="13" r="4.5" fill={AMBER} className={state === 'thinking' && animate ? 'rovi-blink' : ''} />

      <rect x="26" y="28" width="68" height="52" rx="20" fill="url(#rovi-body)" stroke={NAVY} strokeWidth="2.6" />
      <rect x="34" y="40" width="52" height="28" rx="14" fill={NAVY} />
      <Eyes state={state} />
      <circle cx="90" cy="34" r="2.6" fill={TEAL} opacity=".8" />

      <rect x="32" y="82" width="56" height="44" rx="18" fill="url(#rovi-body)" stroke={NAVY} strokeWidth="2.6" />
      <path d="M60 92l9 5v10l-9 5-9-5V97z" fill={TEAL} opacity=".14" stroke={TEAL} strokeWidth="1.6" />
      <g stroke={TEAL} strokeWidth="1.6" strokeLinecap="round" fill="none">
        <path d="M56 98c4 1.5 4 6.5 0 8M64 98c-4 1.5-4 6.5 0 8" />
      </g>
      <circle cx="60" cy="102" r="1.5" fill={TEAL} />

      <Arms state={state} />

      <g fill={NAVY}>
        <rect x="42" y={moving && animate ? 124 : 126} width="13" height="10" rx="5" />
        <rect x="65" y={moving && animate ? 128 : 126} width="13" height="10" rx="5" />
      </g>
    </svg>
  )
}

export { roviStateLabels }
