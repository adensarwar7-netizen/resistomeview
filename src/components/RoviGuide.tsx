import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useLocation, useNavigate } from 'react-router-dom'
import { BellOff, ChevronLeft, ChevronRight, Pause, Play, RotateCcw, SkipForward, X } from 'lucide-react'
import { Rovi } from './Rovi'
import { Nova, roviStateToNova } from './Nova'
import {
  canAutoAdvanceGuidanceStep,
  guidanceHold,
  guidanceKeyboardAction,
  guidanceTargetElement,
  guidanceTransition,
  isInteractiveGuidanceTarget,
  tourById,
  tourForPathname,
  type GuidanceTour,
} from '../lib/guidance'
import { useExperience } from '../context/useExperience'
import { useLanguage } from '../i18n/LanguageContext'

interface GuidanceContextValue {
  /** Tour available for the current route, whether or not it is running. */
  offered: GuidanceTour | null
  active: GuidanceTour | null
  stepIndex: number
  stepCount: number
  guidanceEnabled: boolean
  paused: boolean
  start: (tourId?: string) => void
  next: () => void
  previous: () => void
  pause: () => void
  resume: () => void
  replay: () => void
  skip: () => void
  close: () => void
  disable: () => void
}

const GuidanceContext = createContext<GuidanceContextValue | null>(null)

const MARGIN = 12
const GAP = 16
const CHARACTER_WIDTH = 78

interface Placement {
  top: number
  left: number
}

