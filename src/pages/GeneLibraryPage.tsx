import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowRight, Dna, Info, Library, Search, SlidersHorizontal, X } from 'lucide-react'
import { PageHeader, Badge } from '../components/Logo'
import { useExperience } from '../context/useExperience'
import { Drawer, EmptyState } from '../components/UI'
import { GeneDetail } from '../components/GeneDetail'
import { genes, geneCategories, geneFamilies } from '../data/genes'
import { TermHint } from '../components/Experience'
import { termToExplanation } from '../data/glossary'
import { localizedGenes, localizedGlossaryTerm } from '../data/localized'
import { matchesGeneFilters } from '../lib/filtering'
import { useLanguage } from '../i18n/LanguageContext'
import type { Gene } from '../types'

/**
 * The filter vocabulary is the canonical English one carried by the curated records and the
 * `?category=` / `?family=` links, so a deep link survives a language switch. Only the labels a
 * visitor reads are translated, and the two sentinels are never rendered raw.
 */
const ALL_CATEGORIES = 'All categories'
const ALL_FAMILIES = 'All families'

export function GeneLibraryPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedGene, setSelectedGene] = useState<Gene | null>(null)
  const { s, t, isUrdu, language } = useLanguage()
  const gl = s.explore.geneLibrary
  const query = (searchParams.get('search') ?? '').slice(0, 120)
  const requestedCategory = searchParams.get('category')
  const requestedFamily = searchParams.get('family')
  const category = requestedCategory && geneCategories.includes(requestedCategory) ? requestedCategory : ALL_CATEGORIES
  const family = requestedFamily && geneFamilies.includes(requestedFamily) ? requestedFamily : ALL_FAMILIES

  const localizedGeneList = useMemo(() => localizedGenes(language), [language])

  /** Canonical English category or family -> the wording used for it in the active language. */
  const labelFor = useMemo(() => {
    const map = new Map<string, string>()
    genes.forEach((gene, index) => {
      const local = localizedGeneList[index]
      if (!local) return
      map.set(gene.category, local.category)
      map.set(gene.family, local.family)
    })
    return (value: string) => map.get(value) ?? value
  }, [localizedGeneList])

  const updateFilter = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams)
    if (!value || value === ALL_CATEGORIES || value === ALL_FAMILIES) next.delete(key)
    else next.set(key, value)
    setSearchParams(next, { replace: true })
  }

  useEffect(() => {
    if ((category === ALL_CATEGORIES && requestedCategory) || (family === ALL_FAMILIES && requestedFamily)) {
      const next = new URLSearchParams(searchParams)
      if (category === ALL_CATEGORIES) next.delete('category')
      if (family === ALL_FAMILIES) next.delete('family')
      setSearchParams(next, { replace: true })
    }
  }, [category, family, requestedCategory, requestedFamily, searchParams, setSearchParams])

  const filteredGenes = localizedGeneList.filter((gene, index) => {
    const canonical = genes[index]
    // Prose is matched in the active language, while category and family keep their canonical
    // values so the same filter choice returns the same records in either script.
    return matchesGeneFilters({ ...gene, category: canonical.category, family: canonical.family }, { query, category, family })
  })

  const reset = () => setSearchParams({}, { replace: true })
  const { isSimple } = useExperience()

  return (
    <div>
      <PageHeader
        eyebrow={isSimple ? s.pages.genes.title : gl.eyebrowScientific}
        title={isSimple ? gl.titleSimple : gl.titleScientific}
        description={isSimple ? gl.introSimple : gl.introScientific}
        actions={<Badge tone="teal"><Library size={12} /> {t(gl.entryCount, { count: genes.length })}</Badge>}
      />

      <div data-rovi="genes-filters" className="mb-6 grid gap-3 md:grid-cols-[minmax(0,1fr)_200px_220px]">
        <div data-rovi="genes-search" className="relative">
          <Search size={17} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={query} maxLength={120} onChange={(event) => updateFilter('search', event.target.value.slice(0, 120))} placeholder={gl.searchPlaceholder} className="h-11 w-full rounded-lg border border-slate-300 bg-white ps-10 pe-10 text-sm text-[#16324F] placeholder:text-slate-400 focus:border-[#138A83]" aria-label={gl.searchAria} />
          {query && <button onClick={() => updateFilter('search', '')} className="absolute end-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-100" aria-label={gl.clearAria}><X size={15} /></button>}
        </div>
        <div className="relative">
          <SlidersHorizontal size={15} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <select value={category} onChange={(event) => updateFilter('category', event.target.value)} className="h-11 w-full appearance-none rounded-lg border border-slate-300 bg-white ps-9 pe-8 text-xs text-slate-700 focus:border-[#138A83]" aria-label={gl.categoryAria}><option value={ALL_CATEGORIES}>{gl.allCategories}</option>{geneCategories.map((item) => <option key={item} value={item}>{labelFor(item)}</option>)}</select>
        </div>
        <select value={family} onChange={(event) => updateFilter('family', event.target.value)} className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-700 focus:border-[#138A83]" aria-label={gl.familyAria}><option value={ALL_FAMILIES}>{gl.allFamilies}</option>{geneFamilies.map((item) => <option key={item} value={item}>{labelFor(item)}</option>)}</select>
      </div>

      <div data-rovi="genes-evidence" className="mb-5 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
        <Info size={18} className="mt-0.5 shrink-0 text-[#6686A5]" />
        <div><h2 className="text-xs font-semibold text-[#16324F]">{isSimple ? gl.evidenceTitleSimple : gl.evidenceTitleScientific}</h2><p className="mt-1 text-xs leading-5 text-slate-600"><Clause template={gl.presenceSentence} term={gl.presence} />{' '}<Clause template={gl.expressionSentence} term={gl.expression} />{' '}<Clause template={gl.phenotypeSentence} term={gl.phenotype} /> {gl.evidenceTail}</p>
          {isSimple && (() => { const term = localizedGlossaryTerm('resistance-gene', language); return term ? <div className="mt-3"><TermHint term={term.label} explanation={termToExplanation(term)} compact /></div> : null })()}
        </div>
      </div>

      {filteredGenes.length === 0 ? (
        <EmptyState title={gl.emptyTitle} description={gl.emptyDescription} action={<button className="btn-secondary" onClick={reset}>{gl.resetLibrary}</button>} />
      ) : (
        <section data-rovi="genes-results" className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5"><div className="text-xs font-semibold text-[#16324F]">{gl.referenceEntries}</div><div className="text-[11px] text-slate-500" aria-live="polite">{t(gl.shownCount, { shown: filteredGenes.length, total: genes.length })}</div></div>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[820px] border-collapse text-start">
              <thead><tr className={`border-b border-slate-200 bg-slate-50/70 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500 ${isUrdu ? '!tracking-normal' : ''}`}><th className="px-5 py-3">{gl.colGene}</th><th className="px-4 py-3">{gl.colFamily}</th><th className="px-4 py-3">{gl.colCategory}</th><th className="px-4 py-3">{gl.colClasses}</th><th className="px-5 py-3 text-end">{gl.colDetail}</th></tr></thead>
              <tbody>
                {filteredGenes.map((gene) => (
                  <tr key={gene.id} onClick={() => setSelectedGene(gene)} className="cursor-pointer border-b border-slate-100 transition last:border-0 hover:bg-teal-50/35">
                    <td className="px-5 py-4"><span className="science-mono text-sm font-semibold text-[#16324F]">{gene.name}</span></td>
                    <td className="px-4 py-4 text-xs text-slate-600">{gene.family}</td>
                    <td className="px-4 py-4"><span className="inline-flex rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-medium text-slate-600">{gene.category}</span></td>
                    <td className="max-w-[240px] px-4 py-4 text-xs leading-5 text-slate-600">{gene.antimicrobialClasses.join(' · ')}</td>
                    <td className="px-5 py-4 text-end"><button onClick={(event) => { event.stopPropagation(); setSelectedGene(gene) }} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#138A83] hover:underline" aria-label={t(gl.openAria, { name: gene.name })}>{s.common.open} <ArrowRight size={13} className="rtl:-scale-x-100" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="divide-y divide-slate-100 md:hidden">
            {filteredGenes.map((gene) => (
              <button key={gene.id} onClick={() => setSelectedGene(gene)} className="block w-full p-4 text-start transition hover:bg-teal-50/30">
                <div className="flex items-start justify-between gap-3"><div><div className="science-mono text-base font-semibold text-[#16324F]">{gene.name}</div><div className="mt-1 text-xs text-slate-500">{gene.family}</div></div><ArrowRight size={15} className="mt-1 text-slate-400 rtl:-scale-x-100" /></div>
                <div className="mt-3 flex flex-wrap gap-1.5"><Badge tone="teal">{gene.category}</Badge>{gene.antimicrobialClasses.slice(0, 1).map((item) => <Badge key={item}>{item}</Badge>)}</div>
              </button>
            ))}
          </div>
        </section>
      )}

      <div className="mt-6 flex items-center gap-2 text-[11px] text-slate-500"><Dna size={14} className="text-[#138A83]" /> {gl.nomenclatureNote}</div>

      <Drawer open={Boolean(selectedGene)} onClose={() => setSelectedGene(null)} title={selectedGene?.name ?? s.explore.explorer.geneDetails} subtitle={selectedGene?.family}>{selectedGene && <GeneDetail gene={selectedGene} />}</Drawer>
    </div>
  )
}

/** Renders one sentence with its leading term still emphasised, in whichever order the language needs. */
function Clause({ template, term }: { template: string; term: string }) {
  const [before = '', after = ''] = template.split('{term}')
  return <>{before}<strong>{term}</strong>{after}</>
}
