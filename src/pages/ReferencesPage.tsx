import { useSearchParams } from 'react-router-dom'
import { BookOpen, CheckCircle2, Database, ExternalLink, FileText, Search, ShieldCheck } from 'lucide-react'
import { PageHeader, Badge } from '../components/Logo'
import { EmptyState } from '../components/UI'
import { references } from '../data/references'
import { genes } from '../data/genes'
import { mechanisms } from '../data/mechanisms'
import { caseStudies } from '../data/cases'
import { guideSections } from '../data/education'
import { healthSectors } from '../data/oneHealth'
import { matchesReferenceQuery } from '../lib/filtering'
import { useExperience } from '../context/useExperience'

export function ReferencesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = (searchParams.get('search') ?? '').slice(0, 120)
  const setQuery = (value: string) => {
    const next = new URLSearchParams(searchParams)
    if (!value) next.delete('search')
    else next.set('search', value)
    setSearchParams(next, { replace: true })
  }
  const filtered = references.filter((reference) => matchesReferenceQuery(reference, query))
  const { isSimple } = useExperience()

  return (
    <div>
      <PageHeader
        eyebrow={isSimple ? 'Sources and about this app' : 'References & About'}
        title={isSimple ? 'Where this information comes from' : 'Transparent sources. Clear educational boundaries.'}
        description={isSimple
          ? 'ResistomeView is a teaching tool, not a clinical database. These are the sources behind its summaries, and a plain statement of what it can and cannot tell you. Numbers shown for teaching are labelled where they are invented.'
          : 'ResistomeView is a curated teaching environment, not a clinical database. Its scientific summaries are informed by authoritative resources and its illustrative values are explicitly labeled.'}
        actions={<Badge tone="teal"><ShieldCheck size={12} /> Educational use only</Badge>}
      />

      <section data-rovi="references-about" className="mb-8 grid gap-4 md:grid-cols-3">
        <article className="card p-5"><div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-[#138A83]"><BookOpen size={19} /></div><h2 className="text-sm font-semibold text-[#16324F]">Curated, not exhaustive</h2><p className="mt-2 text-xs leading-6 text-slate-600">The library and mechanisms are representative teaching selections. They are not a complete catalog of resistance determinants or phenotypes.</p></article>
        <article className="card p-5"><div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#6686A5]"><Database size={19} /></div><h2 className="text-sm font-semibold text-[#16324F]">Local by design</h2><p className="mt-2 text-xs leading-6 text-slate-600">Core content and interactions use bundled TypeScript datasets. Reference links require internet access only when a user chooses to open them.</p></article>
        <article className="card p-5"><div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-[#A77522]"><FileText size={19} /></div><h2 className="text-sm font-semibold text-[#16324F]">No operational protocols</h2><p className="mt-2 text-xs leading-6 text-slate-600">Examples remain high-level and non-operational. The application does not provide instructions for engineering resistance or optimizing resistant organisms.</p></article>
      </section>

      <section className="card mb-8 overflow-hidden">
        <div className="border-b border-slate-200 p-5 sm:p-6"><div className="eyebrow mb-2">{isSimple ? 'What is inside this app' : 'Dataset inventory'}</div><h2 className="text-lg font-semibold text-[#16324F]">{isSimple ? 'What this app contains' : 'What is bundled in this workspace'}</h2></div>
        <div className="grid grid-cols-2 divide-x divide-y divide-slate-100 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: 'Gene entries', value: genes.length },
            { label: 'Mechanisms', value: mechanisms.length },
            { label: 'Case studies', value: caseStudies.length },
            { label: 'Health sectors', value: healthSectors.length },
            { label: 'Guide topics', value: guideSections.length },
            { label: 'Sources', value: references.length },
          ].map((item) => <div key={item.label} className="p-4 text-center sm:p-5"><div className="text-2xl font-semibold tracking-[-0.03em] text-[#16324F]">{item.value}</div><div className="mt-1.5 text-[10px] leading-4 text-slate-500">{item.label}</div></div>)}
        </div>
        <div className="grid gap-px bg-slate-100 sm:grid-cols-2">
          <div className="bg-white p-5"><div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#16324F]"><CheckCircle2 size={15} className="text-[#138A83]" /> Established & context-dependent claims</div><p className="text-xs leading-6 text-slate-600">Gene functions and mechanism summaries are linked to claim-level references. Interpretation is explicitly qualified where it depends on variant, organism, method, regulation, or phenotype. Verification status is shown per source.</p></div>
          <div className="bg-white p-5"><div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#16324F]"><CheckCircle2 size={15} className="text-[#D69B36]" /> Illustrative examples</div><p className="text-xs leading-6 text-slate-600">Radar indices, MIC values, and conceptual connections are simulated for teaching. They are not surveillance statistics or clinical breakpoints.</p></div>
        </div>
      </section>

      <section data-rovi="references-list">
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><div className="eyebrow mb-2">{isSimple ? 'Where to learn more' : 'Authoritative learning resources'}</div><h2 className="text-lg font-semibold text-[#16324F]">References</h2><p className="mt-1 text-xs leading-5 text-slate-500">{filtered.length} of {references.length} sources · review dates and limitations are listed per record · external links open in a new tab</p></div><div data-rovi="references-search" className="relative w-full sm:w-72"><Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value.slice(0, 120))} maxLength={120} placeholder="Search sources or topics…" className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-xs text-[#16324F] focus:border-[#138A83]" aria-label="Search references" /></div></div>
        {filtered.length === 0 ? <EmptyState title="No matching references" description="Try searching for WHO, CARD, MIC, One Health, or mechanisms." action={<button className="btn-secondary" onClick={() => setQuery('')}>Clear search</button>} /> : <div className="grid gap-4 md:grid-cols-2">{filtered.map((reference) => (
          <a key={reference.id} href={reference.url} target="_blank" rel="noreferrer noopener" className="card group flex flex-col p-5 transition hover:-translate-y-0.5 hover:border-[#138A83]/35 hover:shadow-md">
            <div className="flex items-start justify-between gap-4"><div className="min-w-0"><div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6686A5]">{reference.organization}</div><h3 className="mt-2 text-sm font-semibold leading-6 text-[#16324F] group-hover:text-[#138A83]">{reference.title}</h3></div><ExternalLink size={16} className="mt-1 shrink-0 text-slate-400 group-hover:text-[#138A83]" /></div>
            <p className="mt-3 flex-1 text-xs leading-6 text-slate-600">{reference.description}</p>
            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-500">
              <span>{reference.sourceType}</span>
              {reference.year && <span>{reference.year}</span>}
              {reference.version && <span>Version {reference.version}</span>}
              {reference.doi && <span>DOI {reference.doi}</span>}
              {reference.validUntil && <span>Valid until {reference.validUntil}</span>}
            </div>
            <div className="mt-2 text-[9px] leading-4 text-slate-400">Reviewed {reference.reviewedAt} · {reference.verificationStatus.replaceAll('-', ' ')}</div>
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">{reference.topics.map((topic) => <Badge key={topic}>{topic}</Badge>)}</div>
            <div className="mt-3 text-[10px] leading-5 text-slate-500"><strong className="font-semibold text-slate-600">Source limitations:</strong> {reference.limitations.join(' ')}</div>
          </a>
        ))}</div>}
      </section>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-6"><div className="flex gap-3"><ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#138A83]" /><div><h2 className="text-sm font-semibold text-[#16324F]">Educational-use disclaimer</h2><p className="mt-2 text-xs leading-6 text-slate-600">ResistomeView is intended for learning and scientific literacy. It does not diagnose infections, report clinical susceptibility, prescribe treatment, or replace professional judgment. Gene presence alone does not establish phenotypic resistance. Always consult current source records, validated laboratory methods, and qualified clinical or veterinary guidance.</p></div></div></div>
    </div>
  )
}
