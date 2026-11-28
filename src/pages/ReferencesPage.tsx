import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BookOpen, CheckCircle2, Database, ExternalLink, FileText, Search, ShieldCheck } from 'lucide-react'
import { PageHeader, Badge } from '../components/Logo'
import { EmptyState } from '../components/UI'
import { localizedCases, localizedGenes, localizedMechanisms, localizedReference, localizedReferences, localizedSectors } from '../data/localized'
import { guideSections } from '../data/education'
import { matchesReferenceQuery } from '../lib/filtering'
import { useLanguage } from '../i18n/LanguageContext'
import { useExperience } from '../context/useExperience'
import type { Reference } from '../types'

export function ReferencesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = (searchParams.get('search') ?? '').slice(0, 120)
  const { s, t, isUrdu, language } = useLanguage()
  const setQuery = (value: string) => {
    const next = new URLSearchParams(searchParams)
    if (!value) next.delete('search')
    else next.set('search', value)
    setSearchParams(next, { replace: true })
  }
  const allReferences = useMemo(() => localizedReferences(language), [language])
  const geneCount = useMemo(() => localizedGenes(language).length, [language])
  const mechanismCount = useMemo(() => localizedMechanisms(language).length, [language])
  const caseCount = useMemo(() => localizedCases(language).length, [language])
  const sectorCount = useMemo(() => localizedSectors(language).length, [language])
  // Topics render in Urdu, but the filter must keep matching the underlying English record
  // (and vice versa), so each candidate is tested in both languages.
  const matches = (reference: Reference) => {
    if (matchesReferenceQuery(reference, query)) return true
    const english = localizedReference(reference.id, 'en')
    return english ? matchesReferenceQuery(english, query) : false
  }
  const filtered = allReferences.filter(matches)
  const { isSimple } = useExperience()
  const statusLabels: Record<Reference['verificationStatus'], string> = {
    'metadata-reviewed': s.science.references.statusMetadata,
    'source-excerpt-reviewed': s.science.references.statusExcerpt,
    'not-independently-verified': s.science.references.statusUnverified,
  }

  return (
    <div>
      <PageHeader
        eyebrow={isSimple ? s.science.references.eyebrowSimple : s.pages.references.title}
        title={isSimple ? s.science.references.titleSimple : s.science.references.titleScientific}
        description={isSimple ? s.science.references.descriptionSimple : s.science.references.descriptionScientific}
        actions={<Badge tone="teal"><ShieldCheck size={12} /> {s.science.references.badge}</Badge>}
      />

      <section data-rovi="references-about" className="mb-8 grid gap-4 md:grid-cols-3">
        <article className="card p-5"><div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-[#138A83]"><BookOpen size={19} /></div><h2 className="text-sm font-semibold text-[#16324F]">{s.science.references.aboutCuratedTitle}</h2><p className="mt-2 text-xs leading-6 text-slate-600">{s.science.references.aboutCuratedBody}</p></article>
        <article className="card p-5"><div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#6686A5]"><Database size={19} /></div><h2 className="text-sm font-semibold text-[#16324F]">{s.science.references.aboutLocalTitle}</h2><p className="mt-2 text-xs leading-6 text-slate-600">{s.science.references.aboutLocalBody}</p></article>
        <article className="card p-5"><div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-[#A77522]"><FileText size={19} /></div><h2 className="text-sm font-semibold text-[#16324F]">{s.science.references.aboutProtocolTitle}</h2><p className="mt-2 text-xs leading-6 text-slate-600">{s.science.references.aboutProtocolBody}</p></article>
      </section>

      <section className="card mb-8 overflow-hidden">
        <div className="border-b border-slate-200 p-5 sm:p-6"><div className="eyebrow mb-2">{isSimple ? s.science.references.inventoryEyebrowSimple : s.science.references.inventoryEyebrowScientific}</div><h2 className="text-lg font-semibold text-[#16324F]">{isSimple ? s.science.references.inventoryTitleSimple : s.science.references.inventoryTitleScientific}</h2></div>
        <div className="grid grid-cols-2 divide-x divide-y divide-slate-100 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: s.science.references.countGenes, value: geneCount },
            { label: s.science.references.countMechanisms, value: mechanismCount },
            { label: s.science.references.countCases, value: caseCount },
            { label: s.science.references.countSectors, value: sectorCount },
            { label: s.science.references.countGuide, value: guideSections.length },
            { label: s.common.sources, value: allReferences.length },
          ].map((item) => <div key={item.label} className="p-4 text-center sm:p-5"><div className={`text-2xl font-semibold tracking-[-0.03em] text-[#16324F] ${isUrdu ? '!tracking-normal' : ''}`}>{item.value}</div><div className="mt-1.5 text-[10px] leading-4 text-slate-500">{item.label}</div></div>)}
        </div>
        <div className="grid gap-px bg-slate-100 sm:grid-cols-2">
          <div className="bg-white p-5"><div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#16324F]"><CheckCircle2 size={15} className="text-[#138A83]" /> {s.science.references.establishedHeading}</div><p className="text-xs leading-6 text-slate-600">{s.science.references.establishedBody}</p></div>
          <div className="bg-white p-5"><div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#16324F]"><CheckCircle2 size={15} className="text-[#D69B36]" /> {s.science.shared.illustrativeExamples}</div><p className="text-xs leading-6 text-slate-600">{s.science.references.illustrativeBody}</p></div>
        </div>
      </section>

      <section data-rovi="references-list">
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><div className="eyebrow mb-2">{isSimple ? s.science.references.listEyebrowSimple : s.science.references.listEyebrowScientific}</div><h2 className="text-lg font-semibold text-[#16324F]">{s.science.references.listHeading}</h2><p className="mt-1 text-xs leading-5 text-slate-500">{t(s.science.references.listMeta, { shown: filtered.length, total: allReferences.length })}</p></div><div data-rovi="references-search" className="relative w-full sm:w-72"><Search size={16} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value.slice(0, 120))} maxLength={120} placeholder={s.science.references.searchPlaceholder} className="h-10 w-full rounded-lg border border-slate-300 bg-white ps-9 pe-3 text-xs text-[#16324F] focus:border-[#138A83]" aria-label={s.science.references.searchAria} /></div></div>
        {filtered.length === 0 ? <EmptyState title={s.science.references.emptyTitle} description={s.science.references.emptyDescription} action={<button className="btn-secondary" onClick={() => setQuery('')}>{s.science.references.clearSearch}</button>} /> : <div className="grid gap-4 md:grid-cols-2">{filtered.map((reference) => (
          <a key={reference.id} href={reference.url} target="_blank" rel="noreferrer noopener" className="card group flex flex-col p-5 transition hover:-translate-y-0.5 hover:border-[#138A83]/35 hover:shadow-md">
            <div className="flex items-start justify-between gap-4"><div className="min-w-0"><div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6686A5]">{reference.organization}</div><h3 className="mt-2 text-sm font-semibold leading-6 text-[#16324F] group-hover:text-[#138A83]">{reference.title}</h3></div><ExternalLink size={16} className="mt-1 shrink-0 text-slate-400 group-hover:text-[#138A83]" /></div>
            <p className="mt-3 flex-1 text-xs leading-6 text-slate-600">{reference.description}</p>
            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-500">
              <span>{reference.sourceType}</span>
              {reference.year && <span>{reference.year}</span>}
              {reference.version && <span>{t(s.science.references.versionLabel, { value: reference.version })}</span>}
              {reference.doi && <span>{t(s.science.references.doiLabel, { value: reference.doi })}</span>}
              {reference.validUntil && <span>{t(s.science.references.validUntilLabel, { value: reference.validUntil })}</span>}
            </div>
            <div className="mt-2 text-[9px] leading-4 text-slate-400">{t(s.science.references.reviewedLabel, { date: reference.reviewedAt, status: statusLabels[reference.verificationStatus] })}</div>
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">{reference.topics.map((topic) => <Badge key={topic}>{topic}</Badge>)}</div>
            <div className="mt-3 text-[10px] leading-5 text-slate-500"><strong className="font-semibold text-slate-600">{s.science.references.limitationsLabel}</strong> {reference.limitations.join(' ')}</div>
          </a>
        ))}</div>}
      </section>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-6"><div className="flex gap-3"><ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#138A83]" /><div><h2 className="text-sm font-semibold text-[#16324F]">{s.science.references.disclaimerTitle}</h2><p className="mt-2 text-xs leading-6 text-slate-600">{s.science.references.disclaimerBody}</p></div></div></div>
    </div>
  )
}
