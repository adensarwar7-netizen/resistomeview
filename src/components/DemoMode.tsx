import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useSearchParams } from 'react-router-dom'
import { Compass, Film, Sparkles, X, Zap } from 'lucide-react'
import { Nova } from './Nova'
import { useGuidance } from './RoviGuide'
import { useDialogFocus } from './UI'
import { useExperience } from '../context/useExperience'
import { useLanguage } from '../i18n/LanguageContext'
import { tourById } from '../lib/guidance'

export const DEMO_OPEN_EVENT = 'rvw:demo-open'

/** Opens the Demo Mode chooser from anywhere in the application. */
export function openDemoMode() {
  window.dispatchEvent(new CustomEvent(DEMO_OPEN_EVENT))
}

/**
 * Demo Mode entry. It starts the existing guidance tours with Nova as presenter, so the
 * demonstration highlights real components rather than a mock-up of them. The sheet copy comes
 * from the interface dictionary and each card is only offered when its tour really exists in the
 * active language, so an Urdu reader is never invited into a tour that would fall back to English.
 */
export function DemoLauncher() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { start, active } = useGuidance()
  const { animate } = useExperience()
  const { s, isUrdu, language } = useLanguage()
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useDialogFocus({ open, onClose: () => setOpen(false), panelRef, initialFocusRef: closeRef })

  useEffect(() => {
    if (searchParams.get('demo') !== '1') return
    setOpen(true)
    const next = new URLSearchParams(searchParams)
    next.delete('demo')
    setSearchParams(next, { replace: true })
  }, [searchParams, setSearchParams])

  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener(DEMO_OPEN_EVENT, onOpen)
    return () => window.removeEventListener(DEMO_OPEN_EVENT, onOpen)
  }, [])

  // The tours themselves are resolved in the active language; the sheet only supplies chrome.
  const options = useMemo(() => ([
    { id: 'demo-guided', icon: Compass, title: s.demo.guided, duration: s.tours.demo.guidedDuration, text: s.demo.guidedText },
    { id: 'demo-quick', icon: Zap, title: s.demo.quick, duration: s.tours.demo.quickDuration, text: s.demo.quickText },
    { id: 'demo-showcase', icon: Film, title: s.demo.showcase, duration: s.tours.demo.showcaseDuration, text: s.demo.showcaseText },
  ] as const).flatMap((option) => (tourById(option.id, language) ? [option] : [])), [s, language])

  if (!open || typeof document === 'undefined') return null

  const choose = (tourId: string) => {
    setOpen(false)
    start(tourId)
  }

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-3 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={s.tour.chooseTour}>
      <button type="button" tabIndex={-1} aria-hidden="true" className="absolute inset-0 bg-[#172B3A]/45 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
      <div ref={panelRef} className="animate-page-in relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#DDF4EF] bg-[#FAF9F5] shadow-2xl">
        <div className="flex items-start gap-3 rounded-t-2xl border-b border-[#DDF4EF] bg-white px-5 py-4">
          <div aria-hidden="true" className="shrink-0"><Nova state="greeting" size={54} animate={animate} /></div>
          <div className="min-w-0 flex-1">
            <div className={`text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0F766E] ${isUrdu ? '!tracking-normal' : ''}`}>{s.demo.title}</div>
            <h2 className="mt-1 text-base font-semibold text-[#172B3A]">{s.tours.demo.headline}</h2>
            <p className="mt-1.5 text-[11px] leading-5 text-[#64748B]">{s.demo.description}</p>
          </div>
          <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label={s.tours.demo.close} className="icon-button h-8 w-8 shrink-0"><X size={16} className="rtl:-scale-x-100" /></button>
        </div>

        <div className="space-y-2.5 px-5 py-4">
          {options.map(({ id, icon: Icon, title, duration, text }) => (
            <button
              key={id}
              type="button"
              onClick={() => choose(id)}
              className="group flex w-full items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-start transition hover:border-[#0F766E]/45 hover:bg-[#DDF4EF]/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DDF4EF] text-[#0F766E]"><Icon size={17} strokeWidth={1.9} /></span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-xs font-semibold text-[#172B3A]">{title}</span>
                  <span className={`text-[10px] font-semibold uppercase tracking-[0.1em] text-[#0F766E] ${isUrdu ? '!tracking-normal' : ''}`}>{duration}</span>
                </span>
                <span className="mt-1 block text-[11px] leading-5 text-[#64748B]">{text}</span>
              </span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="group flex w-full items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-start transition hover:border-[#0F766E]/45 hover:bg-[#DDF4EF]/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDF3F7] text-[#172B3A]"><Sparkles size={17} strokeWidth={1.9} /></span>
            <span className="min-w-0 flex-1">
              <span className="text-xs font-semibold text-[#172B3A]">{s.demo.independent}</span>
              <span className="mt-1 block text-[11px] leading-5 text-[#64748B]">{s.demo.independentText}</span>
            </span>
          </button>
        </div>

        <div className="rounded-b-2xl border-t border-[#DDF4EF] bg-white px-5 py-3.5">
          <p className="text-[10px] leading-5 text-[#64748B]">{s.tours.demo.isolationDetail}</p>
          {active?.character === 'nova' && (
            <p className={`mt-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#0F766E] ${isUrdu ? '!tracking-normal' : ''}`}>{s.tours.demo.novaRunning}</p>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
