import type { RoviState } from './Rovi'

export type NovaState =
  | 'idle'
  | 'greeting'
  | 'looking'
  | 'pointing'
  | 'guiding'
  | 'explaining'
  | 'celebrating'
  | 'resting'
  | 'transitioning'

export const novaStateLabels: Record<NovaState, string> = {
  idle: 'Nova floats quietly nearby.',
  greeting: 'Nova welcomes you to ResistomeView.',
  looking: 'Nova is looking around this screen.',
  pointing: 'Nova is pointing at the highlighted area.',
  guiding: 'Nova is leading you to the next part of the tour.',
  explaining: 'Nova is explaining what you are seeing.',
  celebrating: 'Nova marks the step you just completed.',
  resting: 'Nova is resting. The tour can be resumed at any time.',
  transitioning: 'Nova is moving to the next part of the application.',
}

/**
 * Existing tour steps describe motion with the ROVI state vocabulary. NOVA presents
 * the same intent with its own states so demo tours need no duplicated step data.
 */
export const roviStateToNova: Record<RoviState, NovaState> = {
  idle: 'idle',
  greeting: 'greeting',
  walking: 'transitioning',
  pointing: 'pointing',
  explaining: 'explaining',
  observing: 'looking',
  celebrating: 'celebrating',
  thinking: 'guiding',
  resting: 'resting',
}

const TEAL = '#0F766E'
const AQUA = '#DDF4EF'
const AMBER = '#E5A84B'
const NAVY = '#172B3A'

interface NovaProps {
  state?: NovaState
  size?: number
  animate?: boolean
  className?: string
}

function Filaments({ state, animate }: { state: NovaState; animate: boolean }) {
  const spread = state === 'celebrating' || state === 'greeting' ? 1.12 : state === 'resting' ? 0.86 : 1
  return (
    <g stroke={TEAL} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".55" transform={`translate(60 70) scale(${spread}) translate(-60 -70)`}>
      <path d="M22 58c-9-4-14-11-15-19" className={animate ? 'nova-wave' : undefined} />
      <path d="M20 78c-10 0-17 4-21 11" className={animate ? 'nova-wave nova-wave-2' : undefined} />
      <path d="M98 58c9-4 14-11 15-19" className={animate ? 'nova-wave nova-wave-3' : undefined} />
      <path d="M100 78c10 0 17 4 21 11" className={animate ? 'nova-wave nova-wave-2' : undefined} />
      <path d="M40 104c-4 8-3 15 2 21" className={animate ? 'nova-wave nova-wave-3' : undefined} />
      <path d="M80 104c4 8 3 15-2 21" className={animate ? 'nova-wave' : undefined} />
    </g>
  )
}

function Eyes({ state }: { state: NovaState }) {
  const closed = state === 'resting'
  const shift = state === 'looking' ? 3.4 : state === 'pointing' ? 2.2 : 0
  const ry = closed ? 1.1 : state === 'explaining' ? 4.6 : 4
  return (
    <g>
      <ellipse cx={50 + shift} cy="60" rx="3.4" ry={ry} fill={NAVY} opacity=".82" />
      <ellipse cx={70 + shift} cy="60" rx="3.4" ry={ry} fill={NAVY} opacity=".82" />
      {!closed && <circle cx={51.2 + shift} cy="58.4" r="1" fill={AQUA} opacity=".9" />}
      {!closed && <circle cx={71.2 + shift} cy="58.4" r="1" fill={AQUA} opacity=".9" />}
    </g>
  )
}

/**
 * NOVA: the organic microscopic explorer that leads the welcome screen and Demo Mode.
 * Deliberately not a robot, so it stays visually distinct from ROVI the robot helper.
 */
export function Nova({ state = 'idle', size = 120, animate = true, className = '' }: NovaProps) {
  const height = size * 1.25
  const corePulse = animate && (state === 'celebrating' || state === 'explaining' || state === 'greeting')
  const drifting = animate && (state === 'transitioning' || state === 'guiding')
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 120 150"
      className={className}
      role="img"
      aria-label={novaStateLabels[state]}
      focusable="false"
    >
      <defs>
        <radialGradient id="nova-body" cx="42%" cy="34%" r="72%">
          <stop offset="0%" stopColor={AQUA} stopOpacity=".95" />
          <stop offset="58%" stopColor="#7FD1C7" stopOpacity=".78" />
          <stop offset="100%" stopColor={TEAL} stopOpacity=".62" />
        </radialGradient>
        <radialGradient id="nova-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FBE3B4" />
          <stop offset="60%" stopColor={AMBER} stopOpacity=".9" />
          <stop offset="100%" stopColor={AMBER} stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="60" cy="141" rx="24" ry="4" fill={NAVY} opacity=".1" />

      <g className={animate ? (drifting ? 'nova-glide' : 'nova-float') : undefined}>
        <Filaments state={state} animate={animate} />

        <ellipse cx="60" cy="70" rx="41" ry="38" fill="url(#nova-body)" />
        <ellipse cx="60" cy="70" rx="41" ry="38" fill="none" stroke={TEAL} strokeWidth="1.6" opacity=".45" />
        <ellipse cx="47" cy="53" rx="14" ry="8" fill="#FFFFFF" opacity=".38" transform="rotate(-24 47 53)" />

        <circle cx="60" cy="76" r="19" fill="url(#nova-core)" opacity={corePulse ? '.95' : '.7'} className={corePulse ? 'nova-pulse' : undefined} />
        <circle cx="60" cy="76" r="7" fill={AMBER} opacity=".85" />

        <Eyes state={state} />

        {state === 'pointing' && (
          <path d="M99 74c8 1 14 4 18 9" stroke={TEAL} strokeWidth="3" strokeLinecap="round" fill="none" opacity=".8" />
        )}
        {state === 'pointing' && <circle cx="118" cy="84" r="3.4" fill={AMBER} />}

        {state === 'celebrating' && (
          <g fill={AMBER} opacity=".85">
            <circle cx="30" cy="40" r="2.6" className={animate ? 'nova-spark' : undefined} />
            <circle cx="92" cy="34" r="2.2" className={animate ? 'nova-spark nova-spark-2' : undefined} />
            <circle cx="104" cy="98" r="2.4" className={animate ? 'nova-spark nova-spark-3' : undefined} />
          </g>
        )}
      </g>
    </svg>
  )
}
