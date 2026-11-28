import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Activity, BookOpen, CheckCircle2, ClipboardCheck, Languages, Microscope, Pill, ShieldCheck, Syringe, Users } from 'lucide-react'
import { PageHeader, Badge } from '../components/Logo'
import { MicExplorer } from '../components/MicExplorer'
import { BilingualGuide } from '../components/BilingualGuide'
import { TermHint } from '../components/Experience'
import { termToExplanation } from '../data/glossary'
import type { GlossaryTerm } from '../types'
import { localizedGlossaryTerm } from '../data/localized'
import { awareCategories, terminology } from '../data/education'
import { awareCategoryUr, terminologyUr } from '../data/ur/education'
import { localizeWith } from '../i18n/core'
import { useLanguage } from '../i18n/LanguageContext'
import { useExperience } from '../context/useExperience'

const principleIcons = [ClipboardCheck, Microscope, Pill, Activity, Syringe, Users] as const

export function StewardshipPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { isSimple } = useExperience()
  const { s, isUrdu, language } = useLanguage()
  // localized.ts exposes no education accessors yet, so the Urdu overlays for these two
  // bundled lists are applied here locally instead of importing a direct data render.
  const categories = useMemo(() => awareCategories.map((category) => localizeWith(category, awareCategoryUr[category.id], language)), [language])
  const terms = useMemo(() => terminology.map((item) => localizeWith(item, terminologyUr[item.term], language)), [language])
  const principles = [
    s.science.stewardship.principles.confirm,
    s.science.stewardship.principles.diagnostics,
    s.science.stewardship.principles.choose,
    s.science.stewardship.principles.review,
    s.science.stewardship.principles.prevent,
    s.science.stewardship.principles.measure,
  ]
  const section = searchParams.get('section') === 'guide' ? 'guide' : 'stewardship'

  const selectSection = (value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value === 'guide') next.set('section', 'guide')
    else next.delete('section')
    setSearchParams(next, { replace: true })
  }

  if (section === 'guide') {
    return (
      <div>
        <button onClick={() => selectSection('stewardship')} className="mb-6 text-xs font-semibold text-[#138A83] hover:underline">{isSimple ? s.science.stewardship.backSimple : s.science.stewardship.backScientific}</button>
        <PageHeader eyebrow={isSimple ? s.science.stewardship.guideEyebrowSimple : s.science.stewardship.guideEyebrowScientific} title={s.science.stewardship.guideTitle} description={s.science.stewardship.guideDescription} />
        <BilingualGuide />
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow={isSimple ? s.pages.stewardship.title : s.science.stewardship.eyebrowScientific}
        title={isSimple ? s.science.stewardship.titleSimple : s.science.stewardship.titleScientific}
        description={isSimple ? s.science.stewardship.descriptionSimple : s.science.stewardship.descriptionScientific}
        actions={<Badge tone="amber">{isSimple ? s.science.stewardship.badgeSimple : s.science.stewardship.badgeScientific}</Badge>}
      />

      <nav className="mb-6 inline-flex rounded-lg border border-slate-200 bg-white p-1" aria-label={s.science.stewardship.sectionsAria}>
        <button type="button" aria-current={section === 'stewardship' ? 'page' : undefined} onClick={() => selectSection('stewardship')} className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold transition ${section === 'stewardship' ? 'bg-[#16324F] text-white' : 'text-slate-600 hover:bg-slate-50'}`}><ShieldCheck size={14} /> {isSimple ? s.pages.stewardship.title : s.science.stewardship.tabScientific}</button>
        <button type="button" onClick={() => selectSection('guide')} className="inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"><Languages size={14} /> {s.science.stewardship.tabGuide}</button>
      </nav>

      <section data-rovi="stewardship-aware" className="mb-8">
        <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end"><div><div className="eyebrow mb-2">{isSimple ? s.science.stewardship.awareEyebrowSimple : s.science.stewardship.awareEyebrowScientific}</div><h2 className="text-lg font-semibold text-[#16324F]">{s.science.stewardship.awareTitle}</h2><p className="mt-1 text-xs leading-5 text-slate-500">{isSimple ? s.science.stewardship.awareDescriptionSimple : s.science.stewardship.awareDescriptionScientific}</p></div><Badge tone="neutral">{isSimple ? s.science.stewardship.awareBadgeSimple : s.science.stewardship.awareBadgeScientific}</Badge></div>
        <div className="grid gap-4 md:grid-cols-3">
          {categories.map((category) => (
            <article key={category.id} className="card overflow-hidden"><div className="h-1" style={{ background: category.color }} /><div className="p-5"><div className="mb-3 flex items-center justify-between"><div className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: `${category.color}14`, color: category.color }}><Pill size={18} /></div><span className={`science-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${isUrdu ? '!tracking-normal' : ''}`} style={{ color: category.color }}>{category.name}</span></div><p className="text-xs leading-6 text-slate-600">{category.description}</p><div className="mt-4 border-t border-slate-100 pt-3"><div className={`mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-400 ${isUrdu ? '!tracking-normal' : ''}`}><CheckCircle2 size={12} /> {s.science.stewardship.principleLabel}</div><p className="text-xs leading-5 text-slate-600">{category.principle}</p></div></div></article>
          ))}
        </div>
        <p className="mt-3 text-[10px] leading-5 text-slate-500">{s.science.stewardship.awareFootnote}</p>
      </section>

      <section data-rovi="stewardship-principles" className="mb-8">
        <div className="mb-4"><div className="eyebrow mb-2">{isSimple ? s.science.stewardship.principlesEyebrowSimple : s.science.stewardship.principlesEyebrowScientific}</div><h2 className="text-lg font-semibold text-[#16324F]">{isSimple ? s.science.stewardship.principlesTitleSimple : s.science.stewardship.principlesTitleScientific}</h2></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((item, index) => { const Icon = principleIcons[index]; return <article key={item.title} className="card flex gap-3 p-4"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-[#138A83]"><Icon size={17} strokeWidth={1.8} /></div><div><h3 className="text-xs font-semibold text-[#16324F]">{item.title}</h3><p className="mt-1.5 text-[11px] leading-5 text-slate-600">{item.text}</p></div></article> })}
        </div>
      </section>

      <section className="mb-8">
        <div className="mb-4"><div className="eyebrow mb-2">{isSimple ? s.science.stewardship.termsEyebrowSimple : s.science.stewardship.termsEyebrowScientific}</div><h2 className="text-lg font-semibold text-[#16324F]">{isSimple ? s.science.stewardship.termsTitleSimple : s.science.stewardship.termsTitleScientific}</h2><p className="mt-1 text-xs leading-5 text-slate-500">{isSimple ? s.science.stewardship.termsDescriptionSimple : s.science.stewardship.termsDescriptionScientific}</p></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {terms.map((item) => <article key={item.term} className="card p-4"><div className="science-mono mb-2 text-sm font-semibold text-[#16324F]">{item.term}</div><p className="text-[11px] leading-5 text-slate-600">{item.definition}</p></article>)}
        </div>
      </section>

      {isSimple && (() => {
        const mic = localizedGlossaryTerm('mic', language)
        const bp = localizedGlossaryTerm('breakpoint', language)
        const chips = [mic, bp].filter((term): term is GlossaryTerm => Boolean(term))
        if (chips.length === 0) return null
        return <div className="mb-3 flex flex-wrap gap-2">{chips.map((term) => <TermHint key={term.id} term={term.label} explanation={termToExplanation(term)} compact />)}</div>
      })()}
      <div data-rovi="stewardship-mic"><MicExplorer /></div>

      <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl bg-[#16324F] p-5 text-white sm:flex-row sm:items-center"><div className="flex gap-3"><BookOpen size={20} className="mt-0.5 shrink-0 text-teal-300" /><div><div className="text-sm font-semibold">{s.science.stewardship.ctaTitle}</div><p className="mt-1 text-xs leading-5 text-slate-300">{s.science.stewardship.ctaText}</p></div></div><button onClick={() => selectSection('guide')} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-[#16324F] transition hover:bg-teal-50">{s.science.stewardship.ctaButton}</button></div>
    </div>
  )
}
