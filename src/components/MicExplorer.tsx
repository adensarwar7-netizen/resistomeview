import { FlaskConical, Info } from 'lucide-react'
import { Badge } from './Logo'
import { micScale, simulatedMicResults } from '../data/education'
import { useWorkspace } from '../context/WorkspaceContext'

const minLog = Math.log2(micScale[0])
const maxLog = Math.log2(micScale[micScale.length - 1])
const position = (value: number) => ((Math.log2(value) - minLog) / (maxLog - minLog)) * 100

export function MicExplorer() {
  const { data, setPreference } = useWorkspace()
  const selected = simulatedMicResults.find((result) => result.id === data.preferences.micResultId) ?? simulatedMicResults[0]

  return (
    <section className="card p-5 sm:p-6">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div><div className="eyebrow mb-2">Interactive teaching example</div><h2 className="text-lg font-semibold text-[#16324F]">Illustrative MIC & breakpoint comparison</h2><p className="mt-1 text-xs leading-5 text-slate-500">Select a simulated result to inspect its position on a log₂ dilution scale.</p></div>
        <Badge tone="amber"><FlaskConical size={12} /> Simulated data</Badge>
      </div>

      <div className="mb-3 grid grid-cols-[88px_minmax(0,1fr)] gap-3 sm:grid-cols-[150px_minmax(0,1fr)]">
        <div className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400">Simulated result</div>
        <div className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400">MIC (mg/L) · log₂ scale</div>
      </div>
      <div className="space-y-2">
        {simulatedMicResults.map((result) => {
          const micPosition = position(result.mic)
          const breakpointPosition = position(result.illustrativeBreakpoint)
          const isSelected = result.id === selected.id
          return (
            <button key={result.id} onClick={() => setPreference('micResultId', result.id)} className={`grid w-full grid-cols-[88px_minmax(0,1fr)] items-center gap-3 rounded-xl border p-3 text-left transition sm:grid-cols-[150px_minmax(0,1fr)] ${isSelected ? 'border-[#138A83] bg-teal-50/35' : 'border-slate-200 bg-white hover:border-slate-300'}`} aria-pressed={isSelected}>
              <div><div className="text-xs font-semibold leading-5 text-[#16324F]">{result.agent}</div><Badge tone={result.category === 'Access' ? 'teal' : 'amber'} className="mt-1.5">{result.category}</Badge></div>
              <div className="relative h-16">
                <div className="absolute left-0 right-0 top-8 h-1 rounded-full bg-slate-200" />
                {micScale.map((tick) => <div key={tick} className="absolute top-6 h-5 w-px bg-slate-300" style={{ left: `${position(tick)}%` }} />)}
                <div className="absolute top-2 -translate-x-1/2" style={{ left: `${breakpointPosition}%` }} title="Illustrative breakpoint"><div className="h-3 w-0.5 bg-[#D69B36]" /><span className="science-mono mt-0.5 block text-[9px] font-semibold text-[#A77522]">BP {result.illustrativeBreakpoint}</span></div>
                <div className="absolute top-7 -translate-x-1/2 -translate-y-1/2" style={{ left: `${micPosition}%` }}><div className={`h-4 w-4 rounded-full border-[3px] border-white shadow-sm ${isSelected ? 'ring-2 ring-[#138A83] ring-offset-1' : ''}`} style={{ background: result.category === 'Access' ? '#138A83' : '#C94C4C' }} /><span className="science-mono absolute left-1/2 top-5 -translate-x-1/2 text-[10px] font-bold text-[#16324F]">{result.mic}</span></div>
              </div>
            </button>
          )
        })}
      </div>

      <div className="ml-0 mt-3 sm:ml-[150px]">
        <div className="relative h-8">{micScale.map((tick) => <span key={tick} className="science-mono absolute -translate-x-1/2 text-[9px] text-slate-400" style={{ left: `${position(tick)}%` }}>{tick}</span>)}</div>
        <div className="mt-2 flex flex-wrap gap-4 text-[10px] text-slate-500"><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#138A83]" /> MIC marker</span><span className="flex items-center gap-1.5"><span className="h-3 w-0.5 bg-[#D69B36]" /> Illustrative breakpoint</span></div>
      </div>

      <div key={selected.id} className="animate-page-in mt-5 flex gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4"><Info size={17} className="mt-0.5 shrink-0 text-[#6686A5]" /><div><div className="text-xs font-semibold text-[#16324F]">Educational interpretation</div><p className="mt-1.5 text-xs leading-6 text-slate-600">{selected.interpretation}</p></div></div>
      <p className="mt-4 text-[10px] leading-5 text-slate-500">The breakpoint and MIC values above are invented for teaching. They are not EUCAST or CLSI breakpoints and must not be used for susceptibility reporting or treatment decisions.</p>
    </section>
  )
}
