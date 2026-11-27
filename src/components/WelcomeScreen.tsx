import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Nova } from './Nova'

const SESSION_KEY = 'resistomeview.welcome-seen.v1'
const DURATION_MS = 3600
const STATIC_DURATION_MS = 1200
const EXIT_MS = 260

/** Shown once per browser session. Session storage, so a reload of the app does not repeat it. */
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
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

interface WelcomeScreenProps {
  onDone: () => void
}

/**
 * Introductory welcome screen. It overlays the already mounted application, so it never
 * gates authentication, guest access, session restoration, or workspace loading.
 */
export function WelcomeScreen({ onDone }: WelcomeScreenProps) {
  const reduced = prefersReducedMotion()
  const animate = !reduced
  const duration = animate ? DURATION_MS : STATIC_DURATION_MS
  const [exiting, setExiting] = useState(false)
  const [settled, setSettled] = useState(false)
  const skipRef = useRef<HTMLButtonElement>(null)
  const doneRef = useRef(false)
  const onDoneRef = useRef(onDone)

  useEffect(() => { onDoneRef.current = onDone }, [onDone])

  // finish has to stay referentially stable. The parent recreates onDone on every render,
  // and a changing callback would restart the closing timer below each time, leaving the
  // intro on screen long after its 3.6 seconds.
  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    markSeen()
    if (!animate) {
      onDoneRef.current()
      return
    }
    setExiting(true)
    window.setTimeout(() => onDoneRef.current(), EXIT_MS)
  }, [animate])

  useEffect(() => {
    const timer = window.setTimeout(finish, duration)
    return () => window.clearTimeout(timer)
  }, [duration, finish])

  // Nova greets, then settles into a calm idle float for the rest of the sequence.
  useEffect(() => {
    if (!animate) return
    const timer = window.setTimeout(() => setSettled(true), 1700)
    return () => window.clearTimeout(timer)
  }, [animate])

  useEffect(() => {
    skipRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finish()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [finish])

  const rise = (delay: number) => (animate ? { className: 'welcome-rise', style: { animationDelay: `${delay}ms` } } : {})

  if (typeof document === 'undefined') return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to ResistomeView"
      className={`welcome-overlay ${exiting ? 'welcome-exit' : ''}`}
      onClick={finish}
    >
      <div className="welcome-veil" aria-hidden="true" />

      <div className={animate ? 'welcome-emerge' : undefined} aria-hidden="true">
        <Nova state={settled ? 'idle' : 'greeting'} size={132} animate={animate} />
      </div>

      <h1 {...rise(1150)} className="text-2xl font-semibold uppercase tracking-[0.3em] text-[#172B3A] sm:text-3xl">ResistomeView</h1>
      <p {...rise(1750)} className="max-w-md text-xs font-medium leading-6 text-[#0F766E] sm:text-sm">One Health AMR &amp; Molecular Mechanism Explorer</p>
      <p {...rise(2250)} className="max-w-sm text-sm font-medium italic leading-6 text-[#172B3A] sm:text-base">Curiosity connects the smallest things to the biggest questions.</p>
      <p {...rise(2650)} className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#64748B]">RESISTOMEVIEW</p>

      <div className="mt-2 h-[3px] w-40 overflow-hidden rounded-full bg-[#DDF4EF]" role="progressbar" aria-label="Opening ResistomeView" aria-valuemin={0} aria-valuemax={100} aria-valuetext="Opening">
        <div className={`h-[3px] w-full rounded-full bg-[#0F766E] ${animate ? 'welcome-progress' : ''}`} style={animate ? { animationDuration: `${duration}ms` } : undefined} />
      </div>

      <button
        ref={skipRef}
        type="button"
        onClick={(event) => { event.stopPropagation(); finish() }}
        className="absolute bottom-6 right-6 rounded-lg border border-[#0F766E]/25 bg-white/80 px-3.5 py-2 text-[11px] font-semibold text-[#0F766E] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
      >
        Skip intro
      </button>
    </div>,
    document.body,
  )
}
