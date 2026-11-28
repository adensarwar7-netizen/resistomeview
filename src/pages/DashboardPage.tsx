import { useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpenCheck, BookOpenText, Dna, FlaskConical, Globe2, History, Layers3, Library, Microscope, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { PageHeader, Badge, SectionHeading } from '../components/Logo'
import { DashboardCharts } from '../components/DashboardCharts'
import { Rovi } from '../components/Rovi'
import { ScientificDisclosure } from '../components/Experience'
import { useGuidance } from '../components/RoviGuide'
import { featuredCase } from '../data/cases'
import { guideSections } from '../data/education'
import { localizedCase, localizedCases, localizedGlossary, localizedGenes, localizedMechanisms, localizedSectors } from '../data/localized'
import { historyLabel, useNavGroups } from '../lib/navigation'
import { useAuth } from '../context/AuthContext'
import { useWorkspace } from '../context/WorkspaceContext'
import { useExperience } from '../context/useExperience'
import { useLanguage } from '../i18n/LanguageContext'

export function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data } = useWorkspace()
  const { isSimple, animate } = useExperience()
  const { start, offered, guidanceEnabled } = useGuidance()
  const { s, t, isUrdu, language } = useLanguage()
  const navGroups = useNavGroups()

  const copy = s.explore.dashboard
  const localizedMechanismList = localizedMechanisms(language)
  const geneCount = localizedGenes(language).length
  const mechanismCount = localizedMechanismList.length
  const sectorCount = localizedSectors(language).length
  const caseCount = localizedCases(language).length
  const caseTotal = String(caseCount).padStart(2, '0')
  const featured = localizedCase(featuredCase.id, language) ?? featuredCase
  const isEvaluator = user?.role === 'Guest / Evaluator'

  const metrics = [
    { label: copy.metrics.genesLabel, value: geneCount, detail: copy.metrics.genesDetail, icon: Layers3, path: '/genes', tone: '#138A83' },
    { label: copy.metrics.mechanismsLabel, value: mechanismCount, detail: copy.metrics.mechanismsDetail, icon: Dna, path: '/mechanisms', tone: '#6686A5' },
    { label: copy.metrics.sectorsLabel, value: sectorCount, detail: copy.metrics.sectorsDetail, icon: Globe2, path: '/one-health', tone: '#3D8B6D' },
    { label: copy.metrics.casesLabel, value: caseCount, detail: copy.metrics.casesDetail, icon: BookOpenCheck, path: '/explorer', tone: '#D69B36' },
  ]

  const entryPoints: { id: string; title: string; simple: string; scientific: string; path: string; icon: LucideIcon; tone: string; wide?: boolean }[] = [
    {
      id: 'microbes',
      title: s.nav.discoverMicrobes,
      simple: copy.entries.microbesSimple,
      scientific: copy.entries.microbesScientific,
      path: '/explorer',
      icon: Microscope,
      tone: '#D69B36',
    },
    {
      id: 'resistance',
      title: s.nav.exploreResistance,
      simple: copy.entries.resistanceSimple,
      scientific: copy.entries.resistanceScientific,
      path: '/genes',
      icon: Library,
      tone: '#138A83',
    },
    {
      id: 'mechanisms',
      title: copy.entryTitles.mechanisms,
      simple: copy.entries.mechanismsSimple,
      scientific: copy.entries.mechanismsScientific,
      path: '/mechanisms',
      icon: Dna,
      tone: '#6686A5',
    },
    {
      id: 'onehealth',
      title: copy.entryTitles.oneHealth,
      simple: copy.entries.oneHealthSimple,
      scientific: copy.entries.oneHealthScientific,
      path: '/one-health',
      icon: Globe2,
      tone: '#3D8B6D',
    },
    {
      id: 'investigate',
      title: s.dashboard.investigateTitle,
      simple: copy.entries.investigateSimple,
      scientific: copy.entries.investigateScientific,
      path: '/investigation',
      icon: FlaskConical,
      tone: '#B04A3A',
      wide: true,
    },
  ]

  const recent = data.history.slice(0, 3)

  const starts: { id: string; title: string; body: string; path: string; icon: LucideIcon; tone: string }[] = [
    {
      id: 'primer',
      title: copy.startHere.primer,
      body: t(copy.startHere.primerBody, { count: guideSections.length }),
      path: '/stewardship?section=guide',
      icon: BookOpenCheck,
      tone: '#3D8B6D',
    },
    {
      id: 'develop',
      title: copy.startHere.develop,
      body: t(copy.startHere.developBody, { count: Object.keys(s.develop.stages).length }),
      path: '/develop',
      icon: TrendingUp,
      tone: '#D69B36',
    },
    {
      id: 'glossary',
      title: copy.startHere.glossary,
      body: t(copy.startHere.glossaryBody, { count: localizedGlossary(language).length }),
      path: '/glossary',
      icon: BookOpenText,
      tone: '#6686A5',
    },
  ]

  const startHerePanel = (
    <section data-rovi="home-start-here" className="mb-7 rounded-xl border border-teal-200/70 bg-teal-50/40 p-4 sm:p-5">
      <div className="mb-3">
        <div className="eyebrow mb-1.5 text-[#138A83]">{copy.startHere.eyebrow}</div>
        <h2 className={`text-base font-semibold tracking-[-0.01em] text-[#16324F] ${isUrdu ? '!tracking-normal' : ''}`}>{copy.startHere.title}</h2>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-3">
        {starts.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => navigate(item.path)}
            className="group flex h-full items-start gap-3 rounded-lg border border-slate-200 bg-white p-3.5 text-start transition duration-200 hover:-translate-y-0.5 hover:border-[#138A83]/40 hover:shadow-sm"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: `${item.tone}14`, color: item.tone }}>
              <item.icon size={17} strokeWidth={1.8} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-semibold leading-5 text-[#16324F] group-hover:text-[#138A83]">{item.title}</span>
              <span className="mt-1 block text-[11px] leading-5 text-slate-600">{item.body}</span>
              <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#138A83]">{copy.startHere.open} <ArrowRight size={11} className="transition group-hover:translate-x-0.5 rtl:-scale-x-100" /></span>
            </span>
          </button>
        ))}
      </div>
    </section>
  )

  const entries = (
    <section className="mb-7 grid gap-3 sm:grid-cols-2" aria-label={copy.entriesAria}>
      {entryPoints.map((entry) => (
        <button
          key={entry.id}
          type="button"
          data-rovi={`home-entry-${entry.id}`}
          onClick={() => navigate(entry.path)}
          className={`card group flex items-start gap-4 p-5 text-start transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md ${entry.wide ? 'sm:col-span-2' : ''}`}
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: `${entry.tone}14`, color: entry.tone }}>
            <entry.icon size={21} strokeWidth={1.8} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-[#16324F] group-hover:text-[#138A83]">{entry.title}</span>
            <span className="mt-1.5 block text-xs leading-5 text-slate-600">{isSimple ? entry.simple : entry.scientific}</span>
          </span>
          <ArrowRight size={16} className="mt-1 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-[#138A83] rtl:-scale-x-100" />
        </button>
      ))}
    </section>
  )

  const featuredBlock = (
    <section data-rovi="home-featured" className="relative mb-6 overflow-hidden rounded-xl bg-[#16324F] text-white shadow-[0_10px_30px_rgba(22,50,79,0.1)]">
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(90deg, #fff 1px, transparent 1px), linear-gradient(#fff 1px, transparent 1px)', backgroundSize: '34px 34px' }} />
      <div className="absolute -end-16 -top-24 h-72 w-72 rounded-full border-[42px] border-[#138A83]/10" />
      <div className="relative grid gap-6 p-6 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="max-w-3xl">
          <div className="mb-3 flex flex-wrap items-center gap-2"><Badge tone="teal" className="border-teal-300/20 bg-teal-300/10 text-teal-200"><Sparkles size={11} /> {isSimple ? copy.featured.badgeSimple : copy.featured.badgeScientific}</Badge><span className="font-mono text-[10px] text-slate-400">{t(copy.featured.caseOfTotal, { number: featured.number, total: caseTotal })}</span></div>
          <h2 className={`text-xl font-semibold tracking-[-0.02em] sm:text-2xl ${isUrdu ? '!tracking-normal' : ''}`}>{featured.title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">{featured.summary}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-slate-400"><span className="flex items-center gap-1.5"><Microscope size={13} className="text-teal-300" /> {featured.organism}</span><span className="flex items-center gap-1.5"><Dna size={13} className="text-teal-300" /> {t(copy.featured.geneExamples, { count: featured.geneIds.length })}</span></div>
        </div>
        <button className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-[#16324F] transition hover:bg-teal-50" onClick={() => navigate(`/explorer/case/${featured.id}`)}>{copy.featured.openCase} <ArrowRight size={16} className="rtl:-scale-x-100" /></button>
      </div>
    </section>
  )

  const metricGrid = (
    <section className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4" aria-label={copy.metricsAria}>
      {metrics.map(({ label, value, detail, icon: Icon, path, tone }) => (
        <button key={label} onClick={() => navigate(path)} className="card group p-4 text-start transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md sm:p-5">
          <div className="flex items-start justify-between gap-3"><div className="text-[11px] font-medium leading-5 text-slate-500 sm:text-xs">{label}</div><div className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:flex" style={{ background: `${tone}12`, color: tone }}><Icon size={17} strokeWidth={1.8} /></div></div>
          <div className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#16324F]">{value}</div>
          <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] text-slate-400"><span className="truncate">{detail}</span><ArrowRight size={12} className="shrink-0 opacity-0 transition group-hover:opacity-100 rtl:-scale-x-100" /></div>
        </button>
      ))}
    </section>
  )

  const charts = <DashboardCharts onMechanismSelect={(id) => navigate(`/mechanisms?mechanism=${id}`)} onFamilySelect={(family) => navigate(`/genes?family=${encodeURIComponent(family)}`)} />

  const mechanismOverview = (
    <section className="mt-8">
      <SectionHeading title={copy.mechanismOverview.title} description={copy.mechanismOverview.description} action={<button className="text-xs font-semibold text-[#138A83] hover:underline" onClick={() => navigate('/mechanisms')}>{copy.mechanismOverview.viewAll}</button>} />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {localizedMechanismList.map((mechanism, index) => (
          <button key={mechanism.id} onClick={() => navigate(`/mechanisms?mechanism=${mechanism.id}`)} className="card group flex items-center gap-4 p-4 text-start transition hover:border-slate-300 hover:shadow-md">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-bold" style={{ background: `${mechanism.color}12`, color: mechanism.color }}>{String(index + 1).padStart(2, '0')}</div>
            <div className="min-w-0"><div className="text-sm font-semibold text-[#16324F]">{mechanism.shortTitle}</div><div className="mt-1 truncate text-[11px] text-slate-500">{mechanism.markers.slice(0, 2).join(' · ')}</div></div>
            <ArrowRight size={14} className="ms-auto shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-[#138A83] rtl:-scale-x-100" />
          </button>
        ))}
      </div>
    </section>
  )

  const carePanel = (
    <div className="mt-7 flex gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4 sm:p-5">
      <ShieldCheck size={19} className="mt-0.5 shrink-0 text-[#6686A5]" />
      <div><div className="text-xs font-semibold text-[#16324F]">{copy.care.title}</div><p className="mt-1 text-xs leading-5 text-slate-600">{t(copy.care.body, { count: geneCount })}</p></div>
    </div>
  )

  if (!isSimple) {
    return (
      <div>
        <PageHeader
          eyebrow={copy.scientific.eyebrow}
          title={t(copy.scientific.title, { name: isEvaluator ? copy.scientific.explorer : copy.scientific.researcher })}
          description={copy.scientific.description}
          actions={<Badge tone="teal"><span className="h-1.5 w-1.5 rounded-full bg-[#138A83]" /> {t(copy.scientific.entryCount, { count: geneCount })}</Badge>}
        />
        {entries}
        {featuredBlock}
        {metricGrid}
        {charts}
        {mechanismOverview}
        {carePanel}
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-center">
        <div data-rovi="home-question" className="min-w-0 flex-1">
          <div className="eyebrow mb-2.5">{isEvaluator || !user ? copy.simple.welcome : t(copy.simple.welcomeBack, { role: isUrdu ? copy.roles[user.role] : copy.roles[user.role].toLowerCase() })}</div>
          <h1 className={`text-2xl font-semibold tracking-[-0.025em] text-[#16324F] sm:text-[32px] ${isUrdu ? '!tracking-normal' : ''}`}>{s.dashboard.greeting}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            {copy.simple.intro}
          </p>
        </div>
        {guidanceEnabled && offered && (
          <div className="flex shrink-0 items-center gap-3 rounded-xl border border-teal-200 bg-teal-50/50 p-4">
            <Rovi state="greeting" size={54} animate={animate} />
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#16324F]">{copy.simple.roviHere}</div>
              <p className="mt-1 text-[11px] leading-5 text-slate-600">{offered.introduction}</p>
              <button type="button" className="mt-2 text-[11px] font-semibold text-[#138A83] hover:underline" onClick={() => start(offered.id)}>{s.tour.guideMe} →</button>
            </div>
          </div>
        )}
      </div>

      {startHerePanel}

      {entries}

      {recent.length > 0 && (
        <section data-rovi="home-continue" className="mb-7 rounded-xl border border-slate-200 bg-white p-4" aria-label={copy.continueAria}>
          <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-[#16324F]"><History size={14} className="text-[#6686A5]" /> {s.dashboard.continueWhere}</div>
          <div className="flex flex-wrap gap-2">
            {recent.map((entry) => (
              <button key={entry.id} type="button" onClick={() => navigate(entry.path)} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-slate-600 transition hover:border-[#138A83]/40 hover:text-[#138A83]">
                {historyLabel(entry, isSimple, navGroups, s)} <ArrowRight size={12} className="rtl:-scale-x-100" />
              </button>
            ))}
          </div>
        </section>
      )}

      {featuredBlock}

      <ScientificDisclosure
        roviId="home-advanced"
        label={s.dashboard.advancedAnalysis}
        description={copy.simple.advancedDescription}
      >
        {metricGrid}
        {charts}
        {mechanismOverview}
      </ScientificDisclosure>

      {carePanel}
    </div>
  )
}
