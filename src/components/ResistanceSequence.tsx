import { useMemo, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Info, ShieldCheck } from 'lucide-react'
import { Badge } from './Logo'
import { useExperience } from '../context/useExperience'
import { useLanguage } from '../i18n/LanguageContext'

/**
 * A population-level teaching model, not a claim about any isolate. The cell positions are
 * generated once from a fixed seed so the picture never re-shuffles between renders or languages.
 */
const VIEW = { width: 320, height: 200 }
const SEED = 20260101
const TOTAL = 44
/** The three cells that already differ before the medicine is taken. */
const VARIANTS = new Set([6, 21, 33])

const TEAL = '#138A83'
const AMBER = '#E5A84B'
const SLATE = '#94A3B8'

type CellState = 'plain' | 'variant' | 'cleared' | 'resistant' | 'hidden'

function cells() {
  let value = SEED
  const next = () => {
    value = (value * 1103515245 + 12345) % 2147483648
    return value / 2147483648
  }
  return Array.from({ length: TOTAL }, (_, index) => {
    const x = 34 + next() * (VIEW.width - 68)
    const y = 30 + next() * (VIEW.height - 60)
    return { index, x, y, r: 5.4 + next() * 2.6 }
  })
}

const CELLS = cells()

function stateFor(stage: number, index: number): CellState {
  const variant = VARIANTS.has(index)
  if (stage === 0) return 'plain'
  if (stage === 1) return variant ? 'variant' : 'plain'
  if (stage === 2) return variant ? 'resistant' : 'cleared'
  if (stage === 3) return variant ? 'resistant' : 'hidden'
  if (index % 9 === 4) return 'plain'
  return 'resistant'
}

const STROKE: Record<CellState, string> = { plain: TEAL, variant: AMBER, cleared: SLATE, resistant: AMBER, hidden: SLATE }
const FILL: Record<CellState, string> = { plain: '#DDF4EF', variant: '#FBE3B4', cleared: 'transparent', resistant: '#FBE3B4', hidden: 'transparent' }
const OPACITY: Record<CellState, number> = { plain: 1, variant: 1, cleared: 0.35, resistant: 1, hidden: 0 }

interface Props {
  /** Term chips rendered beside the explanation, supplied by the host page. */
  terms?: ReactNode
}

