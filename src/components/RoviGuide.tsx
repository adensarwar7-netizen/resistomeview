import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useLocation, useNavigate } from 'react-router-dom'
import { BellOff, ChevronLeft, ChevronRight, SkipForward, X } from 'lucide-react'
import { Rovi } from './Rovi'
import { tourById, tourForPathname, type GuidanceTour } from '../lib/guidance'
import { useExperience } from '../context/useExperience'

interface GuidanceContextValue {
  /** Tour available for the current route, whether or not it is running. */
  offered: GuidanceTour | null
  active: GuidanceTour | null
  stepIndex: number
  stepCount: number
  guidanceEnabled: boolean
  start: (tourId?: string) => void
  next: () => void
  previous: () => void
  skip: () => void
  close: () => void
  disable: () => void
}

const GuidanceContext = createContext<GuidanceContextValue | null>(null)

const MARGIN = 12
const GAP = 16
const ROVI_WIDTH = 78

interface Placement {
  top: number
  left: number
}

export function GuidanceProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { guidanceEnabled, setGuidanceEnabled, animate } = useExperience()
  const [tourId, setTourId] = useState<string | null>(null)
  const [stepIndex, setStepIndex] = useState(0)
  const [rect, setRect] = useState<DOMRect | null>(null)
  const [bubble, setBubble] = useState({ width: 330, height: 170 })
  const [viewport, setViewport] = useState(() => ({
    width: typeof window === 'undefined' ? 1280 : window.innerWidth,
    height: typeof window === 'undefined' ? 800 : window.innerHeight,
  }))
  const bubbleRef = useRef<HTMLDivElement>(null)
  const frame = useRef<number | null>(null)

  const active = useMemo(() => (tourId ? tourById(tourId) ?? null : null), [tourId])
  const offered = useMemo(() => tourForPathname(location.pathname), [location.pathname])
  const step = active?.steps[stepIndex]
  const stepCount = active?.steps.length ?? 0

  const close = useCallback(() => {
    setTourId(null)
    setStepIndex(0)
    setRect(null)
  }, [])

  // Leaving the route a tour belongs to ends that tour rather than trapping the visitor.
  useEffect(() => {
    if (active && !location.pathname.startsWith(active.route)) close()
  }, [active, location.pathname, close])

  const start = useCallback((id?: string) => {
    const tour = id ? tourById(id) : tourForPathname(location.pathname)
    if (!tour || tour.steps.length === 0) return
    setTourId(tour.id)
    setStepIndex(0)
  }, [location.pathname])

  const advance = useCallback((direction: 1 | -1) => {
    if (!active) return
    const nextIndex = stepIndex + direction
    if (nextIndex < 0) return
    if (nextIndex >= active.steps.length) {
      close()
      return
    }
    const stepAction = active.steps[stepIndex]?.action
    if (direction === 1 && stepAction) {
      if (stepAction.type === 'navigate' && stepAction.to) navigate(stepAction.to)
    }
    setStepIndex(nextIndex)
  }, [active, stepIndex, close, navigate])

  const measure = useCallback(() => {
    if (!step) {
      setRect(null)
      return
    }
    const element = document.querySelector(`[data-rovi="${step.target}"]`)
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

  // Bring the explained element into view so the bubble has a clear side to sit on,
  // then settle the measurement. Decided in one pass: a partially visible element
  // looks like it has room below when it does not.
  useEffect(() => {
    if (!step) return
    const element = document.querySelector(`[data-rovi="${step.target}"]`)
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
  }, [step, measure, animate, location.pathname, bubble.height])

  // Skip gracefully when a target does not exist on this screen.
  useEffect(() => {
    if (!active || !step || !step.target) return
    if (document.querySelector(`[data-rovi="${step.target}"]`)) return
    const timer = window.setTimeout(() => {
      if (document.querySelector(`[data-rovi="${step.target}"]`)) {
        measure()
        return
      }
      if (stepIndex + 1 >= active.steps.length) close()
      else setStepIndex(stepIndex + 1)
    }, 500)
    return () => window.clearTimeout(timer)
  }, [active, step, stepIndex, measure, close, location.pathname])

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
      if (event.key === 'Escape') {
        event.stopPropagation()
        close()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [active, close])

  const value = useMemo<GuidanceContextValue>(() => ({
    offered,
    active,
    stepIndex,
    stepCount,
    guidanceEnabled,
    start,
    next: () => advance(1),
    previous: () => advance(-1),
    skip: close,
    close,
    disable: () => {
      setGuidanceEnabled(false)
      close()
    },
  }), [offered, active, stepIndex, stepCount, guidanceEnabled, start, advance, close, setGuidanceEnabled])

  const sideBySide = viewport.width >= 900
  const wide = sideBySide ? ROVI_WIDTH + 14 : 0

  let top = viewport.height - bubble.height - MARGIN
  let left = Math.max(MARGIN, (viewport.width - bubble.width) / 2)
  let roviTop = top - 12
  let roviLeft = left - wide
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
    mirror = !roomOnLeft
    roviLeft = roomOnLeft ? rect.left - wide : Math.min(rect.right + 10, viewport.width - ROVI_WIDTH - MARGIN)
    roviTop = Math.min(Math.max(MARGIN, rect.top + rect.height / 2 - (ROVI_WIDTH * 1.25) / 2), viewport.height - ROVI_WIDTH * 1.25 - MARGIN)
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
      {active && step && typeof document !== 'undefined' && createPortal(
        <div className="rovi-layer" aria-hidden={false}>
          {ring && <div aria-hidden="true" className="rovi-highlight" style={ring} />}
          {sideBySide && (
            <div aria-hidden="true" className="pointer-events-none fixed z-[70]" style={{ top: roviTop, left: roviLeft, transform: mirror ? 'scaleX(-1)' : undefined }}>
              <Rovi state={step.rovi} size={ROVI_WIDTH} animate={animate} />
            </div>
          )}
          <div
            ref={bubbleRef}
            role="dialog"
            aria-label={`Rovi guide: ${active.title}`}
            tabIndex={-1}
            className="rovi-bubble fixed z-[71]"
            style={{ top, left, width: 330, maxWidth: `calc(100vw - ${MARGIN * 2}px)` }}
          >
            <div className="flex items-start gap-3">
              {!sideBySide && <Rovi state={step.rovi} size={40} animate={animate} className="shrink-0" />}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6686A5]">Rovi · step {stepIndex + 1} of {stepCount}</span>
                  <button type="button" onClick={close} className="ml-auto inline-flex h-6 w-6 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-[#16324F]" aria-label="Close guide">
                    <X size={14} />
                  </button>
                </div>
                <p role="status" aria-live="polite" className="mt-1.5 text-xs font-medium leading-5 text-[#16324F]">{step.instruction}</p>
                {step.detail && <p className="mt-1.5 text-[11px] leading-5 text-slate-500">{step.detail}</p>}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
              <button type="button" onClick={() => advance(-1)} disabled={stepIndex === 0} className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-[11px] font-semibold text-slate-600 transition hover:border-[#138A83]/40 disabled:opacity-40">
                <ChevronLeft size={13} /> Previous
              </button>
              <button type="button" onClick={() => advance(1)} className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#138A83] px-3 text-[11px] font-semibold text-white transition hover:bg-[#0F746E]">
                {step.nextLabel ?? 'Next'} <ChevronRight size={13} />
              </button>
              <button type="button" onClick={close} className="ml-auto inline-flex h-8 items-center gap-1 text-[11px] font-semibold text-slate-500 transition hover:text-[#16324F]">
                <SkipForward size={12} /> Skip
              </button>
              <button type="button" onClick={() => { setGuidanceEnabled(false); close() }} aria-label="Disable guidance" title="Disable guidance" className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[11px] font-semibold text-slate-400 transition hover:text-[#C94C4C] sm:w-auto sm:gap-1 sm:px-1">
                <BellOff size={12} /> <span className="hidden sm:inline">Disable guidance</span>
              </button>
            </div>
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
export function GuideMeButton({ label = 'Guide me', className = '' }: { label?: string; className?: string }) {
  const { offered, start, guidanceEnabled } = useGuidance()
  if (!guidanceEnabled || !offered) return null
  return (
    <button
      type="button"
      data-rovi="app-guidance"
      onClick={() => start(offered.id)}
      className={`inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50/70 px-3 py-2 text-xs font-semibold text-[#0F6F69] transition hover:bg-teal-50 ${className}`}
    >
      <Rovi state="greeting" size={18} animate={false} /> {label}
    </button>
  )
}
