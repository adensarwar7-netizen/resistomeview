import { Bookmark, FlaskConical, Info, ShieldCheck } from 'lucide-react'
import type { Gene } from '../types'
import { Badge } from './Logo'
import { ScientificEvidence } from './ScientificEvidence'
import { useWorkspace } from '../context/WorkspaceContext'

export function GeneDetail({ gene }: { gene: Gene }) {
  const { toggleBookmark, isBookmarked } = useWorkspace()
  const saved = isBookmarked('gene', gene.id)

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-2"><Badge tone="teal">{gene.category}</Badge><Badge tone="blue">Reference gene</Badge><button onClick={() => toggleBookmark('gene', gene.id)} className={`ml-auto inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${saved ? 'border-[#138A83] bg-teal-50 text-[#138A83]' : 'border-slate-200 bg-white text-slate-600 hover:border-[#138A83]/40'}`} aria-pressed={saved}><Bookmark size={14} fill={saved ? 'currentColor' : 'none'} />{saved ? 'Saved' : 'Save marker'}</button></div>
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
        <div className="eyebrow mb-2">Gene identifier</div>
        <div className="science-mono break-all text-2xl font-semibold tracking-[-0.02em] text-[#16324F]">{gene.name}</div>
        <div className="mt-2 text-xs text-slate-500">{gene.family}</div>
      </div>

      <div className="space-y-5">
        <section>
          <h3 className="mb-2 text-sm font-semibold text-[#16324F]">General biological function</h3>
          <p className="text-sm leading-6 text-slate-600">{gene.function}</p>
        </section>
        <section>
          <h3 className="mb-2 text-sm font-semibold text-[#16324F]">High-level molecular mechanism</h3>
          <p className="text-sm leading-6 text-slate-600">{gene.mechanismSummary}</p>
        </section>
        <section>
          <h3 className="mb-2 text-sm font-semibold text-[#16324F]">Relevant antimicrobial classes</h3>
          <div className="flex flex-wrap gap-2">{gene.antimicrobialClasses.map((item) => <Badge key={item}>{item}</Badge>)}</div>
        </section>
        <section>
          <h3 className="mb-2 text-sm font-semibold text-[#16324F]">One Health context</h3>
          <p className="text-sm leading-6 text-slate-600">{gene.oneHealth}</p>
        </section>
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
          <div className="flex gap-2.5"><Info size={17} className="mt-0.5 shrink-0 text-[#A77522]" /><div><h3 className="text-xs font-semibold text-amber-900">Interpretation boundary</h3><p className="mt-1.5 text-xs leading-5 text-amber-900/80">{gene.interpretationNote}</p></div></div>
        </div>
        <section className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="mb-3 flex items-center gap-2"><FlaskConical size={16} className="text-[#6686A5]" /><h3 className="text-xs font-semibold text-[#16324F]">Presence ≠ expression ≠ phenotype</h3></div>
          <div className="grid gap-2 text-[11px] leading-5 text-slate-600 sm:grid-cols-3">
            <div className="rounded-lg bg-slate-50 p-3"><strong className="mb-1 block text-slate-700">Presence</strong>A DNA-level detection of the determinant.</div>
            <div className="rounded-lg bg-slate-50 p-3"><strong className="mb-1 block text-slate-700">Expression</strong>Evidence that the gene is transcribed or translated.</div>
            <div className="rounded-lg bg-slate-50 p-3"><strong className="mb-1 block text-slate-700">Phenotype</strong>Measured susceptibility or resistance for a specified organism–drug pair under defined test conditions.</div>
          </div>
        </section>
        <ScientificEvidence evidence={gene} />
        <div className="flex gap-2.5 border-t border-slate-200 pt-4 text-[11px] leading-5 text-slate-500"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-[#138A83]" /> Educational summary only. Gene detection should be interpreted by qualified professionals using organism context and validated phenotypic methods.</div>
      </div>
    </div>
  )
}
