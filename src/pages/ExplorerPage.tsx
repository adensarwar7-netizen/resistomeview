import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpen, Dna, Info, Microscope, Search, SlidersHorizontal, X } from 'lucide-react'
import { PageHeader, Badge } from '../components/Logo'
import { EmptyState } from '../components/UI'
import { Drawer as DetailDrawer } from '../components/UI'
import { GeneDetail } from '../components/GeneDetail'
import { caseStudies } from '../data/cases'
import { genes, geneCategories } from '../data/genes'
import { mechanisms } from '../data/mechanisms'
import type { CaseStudy, Gene } from '../types'

export function ExplorerPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All mechanisms')
  const [antimicrobialClass, setAntimicrobialClass] = useState('All classes')
  const [selectedGene, setSelectedGene] = useState<Gene | null>(null)
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null)
  const [categoryInfo, setCategoryInfo] = useState<string | null>(null)

  const classes = useMemo(() => [...new Set(caseStudies.flatMap((item) => item.antimicrobialClasses))], [])
  const normalizedQuery = query.trim().toLowerCase()

  const filteredCases = useMemo(() => caseStudies.filter((item) => {
    const matchingGenes = genes.filter((gene) => item.geneIds.includes(gene.id))
    const searchText = [item.title, item.subtitle, item.organism, item.summary, ...matchingGenes.flatMap((gene) => [gene.name, gene.family, gene.category])].join(' ').toLowerCase()
    const mechanism = mechanisms.find((entry) => entry.id === item.mechanismId)
    return (!normalizedQuery || searchText.includes(normalizedQuery))
      && (category === 'All mechanisms' || mechanism?.title === category || matchingGenes.some((gene) => gene.category === category))
      && (antimicrobialClass === 'All classes' || item.antimicrobialClasses.includes(antimicrobialClass))
  }), [normalizedQuery, category, antimicrobialClass])

  const filteredGenes = genes.filter((gene) => !normalizedQuery || `${gene.name} ${gene.family} ${gene.category} ${gene.antimicrobialClasses.join(' ')}`.toLowerCase().includes(normalizedQuery))

  const reset = () => { setQuery(''); setCategory('All mechanisms'); setAntimicrobialClass('All classes') }
  const openCategory = (name: string) => setCategoryInfo(name)

  return (
    <div>
      <PageHeader
        eyebrow="AMR Explorer"
        title="From gene signal to research question"
        description="Explore three guided educational cases. Open a dedicated analysis page, or inspect a gene marker to understand its mechanism and interpretation boundaries."
        actions={<Badge tone="amber">Non-operational examples</Badge>}
      />

      <section className="card mb-6 p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_220px_220px]">
          <div className="relative">
            <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search cases, genes, or organisms…" className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-10 text-sm text-[#16324F] placeholder:text-slate-400 focus:border-[#138A83]" aria-label="Search AMR Explorer" />
            {query && <button onClick={() => setQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label="Clear search"><X size={15} /></button>}
          </div>
          <div className="relative">
            <SlidersHorizontal size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="h-11 w-full appearance-none rounded-lg border border-slate-300 bg-white pl-9 pr-8 text-xs text-slate-700 focus:border-[#138A83]" aria-label="Filter by mechanism">
              <option>All mechanisms</option>{geneCategories.map((item) => <option key={item}>{item}</option>)}{mechanisms.filter((item) => !geneCategories.includes(item.title)).map((item) => <option key={item.id}>{item.title}</option>)}
            </select>
          </div>
          <select value={antimicrobialClass} onChange={(event) => setAntimicrobialClass(event.target.value)} className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-700 focus:border-[#138A83]" aria-label="Filter by antimicrobial class">
            <option>All classes</option>{classes.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        <div className="mt-4 flex flex-col justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2"><span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400">Select category</span>{geneCategories.map((item) => <button key={item} onClick={() => openCategory(item)} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-medium text-slate-600 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800">{item}</button>)}</div>
          <span className="shrink-0 text-[11px] text-slate-500">{filteredCases.length} of {caseStudies.length} cases</span>
        </div>
      </section>

      {filteredCases.length === 0 ? (
        <EmptyState title="No matching cases" description="Try a broader gene name, a different mechanism, or reset the current filters." action={<button className="btn-secondary" onClick={reset}>Reset filters</button>} />
      ) : (
        <div className="grid gap-5 lg:grid-cols-3">
          {filteredCases.map((item) => {
            const mechanism = mechanisms.find((entry) => entry.id === item.mechanismId)!
            return (
              <article key={item.id} className="card group flex flex-col overflow-hidden transition duration-200 hover:-translate-y-0.5 hover:shadow-lg">
                <div className="h-1" style={{ background: item.accent }} />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between"><span className="science-mono text-xs font-semibold text-slate-400">CASE {item.number}</span><button onClick={() => setSelectedCase(item)} className="icon-button h-8 w-8" aria-label={`Quick view ${item.title}`}><Info size={16} /></button></div>
                  <h2 className="min-h-[52px] text-lg font-semibold leading-6 tracking-[-0.02em] text-[#16324F]">{item.title}</h2>
                  <p className="mt-2 min-h-[40px] text-xs leading-5 text-slate-500">{item.subtitle}</p>
                  <div className="mt-5 rounded-lg bg-[#F8FAFC] p-3"><div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-400"><Microscope size={12} /> Organism context</div><div className="text-xs leading-5 text-slate-700">{item.organism}</div></div>
                  <div className="mt-4"><div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-400"><Dna size={12} /> Gene examples</div><div className="flex flex-wrap gap-1.5">{item.geneIds.map((id) => { const gene = genes.find((entry) => entry.id === id)!; return <button key={id} onClick={() => setSelectedGene(gene)} className="science-mono rounded-md border border-teal-200 bg-teal-50 px-2 py-1 text-[11px] font-semibold text-teal-800 transition hover:bg-teal-100">{gene.name}</button> })}</div></div>
                  <div className="mt-4 flex flex-wrap gap-1.5"><Badge tone="neutral">{mechanism.shortTitle}</Badge>{item.antimicrobialClasses.slice(0, 1).map((name) => <Badge key={name} tone="blue">{name}</Badge>)}</div>
                  <p className="mt-4 line-clamp-3 text-xs leading-5 text-slate-600">{item.summary}</p>
                  <button onClick={() => navigate(`/explorer/case/${item.id}`)} className="btn-primary mt-6 w-full">Open analysis <ArrowRight size={15} /></button>
                </div>
              </article>
            )
          })}
        </div>
      )}

      <section className="mt-8">
        <div className="mb-4 flex items-end justify-between gap-3"><div><h2 className="text-base font-semibold text-[#16324F]">Gene marker index</h2><p className="mt-1 text-xs text-slate-500">{filteredGenes.length} matching entries · select an identifier for details</p></div><BookOpen size={17} className="text-slate-400" /></div>
        <div className="flex flex-wrap gap-2">{filteredGenes.map((gene) => <button key={gene.id} onClick={() => setSelectedGene(gene)} className="science-mono rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#16324F] transition hover:border-[#138A83] hover:bg-teal-50 hover:text-[#138A83]">{gene.name}</button>)}</div>
      </section>

      <DetailDrawer open={Boolean(selectedGene)} onClose={() => setSelectedGene(null)} title={selectedGene?.name ?? 'Gene details'} subtitle="Curated educational gene reference">{selectedGene && <GeneDetail gene={selectedGene} />}</DetailDrawer>
      <DetailDrawer open={Boolean(selectedCase)} onClose={() => setSelectedCase(null)} title={selectedCase?.title ?? 'Case overview'} subtitle={selectedCase?.organism}>
        {selectedCase && <div className="space-y-5"><Badge tone="teal">Case {selectedCase.number}</Badge><p className="text-sm leading-6 text-slate-600">{selectedCase.summary}</p><div><h3 className="mb-2 text-sm font-semibold text-[#16324F]">Scientific explanation</h3><p className="text-sm leading-6 text-slate-600">{selectedCase.explanation}</p></div><div><h3 className="mb-2 text-sm font-semibold text-[#16324F]">One Health relevance</h3><p className="text-sm leading-6 text-slate-600">{selectedCase.oneHealth}</p></div><button className="btn-primary w-full" onClick={() => { navigate(`/explorer/case/${selectedCase.id}`); setSelectedCase(null) }}>Open full analysis <ArrowRight size={15} /></button></div>}
      </DetailDrawer>
      <DetailDrawer open={Boolean(categoryInfo)} onClose={() => setCategoryInfo(null)} title={categoryInfo ?? 'Category'} subtitle="Mechanism category overview">
        {categoryInfo && (() => { const matching = genes.filter((gene) => gene.category === categoryInfo); const mechanism = mechanisms.find((item) => item.title === categoryInfo); return <div className="space-y-5"><p className="text-sm leading-6 text-slate-600">{mechanism?.description ?? 'This category groups genes that contribute to resistance through a shared high-level biological process.'}</p>{mechanism && <div className="rounded-lg border border-slate-200 bg-white p-4"><div className="eyebrow mb-2">Biological significance</div><p className="text-xs leading-5 text-slate-600">{mechanism.significance}</p></div>}<div><h3 className="mb-3 text-sm font-semibold text-[#16324F]">Library examples ({matching.length})</h3><div className="space-y-2">{matching.map((gene) => <button key={gene.id} onClick={() => { setCategoryInfo(null); setSelectedGene(gene) }} className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white p-3 text-left"><div><div className="science-mono text-sm font-semibold text-[#16324F]">{gene.name}</div><div className="mt-1 text-[11px] text-slate-500">{gene.family}</div></div><ArrowRight size={15} className="text-slate-400" /></button>)}</div></div><button className="btn-secondary w-full" onClick={() => { setCategory(categoryInfo); setCategoryInfo(null); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Filter cases by this category</button></div> })()}
      </DetailDrawer>
    </div>
  )
}