export function GuidanceProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { guidanceEnabled, setGuidanceEnabled, animate } = useExperience()
  const { s, t, isUrdu, language } = useLanguage()
  const [tourId, setTourId] = useState<string | null>(null)
  const [stepIndex, setStepIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [rect, setRect] = useState<DOMRect | null>(null)
  const [hidden, setHidden] = useState(() => typeof document !== 'undefined' && document.hidden)
  const [bubble, setBubble] = useState({ width: 330, height: 170 })
  const [viewport, setViewport] = useState(() => ({
    width: typeof window === 'undefined' ? 1280 : window.innerWidth,
    height: typeof window === 'undefined' ? 800 : window.innerHeight,
  }))
  const bubbleRef = useRef<HTMLDivElement>(null)
  const frame = useRef<number | null>(null)

  // Both tours and steps are resolved in the active language, so switching languages mid-tour
  // re-narrates the step the visitor is on instead of ending the tour. Only prose is overlaid:
  // targets, routes, actions and character states still come from the English record.
  const active = useMemo(() => (tourId ? tourById(tourId, language) ?? null : null), [tourId, language])
  const offered = useMemo(() => tourForPathname(location.pathname, language), [location.pathname, language])
  const step = active?.steps[stepIndex]
  const stepCount = active?.steps.length ?? 0

  const close = useCallback(() => {
    setTourId(null)
    setStepIndex(0)
    setRect(null)
    setPaused(false)
  }, [])

  // Leaving the route a tour belongs to ends that tour rather than trapping the visitor.
  // A multi-route demo tour is meant to travel, so it is exempt.
  useEffect(() => {
    if (active && !active.multiRoute && !location.pathname.startsWith(active.route)) close()
  }, [active, location.pathname, close])

  const start = useCallback((id?: string) => {
    const tour = id ? tourById(id, language) : tourForPathname(location.pathname, language)
    if (!tour || tour.steps.length === 0) return
    setTourId(tour.id)
    setStepIndex(0)
    setPaused(false)
  }, [location.pathname, language])

  // A multi-route tour walks through the real application: reaching a step that belongs
  // to another screen navigates there, so what gets highlighted is the genuine component.
  useEffect(() => {
    if (!active?.multiRoute || !step?.route || paused) return
    if (location.pathname === step.route) return
    navigate(step.route)
  }, [active, step, paused, location.pathname, navigate])

  const advance = useCallback((intent: 'next' | 'previous' | 'skip') => {
    if (!active) return
    const transition = guidanceTransition(active.steps, stepIndex, intent)
    if (transition.action?.type === 'navigate' && transition.action.to) navigate(transition.action.to)
    else if (transition.action?.type === 'signal') window.dispatchEvent(new CustomEvent(transition.action.name, { detail: transition.action.detail }))
    if (transition.index === null) close()
    else setStepIndex(transition.index)
  }, [active, stepIndex, close, navigate])

  const measure = useCallback(() => {
    if (!step) {
      setRect(null)
      return
    }
    const element = guidanceTargetElement(step.target)
    setRect(element ? element.getBoundingClientRect() : null)
  }, [step])

  // Re-measure while scrolling or resizing, throttled to one frame.
  useEffect(() => {
    if (!active) return
    const onScroll = () => {
      if (frame.current !== null) return
      frame.current = window.requestAnimationFrame(() => {
        frame.current = null
        measure()
      })
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame.current !== null) window.cancelAnimationFrame(frame.current)
      frame.current = null
    }
  }, [active, measure])

  useEffect(() => {
    const onResize = () => setViewport({ width: window.innerWidth, height: window.innerHeight })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // A backgrounded tab stops counting steps, so a timed run never spends its beats unseen.
  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // Bring the explained element into view so the bubble has a clear side to sit on,
  // then settle the measurement. Decided in one pass: a partially visible element
  // looks like it has room below when it does not.
  useEffect(() => {
    if (!step || paused) return
    const element = guidanceTargetElement(step.target)
    if (element) {
      const box = element.getBoundingClientRect()
      const height = window.innerHeight
      const needed = bubble.height + GAP + MARGIN
      const visible = box.top >= 76 && box.bottom <= height - 48
      if (!(visible && (height - box.bottom >= needed || box.top - 76 >= needed))) {
        const underHeader = 84 + box.height + GAP + bubble.height <= height - MARGIN
        const wanted = underHeader ? 84 : Math.max(84, (height - box.height) / 2)
        const delta = box.top - wanted
        if (Math.abs(delta) > 4) window.scrollBy({ top: delta, behavior: animate ? 'smooth' : 'auto' })
      }
    }
    const timer = window.setTimeout(measure, animate ? 400 : 80)
    return () => window.clearTimeout(timer)
  }, [step, measure, animate, paused, location.pathname, bubble.height])

  // Missing informational targets can be skipped, but an action step stays incomplete
  // until the visitor explicitly chooses Next or Skip. One second is long enough for a lazily
  // loaded screen to mount, and short enough that a mistyped target never traps the tour.
  useEffect(() => {
    if (!active || !step || !step.target || paused || !canAutoAdvanceGuidanceStep(step)) return
    if (guidanceTargetElement(step.target)) return
    const timer = window.setTimeout(() => {
      if (guidanceTargetElement(step.target)) {
        measure()
        return
      }
      advance('skip')
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [active, step, paused, measure, advance])

  // A timed tour keeps moving without clicks. Pausing clears this timer, and so does every
  // transition, because `step`, `paused` and the tour itself change identity first.
  useEffect(() => {
    const hold = guidanceHold(active, step)
    if (hold === null || paused || hidden) return
    const timer = window.setTimeout(() => advance('next'), hold)
    return () => window.clearTimeout(timer)
  }, [active, step, paused, hidden, advance])

  useEffect(() => {
    if (!bubbleRef.current) return
    const box = bubbleRef.current.getBoundingClientRect()
    if (Math.abs(box.width - bubble.width) > 2 || Math.abs(box.height - bubble.height) > 2) {
      setBubble({ width: box.width, height: box.height })
    }
  })

  useEffect(() => {
    if (!active) return
    const onKeyDown = (event: KeyboardEvent) => {
      const command = guidanceKeyboardAction(event.key, isUrdu, paused)
      if (!command || (command !== 'close' && isInteractiveGuidanceTarget(event.target))) return
      event.preventDefault()
      event.stopPropagation()
      if (command === 'close') close()
      else advance(command)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [active, close, advance, isUrdu, paused])

  const value = useMemo<GuidanceContextValue>(() => ({
    offered,
    active,
    stepIndex,
    stepCount,
    guidanceEnabled,
    paused,
    start,
    next: () => advance('next'),
    previous: () => advance('previous'),
    pause: () => setPaused(true),
    resume: () => setPaused(false),
    replay: () => {
      if (active) start(active.id)
    },
    skip: close,
    close,
    disable: () => {
      setGuidanceEnabled(false)
      close()
    },
  }), [offered, active, stepIndex, stepCount, guidanceEnabled, paused, start, advance, close, setGuidanceEnabled])

  const character = active?.character ?? 'rovi'
  const guideName = character === 'nova' ? s.tours.nova : s.tours.rovi
  const nextStep = active?.steps[stepIndex + 1]
  const sideBySide = viewport.width >= 900
  const wide = sideBySide ? CHARACTER_WIDTH + 14 : 0

  // Everything below is placed in physical viewport pixels because it is derived from
  // `getBoundingClientRect()` of the `[data-rovi]` target, which is physical geometry in both
  // directions. The candidate sides are already symmetric (below, above, right, left), so Urdu
  // picks the same free side English would. Only the bubble's own inner spacing uses logical
  // utilities; mirroring this arithmetic would detach the ring from the element it highlights.
  let top = viewport.height - bubble.height - MARGIN
  let left = Math.max(MARGIN, (viewport.width - bubble.width) / 2)
  let charTop = top - 12
  let charLeft = left - wide
  let mirror = false

  if (rect && active) {
    const clampTop = (value: number) => Math.min(Math.max(MARGIN, value), Math.max(MARGIN, viewport.height - bubble.height - MARGIN))
    const clampLeft = (value: number) => Math.min(Math.max(MARGIN, value), Math.max(MARGIN, viewport.width - bubble.width - MARGIN))
    const roomOnLeft = rect.left - wide - MARGIN > 0
    if (rect.height > viewport.height) {
      // A section taller than the screen has no clear side, so keep its heading in
      // view and let the bubble cover the lower part instead.
      top = viewport.height - bubble.height - MARGIN
      left = clampLeft(rect.left)
    } else {
      const fits = (candidate: Placement) => candidate.top >= MARGIN && candidate.left >= MARGIN
        && candidate.top + bubble.height <= viewport.height - MARGIN
        && candidate.left + bubble.width <= viewport.width - MARGIN
      const coveredArea = (candidate: Placement) => {
        const x = Math.max(0, Math.min(candidate.left + bubble.width, rect.right) - Math.max(candidate.left, rect.left))
        const y = Math.max(0, Math.min(candidate.top + bubble.height, rect.bottom) - Math.max(candidate.top, rect.top))
        return x * y
      }
      // The bubble must never hide the element it explains. When the viewport is too
      // small for any clear placement, fall back to whichever one covers the least.
      const candidates: Placement[] = [
        { top: rect.bottom + GAP, left: clampLeft(rect.left) },
        { top: rect.top - GAP - bubble.height, left: clampLeft(rect.left) },
        { top: clampTop(rect.top), left: rect.right + GAP },
        { top: clampTop(rect.top), left: rect.left - GAP - bubble.width },
      ]
      const placed = candidates.find(fits)
        ?? candidates
          .map((candidate) => ({ top: clampTop(candidate.top), left: clampLeft(candidate.left) }))
          .reduce((best, candidate) => (coveredArea(candidate) < coveredArea(best) ? candidate : best))
      top = clampTop(placed.top)
      left = clampLeft(placed.left)
    }
    mirror = !roomOnLeft
    charLeft = roomOnLeft ? rect.left - wide : Math.min(rect.right + 10, viewport.width - CHARACTER_WIDTH - MARGIN)
    charTop = Math.min(Math.max(MARGIN, rect.top + rect.height / 2 - (CHARACTER_WIDTH * 1.25) / 2), viewport.height - CHARACTER_WIDTH * 1.25 - MARGIN)
  }

  // A section taller than the viewport gets a ring around its visible portion only.
  const ringTop = rect ? Math.max(rect.top, 0) : 0
  const ringBottom = rect ? Math.min(rect.bottom, viewport.height) : 0
  const ring = rect && rect.width > 0 && ringBottom > ringTop
    ? { top: ringTop - 6, left: rect.left - 6, width: rect.width + 12, height: ringBottom - ringTop + 12 }
    : null

  return (
    <GuidanceContext.Provider value={value}>
      {children}
      {active && step && paused && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-x-0 bottom-4 z-[71] flex justify-center px-3">
          <div role="dialog" aria-label={t(s.tours.pausedLabel, { guide: guideName })} className="rovi-bubble flex items-center gap-3 py-2.5 ps-3 pe-2">
            {character === 'nova'
              ? <Nova state="resting" size={30} animate={false} />
              : <Rovi state="resting" size={30} animate={false} />}
            <span className="text-[11px] font-semibold text-[#16324F]">{t(s.tour.paused, { current: stepIndex + 1, total: stepCount })}</span>
            <button type="button" onClick={() => setPaused(false)} className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#0F766E] px-3 text-[11px] font-semibold text-white transition hover:bg-[#0d6560]">
              <Play size={12} /> {s.tour.resume}
            </button>
            <button type="button" onClick={close} className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-[11px] font-semibold text-slate-500 transition hover:text-[#16324F]">
              <X size={12} className="rtl:-scale-x-100" /> {s.tour.exit}
            </button>
          </div>
        </div>,
        document.body,
      )}
      {active && step && !paused && typeof document !== 'undefined' && createPortal(
        <div className="rovi-layer" aria-hidden={false}>
          {ring && <div aria-hidden="true" className="rovi-highlight" style={ring} />}
          {sideBySide && (
            <div aria-hidden="true" className="pointer-events-none fixed z-[70]" style={{ top: charTop, left: charLeft, transform: mirror ? 'scaleX(-1)' : undefined }}>
              {character === 'nova'
                ? <Nova state={roviStateToNova[step.rovi]} size={CHARACTER_WIDTH} animate={animate} />
                : <Rovi state={step.rovi} size={CHARACTER_WIDTH} animate={animate} />}
            </div>
          )}
          <div
            ref={bubbleRef}
            role="dialog"
            aria-label={t(s.tours.dialogLabel, { guide: guideName, tour: active.title })}
            tabIndex={-1}
            className="rovi-bubble fixed z-[71]"
            style={{ top, left, width: 330, maxWidth: `calc(100vw - ${MARGIN * 2}px)` }}
          >
            <div
              role="progressbar"
              aria-label={s.tour.progress}
              aria-valuemin={1}
              aria-valuemax={stepCount}
              aria-valuenow={stepIndex + 1}
              aria-valuetext={t(s.tour.stepOf, { current: stepIndex + 1, total: stepCount })}
              className="mb-2.5 h-1 overflow-hidden rounded-full bg-slate-100"
            >
              <div className="h-1 rounded-full bg-[#0F766E] transition-[width] duration-300" style={{ width: `${(stepIndex + 1) / stepCount * 100}%` }} />
            </div>
            <div className="flex items-start gap-3">
              {!sideBySide && (character === 'nova'
                ? <Nova state={roviStateToNova[step.rovi]} size={40} animate={animate} className="shrink-0" />
                : <Rovi state={step.rovi} size={40} animate={animate} className="shrink-0" />)}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6686A5] ${isUrdu ? '!tracking-normal' : ''}`}>{t(s.tours.guideStep, { guide: guideName, step: t(s.tour.stepOf, { current: stepIndex + 1, total: stepCount }) })}</span>
                  <button type="button" onClick={close} className="ms-auto inline-flex h-6 w-6 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-[#16324F]" aria-label={s.tour.closeGuidance}>
                    <X size={14} className="rtl:-scale-x-100" />
                  </button>
                </div>
                {/* The live region itself stays mounted so a step change is still announced; only
                    the line inside it is replaced, which is what restarts the entrance. */}
                <div role="status" aria-live="polite">
                  <p key={step.id} className={`mt-1.5 text-xs font-medium leading-5 text-[#16324F]${animate ? ' rovi-step-in' : ''}`}>{step.instruction}</p>
                </div>
                {step.detail && <p className="mt-1.5 text-[11px] leading-5 text-slate-500">{step.detail}</p>}
                {nextStep && (
                  <p className="mt-1.5 text-[10px] leading-4 text-slate-400">
                    {t(s.learn.nextLabel, { label: nextStep.instruction.length > 72 ? `${nextStep.instruction.slice(0, 72).trimEnd()}...` : nextStep.instruction })}
                  </p>
                )}
                <p className="mt-1.5 text-[10px] leading-4 text-slate-400">{s.tour.keyboardHint}</p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
              <button type="button" onClick={() => advance('previous')} disabled={stepIndex === 0} className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-[11px] font-semibold text-slate-600 transition hover:border-[#138A83]/40 disabled:opacity-40">
                <ChevronLeft size={13} className="rtl:-scale-x-100" /> {s.tour.previous}
              </button>
              <button type="button" onClick={() => advance('next')} className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#138A83] px-3 text-[11px] font-semibold text-white transition hover:bg-[#0F746E]">
                {step.nextLabel ?? s.tour.next} <ChevronRight size={13} className="rtl:-scale-x-100" />
              </button>
              <button type="button" onClick={() => setPaused(true)} aria-label={s.tours.pauseTour} title={s.tours.pauseTour} className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-[#138A83]/40 hover:text-[#16324F]">
                <Pause size={13} />
              </button>
              <button type="button" onClick={() => advance('skip')} className="ms-auto inline-flex h-6 items-center gap-1 text-[10px] font-semibold text-slate-400 transition hover:text-[#16324F]">
                <SkipForward size={11} className="rtl:-scale-x-100" /> {s.tour.skipStep}
              </button>
              <button type="button" onClick={() => start(active.id)} aria-label={s.tour.replay} title={s.tour.replay} className="inline-flex h-6 w-6 items-center justify-center text-slate-400 transition hover:text-[#16324F]">
                <RotateCcw size={12} className="rtl:-scale-x-100" />
              </button>
              <button type="button" onClick={close} className="inline-flex h-6 items-center text-[10px] font-semibold text-slate-400 transition hover:text-[#C94C4C]">
                {s.tour.exit}
              </button>
              {character === 'rovi' && (
                <button type="button" onClick={() => { setGuidanceEnabled(false); close() }} aria-label={s.sidebar.disableGuidance} title={s.sidebar.disableGuidance} className="inline-flex h-6 w-6 items-center justify-center text-slate-400 transition hover:text-[#C94C4C] sm:w-auto sm:gap-1 sm:px-1">
                  <BellOff size={11} /> <span className="hidden text-[10px] font-semibold sm:inline">{s.sidebar.disableGuidance}</span>
                </button>
              )}
            </div>
            {character === 'nova' && (
              <p className="mt-2 text-[10px] leading-4 text-[#6686A5]">{s.tour.novaIsHere}</p>
            )}
            {active.demo && stepIndex === stepCount - 1 && (
              <p className="mt-1.5 text-[10px] leading-4 text-[#6686A5]">{s.footer.credit}</p>
            )}
          </div>
        </div>,
        document.body,
      )}
    </GuidanceContext.Provider>
  )
}

export function useGuidance() {
  const context = useContext(GuidanceContext)
  if (!context) throw new Error('useGuidance must be used inside GuidanceProvider')
  return context
}

/** Compact control that starts the tour for the current screen. */
export function GuideMeButton({ label, className = '' }: { label?: string; className?: string }) {
  const { s } = useLanguage()
  const { offered, start, guidanceEnabled, active } = useGuidance()
  // ROVI steps aside while NOVA is leading a demo tour, so the two never talk at once.
  if (!guidanceEnabled || !offered || active?.character === 'nova') return null
  return (
    <button
      type="button"
      data-rovi="app-guidance"
      onClick={() => start(offered.id)}
      className={`inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50/70 px-3 py-2 text-xs font-semibold text-[#0F6F69] transition hover:bg-teal-50 ${className}`}
    >
      <Rovi state="greeting" size={18} animate={false} /> {label ?? s.tour.guideMe}
    </button>
  )
}
