import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { LanguagePicker } from './LanguagePicker'
import { Nova, type NovaState } from './Nova'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../i18n/LanguageContext'
import type { Dictionary } from '../i18n/en'

const SESSION_KEY = 'resistomeview.welcome-seen.v1'
const EXIT_MS = 260
const HANDOFF_MS = 820

export const WELCOME_REPLAY_EVENT = 'rvw:welcome-replay'

/** Replays the introductory welcome screen from anywhere in the application. */
export function replayWelcome() {
  window.dispatchEvent(new CustomEvent(WELCOME_REPLAY_EVENT))
}

/** Shown once per browser session, and only for as long as the visitor wants it. */
export function welcomeSeen(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    // Storage blocked: treat it as seen rather than trap the visitor on an overlay.
    return true
  }
}

function markSeen() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, '1')
  } catch {
    // Nothing to do: the screen simply appears again next load.
  }
}

function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    || document.documentElement.dataset.motion === 'off'
}

/**
 * The four pillars the product is built on. Each one names a screen that already exists, so
 * every door is a real destination rather than a decorative choice.
 */
const DOORS: { key: 'understand' | 'explore' | 'connect' | 'investigate'; to: string; screen: (s: Dictionary) => string; nova: NovaState }[] = [
  { key: 'understand', to: '/mechanisms', screen: (s) => s.nav.mechanisms, nova: 'explaining' },
  { key: 'explore', to: '/explorer', screen: (s) => s.nav.amrExplorer, nova: 'looking' },
  { key: 'connect', to: '/one-health', screen: (s) => s.nav.oneHealth, nova: 'guiding' },
  { key: 'investigate', to: '/investigation', screen: (s) => s.nav.investigation, nova: 'pointing' },
]

interface WelcomeScreenProps {
  onDone: () => void
}

/**
 * Introductory brand experience. Nothing advances on a timer: the visitor picks the door they
 * came for, and the choice is carried into sign-in as the post-login destination. It overlays
 * the already mounted application, so it never gates authentication or session restoration.
 */
