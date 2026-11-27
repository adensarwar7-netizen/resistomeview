import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowRight, Dna, Info, Library, Search, SlidersHorizontal, X } from 'lucide-react'
import { PageHeader, Badge } from '../components/Logo'
import { useExperience } from '../context/useExperience'
import { Drawer, EmptyState } from '../components/UI'
import { GeneDetail } from '../components/GeneDetail'
import { genes, geneCategories, geneFamilies } from '../data/genes'
import { matchesGeneFilters } from '../lib/filtering'
import type { Gene } from '../types'

export function GeneLibraryPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedGene, setSelectedGene] = useState<Gene | null>(null)
  const query = (searchParams.get('search') ?? '').slice(0, 120)
  const requestedCategory = searchParams.get('category')
  const requestedFamily = searchParams.get('family')
  const category = requestedCategory && geneCategories.includes(requestedCategory) ? requestedCategory : 'All categories'
  const family = requestedFamily && geneFamilies.includes(requestedFamily) ? requestedFamily : 'All families'

  const updateFilter = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams)
    if (!value || value.startsWith('All ')) next.delete(key)
    else next.set(key, value)
    setSearchParams(next, { replace: true })
  }

  useEffect(() => {
    if ((category === 'All categories' && requestedCategory) || (family === 'All families' && requestedFamily)) {
      const next = new URLSearchParams(searchParams)
      if (category === 'All categories') next.delete('category')
      if (family === 'All families') next.delete('family')
      setSearchParams(next, { replace: true })
    }
  }, [category, family, requestedCategory, requestedFamily, searchParams, setSearchParams])

  const filteredGenes = genes.filter((gene) => matchesGeneFilters(gene, { query, category, family }))

  const reset = () => setSearchParams({}, { replace: true })
  const { isSimple } = useExperience()

  return (
    <div>
      <PageHeader
        eyebrow={isSimple ? 'Explore resistance' : 'Molecular gene library'}
        title={isSimple ? 'Genes linked to medicine resistance' : 'A reference library with interpretation boundaries'}
        description={isSimple
          ? 'Each entry explains what the gene does, which medicines it affects, and how far the evidence goes. Identifiers, datasets, and references are one click away.'
          : 'Search representative resistance determinants by identifier, mechanism, family, or antimicrobial class. Select any gene for a structured educational summary.'}
        actions={<Badge tone="teal"><Library size={12} /> {genes.length} curated entries</Badge>}
      />

      <div data-rovi="genes-filters" className="mb-6 grid gap-3 md:grid-cols-[minmax(0,1fr)_200px_220px]">
        <div data-rovi="genes-search" className="relative">
          <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={query} maxLength={120} onChange={(event) => updateFilter('search', event.target.value.slice(0, 120))} placeholder="Search blaCTX-M, efflux, tetracyclines…" className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-10 text-sm text-[#16324F] placeholder:text-slate-400 focus:border-[#138A83]" aria-label="Search gene library" />
          {query && <button onClick={() => updateFilter('search', '')} className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-100" aria-label="Clear gene search"><X size={15} /></button>}
        </div>
        <div className="relative">
          <SlidersHorizontal size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <select value={category} onChange={(event) => updateFilter('category', event.target.value)} className="h-11 w-full appearance-none rounded-lg border border-slate-300 bg-white pl-9 pr-8 text-xs text-slate-700 focus:border-[#138A83]" aria-label="Filter genes by category"><option>All categories</option>{geneCategories.map((item) => <option key={item}>{item}</option>)}</select>
        </div>
        <select value={family} onChange={(event) => updateFilter('family', event.target.value)} className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-700 focus:border-[#138A83]" aria-label="Filter genes by family"><option>All families</option>{geneFamilies.map((item) => <option key={item}>{item}</option>)}</select>
      </div>

      <div data-rovi="genes-evidence" className="mb-5 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
        <Info size={18} className="mt-0.5 shrink-0 text-[#6686A5]" />
        <div><h2 className="text-xs font-semibold text-[#16324F]">{isSimple ? 'Three different kinds of finding' : 'Three different kinds of evidence'}</h2><p className="mt-1 text-xs leading-5 text-slate-600"><strong>Presence</strong> asks whether a determinant is detected. <strong>Expression</strong> asks whether it is active. <strong>Phenotype</strong> asks what the organism does under defined laboratory conditions. One does not automatically prove the next.</p></div>
      </div>

      {filteredGenes.length === 0 ? (
        <EmptyState title="No genes match these filters" description="Try a different identifier, clear the family filter, or reset the library view." action={<button className="btn-secondary" onClick={reset}>Reset library</button>} />
      ) : (
        <section data-rovi="genes-results" className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5"><div className="text-xs font-semibold text-[#16324F]">Reference entries</div><div className="text-[11px] text-slate-500" aria-live="polite">{filteredGenes.length} of {genes.length} shown</div></div>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <thead><tr className="border-b border-slate-200 bg-slate-50/70 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500"><th className="px-5 py-3">Gene identifier</th><th className="px-4 py-3">Family</th><th className="px-4 py-3">Resistance category</th><th className="px-4 py-3">Relevant classes</th><th className="px-5 py-3 text-right">Detail</th></tr></thead>
              <tbody>
                {filteredGenes.map((gene) => (
                  <tr key={gene.id} onClick={() => setSelectedGene(gene)} className="cursor-pointer border-b border-slate-100 transition last:border-0 hover:bg-teal-50/35">
                    <td className="px-5 py-4"><span className="science-mono text-sm font-semibold text-[#16324F]">{gene.name}</span></td>
                    <td className="px-4 py-4 text-xs text-slate-600">{gene.family}</td>
                    <td className="px-4 py-4"><span className="inline-flex rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-medium text-slate-600">{gene.category}</span></td>
                    <td className="max-w-[240px] px-4 py-4 text-xs leading-5 text-slate-600">{gene.antimicrobialClasses.join(' · ')}</td>
                    <td className="px-5 py-4 text-right"><button onClick={(event) => { event.stopPropagation(); setSelectedGene(gene) }} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#138A83] hover:underline" aria-label={`Open ${gene.name} details`}>Open <ArrowRight size={13} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="divide-y divide-slate-100 md:hidden">
            {filteredGenes.map((gene) => (
              <button key={gene.id} onClick={() => setSelectedGene(gene)} className="block w-full p-4 text-left transition hover:bg-teal-50/30">
                <div className="flex items-start justify-between gap-3"><div><div className="science-mono text-base font-semibold text-[#16324F]">{gene.name}</div><div className="mt-1 text-xs text-slate-500">{gene.family}</div></div><ArrowRight size={15} className="mt-1 text-slate-400" /></div>
                <div className="mt-3 flex flex-wrap gap-1.5"><Badge tone="teal">{gene.category}</Badge>{gene.antimicrobialClasses.slice(0, 1).map((item) => <Badge key={item}>{item}</Badge>)}</div>
              </button>
            ))}
          </div>
        </section>
      )}

      <div className="mt-6 flex items-center gap-2 text-[11px] text-slate-500"><Dna size={14} className="text-[#138A83]" /> Gene nomenclature can vary by database and allele. Always confirm identifiers against the source record.</div>

      <Drawer open={Boolean(selectedGene)} onClose={() => setSelectedGene(null)} title={selectedGene?.name ?? 'Gene details'} subtitle={selectedGene?.family}>{selectedGene && <GeneDetail gene={selectedGene} />}</Drawer>
    </div>
  )
}
