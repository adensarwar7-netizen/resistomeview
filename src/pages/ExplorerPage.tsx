import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpen, Dna, Info, Microscope, Search, SlidersHorizontal, X } from 'lucide-react'
import { PageHeader, Badge } from '../components/Logo'
import { useExperience } from '../context/useExperience'
import { EmptyState } from '../components/UI'
import { Drawer as DetailDrawer } from '../components/UI'
import { GeneDetail } from '../components/GeneDetail'
import { caseStudies } from '../data/cases'
import { genes, geneCategories } from '../data/genes'
import { mechanisms } from '../data/mechanisms'
import { localizedCases, localizedGenes, localizedMechanisms } from '../data/localized'
import { useLanguage } from '../i18n/LanguageContext'
import type { CaseStudy, Gene } from '../types'

/**
 * Filter values stay in the canonical English vocabulary of the curated records so the URL,
 * the cross-page links and every equality check keep working. Only the labels the visitor reads
 * follow the active language. The two sentinels are state values, never rendered raw.
 */
const ALL_MECHANISMS = 'All mechanisms'
const ALL_CLASSES = 'All classes'

export function ExplorerPage() {
  const navigate = useNavigate()
  const { s, t, isUrdu, language } = useLanguage()
  const { isSimple } = useExperience()
  const ex = s.explore.explorer
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(ALL_MECHANISMS)
  const [antimicrobialClass, setAntimicrobialClass] = useState(ALL_CLASSES)
  const [selectedGene, setSelectedGene] = useState<Gene | null>(null)
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null)

  const localizedGeneList = useMemo(() => localizedGenes(language), [language])
  const localizedCaseList = useMemo(() => localizedCases(language), [language])
  const localizedMechanismList = useMemo(() => localizedMechanisms(language), [language])

  /** Canonical English record value -> the same field as written in the active language. */
  const labelFor = useMemo(() => {
    const map = new Map<string, string>()
    // Mechanism titles are registered first so a gene category that shares a name with one
    // (for example "Active efflux") keeps the wording visitors see in the gene lists.
    mechanisms.forEach((item, index) => { const local = localizedMechanismList[index]; if (local) map.set(item.title, local.title) })
    genes.forEach((item, index) => {
      const local = localizedGeneList[index]
      if (!local) return
      map.set(item.category, local.category)
      map.set(item.family, local.family)
      item.antimicrobialClasses.forEach((value, position) => {
        const translated = local.antimicrobialClasses[position]
        if (translated) map.set(value, translated)
      })
    })
    caseStudies.forEach((item, index) => {
      const local = localizedCaseList[index]
      if (!local) return
      item.antimicrobialClasses.forEach((value, position) => {
        const translated = local.antimicrobialClasses[position]
        if (translated) map.set(value, translated)
      })
    })
    return (value: string) => map.get(value) ?? value
  }, [localizedGeneList, localizedCaseList, localizedMechanismList])

  const classes = useMemo(() => [...new Set(caseStudies.flatMap((item) => item.antimicrobialClasses))], [])
  const categoryOptions = useMemo(() => [...new Set([...geneCategories, ...mechanisms.map((item) => item.title)])], [])
  const normalizedQuery = query.trim().toLowerCase()

  const filteredCases = useMemo(() => localizedCaseList.filter((item, index) => {
    const canonical = caseStudies[index]
    const matchingGenes = localizedGeneList.filter((gene) => item.geneIds.includes(gene.id))
    const canonicalGenes = genes.filter((gene) => canonical.geneIds.includes(gene.id))
    const searchText = [item.title, item.subtitle, item.organism, item.summary, ...matchingGenes.flatMap((gene) => [gene.name, gene.family, gene.category])].join(' ').toLowerCase()
    const mechanismMatches = canonical.mechanismIds.some((id) => mechanisms.find((entry) => entry.id === id)?.title === category)
    return (!normalizedQuery || searchText.includes(normalizedQuery))
      && (category === ALL_MECHANISMS || mechanismMatches || canonicalGenes.some((gene) => gene.category === category))
      && (antimicrobialClass === ALL_CLASSES || canonical.antimicrobialClasses.includes(antimicrobialClass))
  }), [localizedCaseList, localizedGeneList, normalizedQuery, category, antimicrobialClass])

  const filteredGenes = useMemo(() => {
    const selectedMechanism = mechanisms.find((item) => item.title === category)
    return localizedGeneList.filter((gene, index) => {
      const canonical = genes[index]
      const searchText = `${gene.name} ${gene.family} ${gene.category} ${gene.antimicrobialClasses.join(' ')} ${gene.function}`.toLowerCase()
      const categoryMatches = category === ALL_MECHANISMS
        || canonical.category === category
        || Boolean(selectedMechanism?.markers.some((marker) => marker.toLowerCase().includes(canonical.name.toLowerCase())))
      return (!normalizedQuery || searchText.includes(normalizedQuery))
        && categoryMatches
        && (antimicrobialClass === ALL_CLASSES || canonical.antimicrobialClasses.some((item) => item === antimicrobialClass || item.includes(antimicrobialClass)))
    })
  }, [localizedGeneList, normalizedQuery, category, antimicrobialClass])

  const reset = () => { setQuery(''); setCategory(ALL_MECHANISMS); setAntimicrobialClass(ALL_CLASSES) }

  return (
    <div>
      <PageHeader
        eyebrow={isSimple ? s.pages.explorer.title : s.nav.amrExplorer}
        title={isSimple ? ex.titleSimple : ex.titleScientific}
        description={isSimple ? ex.introSimple : ex.introScientific}
        actions={<Badge tone="amber">{isSimple ? ex.badgeSimple : ex.badgeScientific}</Badge>}
      />

      <section data-rovi="explorer-search" className="card mb-6 p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_220px_220px]">
          <div className="relative">
            <Search size={17} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value.slice(0, 120))} maxLength={120} placeholder={ex.searchPlaceholder} className="h-11 w-full rounded-lg border border-slate-300 bg-white ps-10 pe-10 text-sm text-[#16324F] placeholder:text-slate-400 focus:border-[#138A83]" aria-label={ex.searchAria} />
            {query && <button onClick={() => setQuery('')} className="absolute end-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label={ex.clearSearchAria}><X size={15} /></button>}
          </div>
          <div className="relative">
            <SlidersHorizontal size={15} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="h-11 w-full appearance-none rounded-lg border border-slate-300 bg-white ps-9 pe-8 text-xs text-slate-700 focus:border-[#138A83]" aria-label={ex.mechanismAria}>
              <option value={ALL_MECHANISMS}>{ex.allMechanisms}</option>{categoryOptions.map((item) => <option key={item} value={item}>{labelFor(item)}</option>)}
            </select>
          </div>
          <select value={antimicrobialClass} onChange={(event) => setAntimicrobialClass(event.target.value)} className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-700 focus:border-[#138A83]" aria-label={ex.classAria}>
            <option value={ALL_CLASSES}>{ex.allClasses}</option>{classes.map((item) => <option key={item} value={item}>{labelFor(item)}</option>)}
          </select>
        </div>
        <div className="mt-4 flex flex-col justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2"><span className={`me-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400 ${isUrdu ? '!tracking-normal' : ''}`}>{ex.geneCategoryLabel}</span>{geneCategories.map((item) => <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={`rounded-full border px-2.5 py-1 text-[10px] font-medium transition ${category === item ? 'border-[#138A83] bg-teal-50 text-teal-800' : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800'}`}>{labelFor(item)}</button>)}</div>
          <span className="shrink-0 text-[11px] text-slate-500" aria-live="polite">{t(ex.resultCount, { cases: filteredCases.length, total: caseStudies.length, genes: filteredGenes.length })}</span>
        </div>
      </section>

      {filteredCases.length === 0 ? (
        <EmptyState title={ex.emptyTitle} description={ex.emptyDescription} action={<button className="btn-secondary" onClick={reset}>{ex.resetFilters}</button>} />
      ) : (
        <div data-rovi="explorer-cases" className="grid gap-5 lg:grid-cols-3">
          {filteredCases.map((item) => {
            const caseMechanisms = item.mechanismIds.flatMap((id) => {
              const mechanism = localizedMechanismList.find((entry) => entry.id === id)
              return mechanism ? [mechanism] : []
            })
            return (
              <article key={item.id} className="card group flex flex-col overflow-hidden transition duration-200 hover:-translate-y-0.5 hover:shadow-lg">
                <div className="h-1" style={{ background: item.accent }} />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between"><span className="science-mono text-xs font-semibold text-slate-400">{t(ex.caseTag, { number: item.number })}</span><button onClick={() => setSelectedCase(item)} className="icon-button h-8 w-8" aria-label={t(ex.quickViewAria, { title: item.title })}><Info size={16} /></button></div>
                  <h2 className={`min-h-[52px] text-lg font-semibold leading-6 tracking-[-0.02em] text-[#16324F] rtl:!leading-[1.8] ${isUrdu ? '!tracking-normal' : ''}`}>{item.title}</h2>
                  <p className="mt-2 min-h-[40px] text-xs leading-5 text-slate-500">{item.subtitle}</p>
                  <div className="mt-5 rounded-lg bg-[#F8FAFC] p-3"><div className={`mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-400 ${isUrdu ? '!tracking-normal' : ''}`}><Microscope size={12} /> {ex.organismContext}</div><div className="text-xs leading-5 text-slate-700">{item.organism}</div></div>
                  <div className="mt-4"><div className={`mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-400 ${isUrdu ? '!tracking-normal' : ''}`}><Dna size={12} /> {ex.geneExamples}</div><div className="flex flex-wrap gap-1.5">{item.geneIds.flatMap((id) => { const gene = localizedGeneList.find((entry) => entry.id === id); return gene ? [<button key={id} onClick={() => setSelectedGene(gene)} className="science-mono rounded-md border border-teal-200 bg-teal-50 px-2 py-1 text-[11px] font-semibold text-teal-800 transition hover:bg-teal-100">{gene.name}</button>] : [] })}</div></div>
                  <div className="mt-4 flex flex-wrap gap-1.5">{caseMechanisms.map((mechanism) => <Badge key={mechanism.id} tone="neutral">{mechanism.shortTitle}</Badge>)}{item.antimicrobialClasses.slice(0, 1).map((name) => <Badge key={name} tone="blue">{name}</Badge>)}</div>
                  <p className="mt-4 line-clamp-3 text-xs leading-5 text-slate-600">{item.summary}</p>
                  <button onClick={() => navigate(`/explorer/case/${item.id}`)} className="btn-primary mt-6 w-full">{ex.openAnalysis} <ArrowRight size={15} className="rtl:-scale-x-100" /></button>
                </div>
              </article>
            )
          })}
        </div>
      )}

      <section data-rovi="explorer-markers" className="mt-8">
        <div className="mb-4 flex items-end justify-between gap-3"><div><h2 className="text-base font-semibold text-[#16324F]">{isSimple ? ex.markersSimple : ex.markersScientific}</h2><p className="mt-1 text-xs text-slate-500">{t(ex.markerCount, { count: filteredGenes.length })}</p></div><BookOpen size={17} className="text-slate-400" /></div>
        <div className="flex flex-wrap gap-2">{filteredGenes.map((gene) => <button key={gene.id} onClick={() => setSelectedGene(gene)} className="science-mono rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#16324F] transition hover:border-[#138A83] hover:bg-teal-50 hover:text-[#138A83]">{gene.name}</button>)}</div>
      </section>

      <DetailDrawer open={Boolean(selectedGene)} onClose={() => setSelectedGene(null)} title={selectedGene?.name ?? ex.geneDetails} subtitle={ex.geneDrawerSubtitle}>{selectedGene && <GeneDetail gene={selectedGene} />}</DetailDrawer>
      <DetailDrawer open={Boolean(selectedCase)} onClose={() => setSelectedCase(null)} title={selectedCase?.title ?? ex.caseOverview} subtitle={selectedCase?.organism}>
        {selectedCase && <div className="space-y-5"><Badge tone="teal">{t(ex.caseBadge, { number: selectedCase.number })}</Badge><p className="text-sm leading-6 text-slate-600">{selectedCase.summary}</p><div><h3 className="mb-2 text-sm font-semibold text-[#16324F]">{ex.scientificExplanation}</h3><p className="text-sm leading-6 text-slate-600">{selectedCase.explanation}</p></div><div><h3 className="mb-2 text-sm font-semibold text-[#16324F]">{ex.oneHealthRelevance}</h3><p className="text-sm leading-6 text-slate-600">{selectedCase.oneHealth}</p></div><button className="btn-primary w-full" onClick={() => { navigate(`/explorer/case/${selectedCase.id}`); setSelectedCase(null) }}>{s.pages.explorer.openAnalysis} <ArrowRight size={15} className="rtl:-scale-x-100" /></button></div>}
      </DetailDrawer>
    </div>
  )
}