export function ResistanceSequence({ terms }: Props) {
  const { s, t } = useLanguage()
  const { animate } = useExperience()
  const stages = useMemo(() => Object.entries(s.develop.stages), [s])
  const [index, setIndex] = useState(0)
  const current = Math.min(index, stages.length - 1)
  const stage = stages[current]
  const [stageId, stageCopy] = stage
  const counts = useMemo(() => {
    const tally = { plain: 0, variant: 0, cleared: 0, resistant: 0, hidden: 0 }
    for (const cell of CELLS) tally[stateFor(current, cell.index)] += 1
    return tally
  }, [current])
  const surviving = counts.plain + counts.variant + counts.resistant
  const resisting = counts.variant + counts.resistant
  const medicineVisible = current === 2 || current === 3

  return (
    <section data-rovi="develop-sequence" className="card overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 p-5 sm:p-6">
        <div className="max-w-2xl">
          <h2 className="text-lg font-semibold ltr:tracking-[-0.02em] text-[#16324F] sm:text-xl">{s.develop.stagesAria}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{s.develop.interactiveNote}</p>
        </div>
        <Badge tone="amber"><Info size={11} /> {s.develop.badge}</Badge>
      </div>

      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
        <div>
          <div data-rovi="develop-stage-list" className="flex flex-wrap gap-2" role="group" aria-label={s.develop.stagesAria}>
            {stages.map(([id, copy], position) => (
              <button
                key={id}
                type="button"
                onClick={() => setIndex(position)}
                aria-current={position === current ? 'step' : undefined}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${position === current ? 'border-[#138A83] bg-teal-50 text-[#0F6F69]' : position < current ? 'border-teal-200 bg-white text-[#138A83]' : 'border-slate-200 bg-white text-slate-600 hover:border-[#138A83]/40'}`}
              >
                <span className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] ${position <= current ? 'bg-[#138A83] text-white' : 'bg-slate-100 text-slate-500'}`}>{position + 1}</span>
                {copy.label}
              </button>
            ))}
          </div>

          <svg
            viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
            className="mt-4 w-full rounded-xl border border-slate-200 bg-[#F8FAFC]"
            role="img"
            aria-label={`${stageCopy.title}. ${stageCopy.caption}`}
          >
            <defs>
              <linearGradient id="develop-medicine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={TEAL} stopOpacity="0" />
                <stop offset="45%" stopColor={TEAL} stopOpacity=".22" />
                <stop offset="100%" stopColor={TEAL} stopOpacity="0" />
              </linearGradient>
            </defs>

            <ellipse cx={VIEW.width / 2} cy={VIEW.height / 2} rx={VIEW.width / 2 - 12} ry={VIEW.height / 2 - 12} fill="#FFFFFF" stroke="#E2E8F0" />
            {medicineVisible && <rect x="12" y="18" width={VIEW.width - 24} height={VIEW.height - 36} fill="url(#develop-medicine)" className={animate ? 'flow-line' : undefined} />}

            {CELLS.map((cell) => {
              const state = stateFor(current, cell.index)
              const offset = (cell.index % 5) * 0.04
              return (
                <g key={cell.index} opacity={OPACITY[state]} style={{ transition: animate ? `opacity .4s ease ${offset}s` : undefined }}>
                  {state === 'variant' && <circle cx={cell.x} cy={cell.y} r={cell.r + 4} fill="none" stroke={AMBER} strokeWidth="1.2" opacity=".7" />}
                  <circle cx={cell.x} cy={cell.y} r={cell.r} fill={FILL[state]} stroke={STROKE[state]} strokeWidth="1.6" strokeDasharray={state === 'cleared' ? '2 2.5' : undefined} />
                </g>
              )
            })}

            <text x={VIEW.width / 2} y={VIEW.height - 16} textAnchor="middle" className="science-mono" fill={SLATE} fontSize="9.5">
              {`${surviving} / ${TOTAL}`}
            </text>
          </svg>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-slate-500">
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full border" style={{ borderColor: TEAL, background: '#DDF4EF' }} /> {t(s.develop.legendSusceptible, { count: counts.plain })}</span>
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full border" style={{ borderColor: AMBER, background: '#FBE3B4' }} /> {t(s.develop.legendResistant, { count: resisting })}</span>
            {counts.cleared > 0 && <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full border border-dashed" style={{ borderColor: SLATE }} /> {t(s.develop.legendCleared, { count: counts.cleared })}</span>}
          </div>
        </div>

        <div key={stageId} className="animate-page-in min-w-0">
          <div className="eyebrow mb-2">{t(s.develop.stageCount, { current: current + 1, total: stages.length })}</div>
          <h3 className="text-base font-semibold text-[#16324F]">{stageCopy.title}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">{stageCopy.body}</p>
          <p className="mt-3 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs leading-5 text-slate-600">{stageCopy.caption}</p>
          {terms && <div className="mt-4">{terms}</div>}

          <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
            <button type="button" className="btn-secondary h-9 px-3 text-xs" onClick={() => setIndex(Math.max(0, current - 1))} disabled={current === 0}>
              <ArrowLeft size={14} className="rtl:-scale-x-100" /> {s.common.previous}
            </button>
            {current < stages.length - 1 ? (
              <button type="button" className="btn-primary h-9 px-4 text-xs" onClick={() => setIndex(Math.min(stages.length - 1, current + 1))}>
                {s.common.next} <ArrowRight size={14} className="rtl:-scale-x-100" />
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#138A83]"><ShieldCheck size={14} /> {s.develop.reachedEnd}</span>
            )}
            <span className="ms-auto text-[11px] text-slate-500">{t(s.develop.stageCount, { current: current + 1, total: stages.length })}</span>
          </div>
        </div>
      </div>

      <p className="border-t border-slate-200 bg-[#FAF9F5] px-5 py-3 text-[10px] leading-5 text-slate-500 sm:px-6">{s.develop.accuracyNote}</p>
    </section>
  )
}
