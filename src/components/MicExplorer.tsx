import { useMemo } from 'react'
import { FlaskConical, Info } from 'lucide-react'
import { Badge } from './Logo'
import { micScale, simulatedMicResults } from '../data/education'
import { awareCategoryUr, micResultUr } from '../data/ur/education'
import { localizeWith } from '../i18n/core'
import { useLanguage } from '../i18n/LanguageContext'
import { useWorkspace } from '../context/WorkspaceContext'

const minLog = Math.log2(micScale[0])
const maxLog = Math.log2(micScale[micScale.length - 1])
const position = (value: number) => ((Math.log2(value) - minLog) / (maxLog - minLog)) * 100

export function MicExplorer() {
  const { s, t, isUrdu, language } = useLanguage()
  const { data, setPreference } = useWorkspace()
  // `src/data/localized.ts` has no education accessors, so the existing Urdu overlay from
  // `src/data/ur/education.ts` is applied here with the same merge helper. Numbers stay untouched.
  const results = useMemo(
    () => simulatedMicResults.map((result) => localizeWith(result, micResultUr[result.id], language)),
    [language],
  )
  const selected = results.find((result) => result.id === data.preferences.micResultId) ?? results[0]
  const label = s.visuals.mic

  return (
    <section className="card p-5 sm:p-6">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div><div className="eyebrow mb-2">{label.eyebrow}</div><h2 className="text-lg font-semibold text-[#16324F]">{label.title}</h2><p className="mt-1 text-xs leading-5 text-slate-500">{label.subtitle}</p></div>
        <Badge tone="amber"><FlaskConical size={12} /> {label.badge}</Badge>
      </div>

      <div className="mb-3 grid grid-cols-[88px_minmax(0,1fr)] gap-3 sm:grid-cols-[150px_minmax(0,1fr)]">
        <div className={`text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400 ${isUrdu ? '!tracking-normal' : ''}`}>{label.colResult}</div>
        <div className={`text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400 ${isUrdu ? '!tracking-normal' : ''}`}>{label.colScale}</div>
      </div>
      <div className="space-y-2">
        {results.map((result) => {
          const micPosition = position(result.mic)
          const breakpointPosition = position(result.illustrativeBreakpoint)
          const isSelected = result.id === selected.id
          const awareName = isUrdu ? awareCategoryUr[result.category.toLowerCase()]?.name ?? result.category : result.category
          return (
            <button key={result.id} onClick={() => setPreference('micResultId', result.id)} className={`grid w-full grid-cols-[88px_minmax(0,1fr)] items-center gap-3 rounded-xl border p-3 text-start transition sm:grid-cols-[150px_minmax(0,1fr)] ${isSelected ? 'border-[#138A83] bg-teal-50/35' : 'border-slate-200 bg-white hover:border-slate-300'}`} aria-pressed={isSelected}>
              <div><div className="text-xs font-semibold leading-5 text-[#16324F]">{result.agent}</div><Badge tone={result.category === 'Access' ? 'teal' : 'amber'} className="mt-1.5">{awareName}</Badge></div>
              {/* The log₂ scale is a scientific axis: it stays LTR in both languages, so the tick
                  positions below intentionally use physical left percentages. */}
              <div className="relative h-16">
                <div className="absolute start-0 end-0 top-8 h-1 rounded-full bg-slate-200" />
                {micScale.map((tick) => <div key={tick} className="absolute top-6 h-5 w-px bg-slate-300" style={{ left: `${position(tick)}%` }} />)}
                <div className="absolute top-2 -translate-x-1/2" style={{ left: `${breakpointPosition}%` }} title={label.bpTitle}><div className="h-3 w-0.5 bg-[#D69B36]" /><span className="science-mono mt-0.5 block text-[9px] font-semibold text-[#A77522]">{t(label.bp, { value: result.illustrativeBreakpoint })}</span></div>
                <div className="absolute top-7 -translate-x-1/2 -translate-y-1/2" style={{ left: `${micPosition}%` }}><div className={`h-4 w-4 rounded-full border-[3px] border-white shadow-sm ${isSelected ? 'ring-2 ring-[#138A83] ring-offset-1' : ''}`} style={{ background: result.category === 'Access' ? '#138A83' : '#C94C4C' }} /><span className="science-mono absolute left-1/2 top-5 -translate-x-1/2 text-[10px] font-bold text-[#16324F]">{result.mic}</span></div>
              </div>
            </button>
          )
        })}
      </div>

      <div className="ms-0 mt-3 sm:ms-[150px]">
        <div className="relative h-8">{micScale.map((tick) => <span key={tick} className="science-mono absolute -translate-x-1/2 text-[9px] text-slate-400" style={{ left: `${position(tick)}%` }}>{tick}</span>)}</div>
        <div className="mt-2 flex flex-wrap gap-4 text-[10px] text-slate-500"><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#138A83]" /> {label.micMarkerLegend}</span><span className="flex items-center gap-1.5"><span className="h-3 w-0.5 bg-[#D69B36]" /> {label.bpLegend}</span></div>
      </div>

      <div key={selected.id} className="animate-page-in mt-5 flex gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4"><Info size={17} className="mt-0.5 shrink-0 text-[#6686A5]" /><div><div className="text-xs font-semibold text-[#16324F]">{label.interpretationTitle}</div><p className="mt-1.5 text-xs leading-6 text-slate-600">{selected.interpretation}</p></div></div>
      <p className="mt-4 text-[10px] leading-5 text-slate-500">{label.disclaimer}</p>
    </section>
  )
}