export function WelcomeScreen({ onDone }: WelcomeScreenProps) {
  const { s, t } = useLanguage()
  const { user } = useAuth()
  const navigate = useNavigate()
  const reduced = prefersReducedMotion()
  const animate = !reduced
  const [chosen, setChosen] = useState<string | null>(null)
  const [peeked, setPeeked] = useState<string | null>(null)
  const [exiting, setExiting] = useState(false)
  const [handing, setHanding] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const doneRef = useRef(false)
  const timerRef = useRef<number | null>(null)
  const onDoneRef = useRef(onDone)

  useEffect(() => { onDoneRef.current = onDone }, [onDone])

  // The handoff timer outlives this component: navigating unmounts nothing, but a fast double click
  // or a route change away from the intro must not leave a callback pending.
  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
  }, [])

  const door = DOORS.find((item) => item.key === (peeked ?? chosen)) ?? null

  // close stays referentially stable: the parent recreates onDone on every render, and a
  // changing callback would re-run the exit effects below.
  const close = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    markSeen()
    if (!animate) {
      onDoneRef.current()
      return
    }
    setExiting(true)
    timerRef.current = window.setTimeout(() => onDoneRef.current(), EXIT_MS)
  }, [animate])

  const enter = useCallback((to: string) => {
    if (doneRef.current) return
    doneRef.current = true
    markSeen()
    if (!animate) {
      navigate(to)
      onDoneRef.current()
      return
    }
    setExiting(to !== '/login')
    setHanding(to === '/login')
    // Sign-in changes route underneath the still-visible intro, so Nova can glide into the corner
    // while the card rises to meet it. One motion, not a fade followed by a mount.
    navigate(to)
    timerRef.current = window.setTimeout(() => onDoneRef.current(), to === '/login' ? HANDOFF_MS : EXIT_MS)
  }, [animate, navigate])

  useEffect(() => {
    dialogRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      // Keep the keyboard inside the overlay instead of letting Tab reach the app behind it.
      const items = dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled])')
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [close])

  if (typeof document === 'undefined') return null

  /* A JSX attribute written after a spread wins outright, so the animation class belongs to each
     element's own className and the helper carries only the delay. */
  const riseClass = animate ? ' welcome-rise' : ''
  const rise = (delay: number) => (animate ? { style: { animationDelay: `${delay}ms` } } : {})
  const target = door ? t(s.welcome.openLabel, { screen: door.screen(s) }) : s.welcome.getStarted

  return createPortal(
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
      className={`welcome-overlay ${exiting ? 'welcome-exit' : ''} ${handing ? 'welcome-handoff' : ''}`}
    >
      <div className="welcome-topbar relative z-20 flex w-full items-start justify-between gap-4">
        <LanguagePicker tone="ghost" />
        <button
          type="button"
          onClick={close}
          className="shrink-0 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-slate-500 transition hover:bg-white/70 hover:text-[#172B3A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
        >
          {s.welcome.skip}
        </button>
      </div>

      <div className="relative z-10 grid w-full max-w-5xl flex-1 items-center gap-4 py-2 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-4">
        <div className="welcome-copy order-2 text-start lg:order-1">
          <div {...rise(60)} className={`welcome-eyebrow${riseClass}`}>{s.welcome.brand}</div>
          {/* The only heading that leaves the RTL baseline: at 40px Nastaliq needs a 2x box to keep the hero clear. */}
          <h1 {...rise(130)} id="welcome-title" className={`mt-3 max-w-xl text-[26px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#172B3A] rtl:!leading-[2] rtl:tracking-normal sm:text-[40px] lg:mt-4${riseClass}`}>
            {s.welcome.statement}
          </h1>
          <p {...rise(200)} className={`mt-3 max-w-md text-balance text-sm font-medium leading-6 text-[#0F766E] lg:mt-4${riseClass}`}>{s.welcome.instruction}</p>

          <div {...rise(270)} role="group" aria-label={s.welcome.instruction} className={`mt-5 grid grid-cols-2 gap-3 lg:mt-7${riseClass}`}>
            {DOORS.map((item, index) => {
              const active = chosen === item.key
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setChosen(item.key)}
                  onMouseEnter={() => setPeeked(item.key)}
                  onMouseLeave={() => setPeeked(null)}
                  onFocus={() => setPeeked(item.key)}
                  onBlur={() => setPeeked(null)}
                  className={`welcome-door ${active ? 'welcome-door-on' : ''}`}
                >
                  <span className="welcome-door-index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="welcome-door-label">{s.welcome.pillars[item.key].label}</span>
                  <ArrowRight size={15} className="welcome-door-arrow rtl:-scale-x-100" aria-hidden="true" />
                </button>
              )
            })}
          </div>

          <div {...rise(340)} aria-live="polite" className={`mt-5 min-h-[58px] lg:mt-6${riseClass}`}>
            <p className="max-w-md text-sm leading-6 text-[#172B3A]/75">{door ? s.welcome.pillars[door.key].line : s.welcome.supporting}</p>
            {door && (
              <p className="welcome-badge">
                {t(s.welcome.opensScreen, { screen: door.screen(s) })}
              </p>
            )}
          </div>

          <div {...rise(410)} className={`mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 lg:mt-5${riseClass}`}>
            <button type="button" className="btn-primary h-12 gap-2 px-6" onClick={() => enter(door ? door.to : '/dashboard')}>
              {target}
              <ArrowRight size={17} className="rtl:-scale-x-100" aria-hidden="true" />
            </button>
            {!user && (
              <button
                type="button"
                onClick={() => enter('/login')}
                className="min-h-[44px] text-xs font-semibold text-[#16324F] underline-offset-4 transition hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                {s.welcome.alreadyHaveAccount}
              </button>
            )}
          </div>

          <p {...rise(480)} className={`mt-4 text-[11px] leading-5 text-slate-500${riseClass}`}>
            {!user && <span className="block">{s.welcome.choiceKept}</span>}
            <span className="block">{s.welcome.noAccountNote}</span>
            <span className="block text-slate-400">{s.welcome.keyboardHint}</span>
            <span className="block text-slate-400">{s.footer.credit}</span>
          </p>
        </div>

        <div className="order-1 flex justify-center lg:order-2">
          <div role="img" aria-label={s.welcome.environment} className="welcome-stage">
            <span className="welcome-glow" aria-hidden="true" />
            <div className={animate ? 'welcome-emerge' : undefined}>
              <Nova state={door ? door.nova : 'greeting'} size={244} animate={animate} />
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
