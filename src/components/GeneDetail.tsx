import { useMemo } from 'react'
import { Bookmark, FlaskConical, Info, ShieldCheck } from 'lucide-react'
import type { Gene } from '../types'
import { localizedGene } from '../data/localized'
import { useLanguage } from '../i18n/LanguageContext'
import { Badge } from './Logo'
import { ScientificEvidence } from './ScientificEvidence'
import { useWorkspace } from '../context/WorkspaceContext'

export function GeneDetail({ gene }: { gene: Gene }) {
  const { s, language } = useLanguage()
  const { toggleBookmark, isBookmarked } = useWorkspace()
  const saved = isBookmarked('gene', gene.id)
  // Curated record read through the localized accessor so prose follows the interface language
  // even when the parent page still hands us the English record. `id`, `name`, `classification`
  // and the reference ids are not overlaid, so nothing below changes between languages.
  const m = useMemo(() => localizedGene(gene.id, language) ?? gene, [gene, language])
  const label = s.visuals.gene

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-2"><Badge tone="teal">{m.category}</Badge><Badge tone="blue">{label.referenceBadge}</Badge><button onClick={() => toggleBookmark('gene', gene.id)} className={`ms-auto inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${saved ? 'border-[#138A83] bg-teal-50 text-[#138A83]' : 'border-slate-200 bg-white text-slate-600 hover:border-[#138A83]/40'}`} aria-pressed={saved}><Bookmark size={14} fill={saved ? 'currentColor' : 'none'} />{saved ? s.common.saved : label.saveMarker}</button></div>
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
        <div className="eyebrow mb-2">{label.identifier}</div>
        <div className="science-mono break-all text-2xl font-semibold tracking-[-0.02em] text-[#16324F]">{m.name}</div>
        <div className="mt-2 text-xs text-slate-500">{m.family}</div>
      </div>

      <div className="space-y-5">
        <section>
          <h3 className="mb-2 text-sm font-semibold text-[#16324F]">{label.functionTitle}</h3>
          <p className="text-sm leading-6 text-slate-600">{m.function}</p>
        </section>
        <section>
          <h3 className="mb-2 text-sm font-semibold text-[#16324F]">{label.mechanismTitle}</h3>
          <p className="text-sm leading-6 text-slate-600">{m.mechanismSummary}</p>
        </section>
        <section>
          <h3 className="mb-2 text-sm font-semibold text-[#16324F]">{label.classesTitle}</h3>
          <div className="flex flex-wrap gap-2">{m.antimicrobialClasses.map((item) => <Badge key={item}>{item}</Badge>)}</div>
        </section>
        <section>
          <h3 className="mb-2 text-sm font-semibold text-[#16324F]">{label.oneHealthTitle}</h3>
          <p className="text-sm leading-6 text-slate-600">{m.oneHealth}</p>
        </section>
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
          <div className="flex gap-2.5"><Info size={17} className="mt-0.5 shrink-0 text-[#A77522]" /><div><h3 className="text-xs font-semibold text-amber-900">{label.boundaryTitle}</h3><p className="mt-1.5 text-xs leading-5 text-amber-900/80">{m.interpretationNote}</p></div></div>
        </div>
        <section className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="mb-3 flex items-center gap-2"><FlaskConical size={16} className="text-[#6686A5]" /><h3 className="text-xs font-semibold text-[#16324F]">{label.triadTitle}</h3></div>
          <div className="grid gap-2 text-[11px] leading-5 text-slate-600 sm:grid-cols-3">
            <div className="rounded-lg bg-slate-50 p-3"><strong className="mb-1 block text-slate-700">{label.presence}</strong>{label.presenceBody}</div>
            <div className="rounded-lg bg-slate-50 p-3"><strong className="mb-1 block text-slate-700">{label.expression}</strong>{label.expressionBody}</div>
            <div className="rounded-lg bg-slate-50 p-3"><strong className="mb-1 block text-slate-700">{label.phenotype}</strong>{label.phenotypeBody}</div>
          </div>
        </section>
        <ScientificEvidence evidence={m} />
        <div className="flex gap-2.5 border-t border-slate-200 pt-4 text-[11px] leading-5 text-slate-500"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-[#138A83]" /> {label.footer}</div>
      </div>
    </div>
  )
}
