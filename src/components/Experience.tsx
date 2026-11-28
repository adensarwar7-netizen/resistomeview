import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, ChevronDown, FlaskConical, Lightbulb, Sparkles } from 'lucide-react'
import { useExperience } from '../context/useExperience'
import { useLanguage } from '../i18n/LanguageContext'
import { localize } from '../i18n/core'
import type { TermExplanation } from '../types'

export interface LearningStep {
  id: string
  label: string
  /** `data-rovi` identifier of the element this step explains. */
  target: string
  summary?: string
}

/**
 * Level B disclosure. In Simple View the content sits behind a labelled control;
 * in Scientific View the same content is shown directly. The dataset is shared,
 * never duplicated.
 */
export function ScientificDisclosure({
  label,
  description,
  children,
  defaultOpen = false,
  roviId,
}: {
  label: string
  description?: string
  children: ReactNode
  defaultOpen?: boolean
  roviId?: string
}) {
  const { isScientific } = useExperience()
  const [open, setOpen] = useState(defaultOpen)
  const panelId = useId()
  const expanded = isScientific || open

  return (
    <section
      data-rovi={roviId}
      className={`rounded-xl border bg-white ${isScientific ? 'border-slate-200 p-4 sm:p-5' : 'border-dashed border-slate-300'}`}
    >
      {isScientific ? (
        <div className="mb-3 flex items-center gap-2">
          <FlaskConical size={15} className="text-[#6686A5]" />
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#16324F]">{label}</h3>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={expanded}
          aria-controls={panelId}
          className="flex w-full items-center gap-2.5 px-4 py-3 text-left text-xs font-semibold text-[#16324F] transition hover:text-[#138A83]"
        >
          <FlaskConical size={15} className="shrink-0 text-[#6686A5]" />
          <span className="min-w-0 flex-1">
            {label}
            {description && <span className="mt-0.5 block text-[11px] font-normal leading-5 text-slate-500">{description}</span>}
          </span>
          <ChevronDown size={16} className={`shrink-0 text-slate-400 transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
      )}
      {expanded && (
        <div id={panelId} className={isScientific ? '' : 'border-t border-slate-200 px-4 py-4'}>
          {children}
        </div>
      )}
    </section>
  )
}

/** Level A heading block: familiar wording plus one short orientation sentence. */
export function SimpleIntro({ title, intro, icon, children }: { title: string; intro?: string; icon?: ReactNode; children?: ReactNode }) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-2">
        {icon && <span className="text-[#138A83]">{icon}</span>}
        <h2 className="text-lg font-semibold tracking-[-0.01em] text-[#16324F] sm:text-xl">{title}</h2>
      </div>
      {intro && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{intro}</p>}
      {children}
    </div>
  )
}

/**
 * A term explained in familiar language first, then with the correct scientific
 * wording. Qualifications stay visible in both levels.
 */
export function TermHint({ term, explanation: source, compact = false }: { term: string; explanation: TermExplanation; compact?: boolean }) {
  const { language, s } = useLanguage()
  const explanation = localize(source, language)
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <span className={compact ? 'inline-block' : 'block'}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50/70 px-2.5 py-1 text-[11px] font-semibold text-[#0F6F69] transition hover:bg-teal-50"
      >
        <Lightbulb size={12} /> {term}
      </button>
      {open && (
        <span id={panelId} className={`mt-2 block rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-left ${compact ? '' : 'max-w-2xl'}`}>
          <span className="block text-xs leading-6 text-slate-700">{explanation.plain}</span>
          <span className="mt-2 block text-[11px] leading-5 text-slate-600">
            <strong className="font-semibold text-[#16324F]">{s.learn.scientificTerm}: </strong>
            {explanation.scientific}
          </span>
          <span className="mt-2 block text-[11px] leading-5 text-slate-600">
            <strong className="font-semibold text-[#16324F]">{s.learn.example}: </strong>
            {explanation.example}
          </span>
          {explanation.deeper && (
            <span className="mt-2 block border-t border-slate-200 pt-2 text-[11px] leading-5 text-slate-500">{explanation.deeper}</span>
          )}
        </span>
      )}
    </span>
  )
}

/**
 * Sequential learning wrapper. Every step stays reachable at all times: visitors can
 * jump, go back, skip, or leave, and progress is remembered in the workspace.
 */
export function LearningFlow({
  activityId,
  title,
  description,
  steps,
  onComplete,
  completeLabel,
}: {
  activityId: string
  title: string
  description?: string
  steps: LearningStep[]
  onComplete?: ReactNode
  completeLabel?: string
}) {
  const { animate, progressFor, setProgress } = useExperience()
  const { s, t, isUrdu } = useLanguage()
  const [visited, setVisited] = useState<number>(() => Math.min(progressFor(activityId), steps.length))
  const [current, setCurrent] = useState<number>(() => Math.min(progressFor(activityId), steps.length - 1))
  const observer = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    setVisited(Math.min(progressFor(activityId), steps.length))
    setCurrent(Math.min(progressFor(activityId), steps.length - 1))
  }, [activityId, steps.length])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    observer.current?.disconnect()
    const seen = new Map<Element, number>()
    const next = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const index = seen.get(entry.target)
        if (index === undefined || !entry.isIntersecting) continue
        setVisited((previous) => {
          const updated = Math.max(previous, index + 1)
          if (updated !== previous) setProgress(activityId, updated)
          return updated
        })
      }
    }, { rootMargin: '-15% 0px -55% 0px', threshold: 0.01 })
    for (const [index, step] of steps.entries()) {
      const element = document.querySelector(`[data-rovi="${step.target}"]`)
      if (!element) continue
      seen.set(element, index)
      next.observe(element)
    }
    observer.current = next
    return () => next.disconnect()
  }, [activityId, steps, setProgress])

  const goTo = (index: number) => {
    const step = steps[index]
    if (!step) return
    setCurrent(index)
    const element = document.querySelector(`[data-rovi="${step.target}"]`)
    if (element) {
      element.scrollIntoView({ block: 'center', behavior: animate ? 'smooth' : 'auto' })
      if (element instanceof HTMLElement) element.focus({ preventScroll: true })
    }
    setVisited((previous) => {
      const updated = Math.max(previous, index + 1)
      if (updated !== previous) setProgress(activityId, updated)
      return updated
    })
  }

  const percent = useMemo(() => Math.round((visited / Math.max(steps.length, 1)) * 100), [visited, steps.length])
  const finished = visited >= steps.length

  return (
    <section data-rovi={`${activityId}-flow`} className="card mb-6 p-4 sm:p-5" aria-label={t(s.learn.progressOf, { title })}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="eyebrow mb-1.5">{s.learn.guidedActivity}</div>
          <h2 className="text-base font-semibold tracking-[-0.01em] text-[#16324F]">{title}</h2>
          {description && <p className="mt-1.5 max-w-2xl text-xs leading-5 text-slate-600">{description}</p>}
        </div>
        <div className="shrink-0 text-end">
          <div className="text-xs font-semibold text-[#138A83]">
            {finished ? completeLabel ?? s.learn.activityComplete : t(s.learn.stepOfTotal, { current: Math.min(current + 1, steps.length), total: steps.length })}
          </div>
          <div className={`mt-1 text-[10px] uppercase text-slate-400 ${isUrdu ? '!normal-case !tracking-normal' : 'tracking-[0.1em]'}`}>{t(s.learn.percentSeen, { percent })}</div>
        </div>
      </div>

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label={t(s.learn.progressOf, { title })}>
        <div className="h-full rounded-full bg-[#138A83] transition-[width] duration-300" style={{ width: `${percent}%` }} />
      </div>

      <ol className="mt-4 flex flex-wrap gap-2">
        {steps.map((step, index) => {
          const done = index < visited
          const active = index === current
          return (
            <li key={step.id}>
              <button
                type="button"
                onClick={() => goTo(index)}
                aria-current={active ? 'step' : undefined}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${active ? 'border-[#138A83] bg-teal-50 text-[#0F6F69]' : done ? 'border-teal-200 bg-white text-[#138A83]' : 'border-slate-200 bg-white text-slate-600 hover:border-[#138A83]/40'}`}
              >
                <span className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] ${active || done ? 'bg-[#138A83] text-white' : 'bg-slate-100 text-slate-500'}`}>{index + 1}</span>
                {step.label}
              </button>
            </li>
          )
        })}
      </ol>

      <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
        {current > 0 && (
          <button type="button" className="btn-secondary h-9 px-3 text-xs" onClick={() => goTo(current - 1)}>
            <ArrowLeft size={14} className="rtl:-scale-x-100" /> {s.learn.previous}
          </button>
        )}
        {!finished && (
          <button type="button" className="btn-primary h-9 px-4 text-xs" onClick={() => goTo(Math.min(current + 1, steps.length - 1))}>
            {t(s.learn.nextLabel, { label: steps[Math.min(current + 1, steps.length - 1)]?.label ?? '' })} <ArrowRight size={14} className="rtl:-scale-x-100" />
          </button>
        )}
        {finished && <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#138A83]"><Sparkles size={14} /> {s.learn.allSeen}</span>}
        <button type="button" className="ms-auto text-[11px] font-semibold text-slate-500 hover:text-[#16324F] hover:underline" onClick={() => { setVisited(steps.length); setCurrent(steps.length - 1); setProgress(activityId, steps.length) }}>{s.learn.skipToEnd}</button>
        {onComplete && finished && <div className="w-full">{onComplete}</div>}
      </div>
    </section>
  )
}
