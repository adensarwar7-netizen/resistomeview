import { useMemo } from 'react'
import { useWorkspace } from '../context/WorkspaceContext'
import { useExperience } from '../context/useExperience'
import { Activity, ArrowRight, Droplets, FlaskConical, Globe2, Info, Leaf, Network, Stethoscope } from 'lucide-react'
import { Legend, PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip } from 'recharts'
import { PageHeader, Badge, SectionHeading } from '../components/Logo'
import { DiscoverPlayPlayer } from '../components/DiscoverPlayPlayer'
import { OneHealthDiagram } from '../components/OneHealthDiagram'
import { ScientificEvidence } from '../components/ScientificEvidence'
import { TermHint } from '../components/Experience'
import { termToExplanation } from '../data/glossary'
import { localizedGlossaryTerm, localizedSectors } from '../data/localized'
import { useLanguage } from '../i18n/LanguageContext'
import { sectorRadarData } from '../lib/chartData'

const colors = ['#138A83', '#6686A5', '#3D8B6D']

const researchIcons = [Stethoscope, Leaf, Droplets] as const

export function OneHealthPage() {
  const { data, setPreference } = useWorkspace()
  const { isSimple } = useExperience()
  const { s, t, isUrdu, language } = useLanguage()
  const healthSectors = useMemo(() => localizedSectors(language), [language])
  // Radar data keys are built from the English short titles in sectorRadarData, so the
  // dataKey stays English while the displayed series name follows the language.
  const sectorsEn = useMemo(() => localizedSectors('en'), [])
  const researchConcepts = [
    { entry: s.science.oneHealth.research.clinical },
    { entry: s.science.oneHealth.research.agricultural },
    { entry: s.science.oneHealth.research.environmental },
  ]
  const selected = healthSectors.find((sector) => sector.id === data.preferences.sectorId) ?? healthSectors[0]
  const selectedId = selected.id
  const selectedIndex = healthSectors.findIndex((sector) => sector.id === selectedId)

  /** Terms the page relies on, explained where they are first used. */
  const hintFor = (id: string) => {
    const term = localizedGlossaryTerm(id, language)
    return term ? <TermHint term={term.label} explanation={termToExplanation(term)} compact /> : null
  }

  return (
    <div>
      <PageHeader
        eyebrow={isSimple ? s.pages.oneHealth.title : s.science.oneHealth.eyebrowScientific}
        title={isSimple ? s.science.oneHealth.titleSimple : s.science.oneHealth.titleScientific}
        description={isSimple ? s.science.oneHealth.descriptionSimple : s.science.oneHealth.descriptionScientific}
        actions={<Badge tone="amber"><Info size={12} /> {isSimple ? s.science.oneHealth.badgeSimple : s.science.oneHealth.badgeScientific}</Badge>}
      />

      {isSimple && <div className="mb-5 flex flex-wrap gap-2">{hintFor('one-health')}</div>}

      <div className="mb-6">
        <DiscoverPlayPlayer videoId="one-health" />
      </div>

      <div className="mb-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section data-rovi="onehealth-map" className="card p-4 sm:p-6">
          <div className="mb-2 flex flex-col justify-between gap-2 sm:flex-row sm:items-center"><div><h2 className="text-base font-semibold text-[#16324F]">{isSimple ? s.pages.oneHealth.sectors : s.science.oneHealth.mapTitleScientific}</h2><p className="mt-1 text-xs text-slate-500">{isSimple ? s.science.oneHealth.mapSubSimple : s.science.oneHealth.mapSubScientific}</p></div><Badge tone="teal"><Network size={12} /> {s.science.oneHealth.sectorsBadge}</Badge></div>
          <OneHealthDiagram sectors={healthSectors} selectedId={selectedId} onSelect={(id) => setPreference('sectorId', id)} />
          <div className="grid gap-2 sm:grid-cols-3">
            {healthSectors.map((sector, index) => <button key={sector.id} onClick={() => setPreference('sectorId', sector.id)} aria-pressed={selectedId === sector.id} className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition ${selectedId === sector.id ? 'text-white' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`} style={selectedId === sector.id ? { background: colors[index], borderColor: colors[index] } : undefined}>{sector.shortTitle}</button>)}
          </div>
        </section>

        <aside data-rovi="onehealth-detail" key={selected.id} className="animate-page-in card overflow-hidden">
          <div className="p-5 text-white" style={{ background: colors[selectedIndex] }}>
            <div className={`text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70 ${isUrdu ? '!tracking-normal' : ''}`}>{t(s.science.oneHealth.selectedSector, { n: `0${selectedIndex + 1}` })}</div>
            <h2 className="mt-2 text-xl font-semibold">{selected.title}</h2>
            <p className="mt-3 text-xs leading-6 text-white/80">{selected.description}</p>
          </div>
          <div className="p-5">
            <div className="eyebrow mb-3">{isSimple ? s.science.oneHealth.surveillanceHeadingSimple : s.science.oneHealth.surveillanceHeadingScientific}</div>
            <ul className="space-y-3">{selected.surveillance.map((item) => <li key={item} className="flex gap-2.5 text-xs leading-5 text-slate-600"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: colors[selectedIndex] }} />{item}</li>)}</ul>
            <div className="mt-5 border-t border-slate-200 pt-4"><div className="eyebrow mb-2">{s.science.shared.illustrativeExamples}</div><div className="flex flex-wrap gap-1.5">{selected.examples.map((item) => <Badge key={item}>{item}</Badge>)}</div></div>
            <div className="mt-5"><ScientificEvidence evidence={selected} compact /></div>
          </div>
        </aside>
      </div>

      <div className="mb-6 flex gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
        <Globe2 size={18} className="mt-0.5 shrink-0 text-[#6686A5]" />
        <div><h3 className="text-xs font-semibold text-[#16324F]">{s.science.oneHealth.whyHeading}</h3><p className="mt-1 text-xs leading-5 text-slate-600">{selected.connectionNote}</p></div>
      </div>

      <section data-rovi="onehealth-radar" className="card mb-8 p-5 sm:p-6">
        <SectionHeading title={isSimple ? s.science.oneHealth.radarTitleSimple : s.science.oneHealth.radarTitleScientific} description={isSimple ? s.science.oneHealth.radarDescriptionSimple : s.science.oneHealth.radarDescriptionScientific} action={<Badge tone="amber">{s.science.oneHealth.radarBadge}</Badge>} />
        <div className="grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_260px]">
          <div className="h-[330px] min-w-0" role="img" aria-label={s.science.oneHealth.radarAria}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={sectorRadarData} outerRadius="70%">
                <PolarGrid stroke="#DCE5EA" />
                <PolarAngleAxis dataKey="dimension" tick={{ fontSize: 10, fill: '#64798A' }} />
                <Tooltip formatter={(value, name) => [`${value} / 100`, name]} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                {healthSectors.map((sector, index) => <Radar key={sector.id} name={sector.shortTitle} dataKey={sectorsEn[index].shortTitle} stroke={colors[index]} fill={colors[index]} fillOpacity={0.1} strokeWidth={2} />)}
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-6 text-slate-600"><Activity size={18} className="mb-3 text-[#138A83]" /><strong className="block text-[#16324F]">{s.science.oneHealth.radarCareHeading}</strong><p className="mt-2">{s.science.oneHealth.radarCareBody}</p></div>
        </div>
      </section>

      <section>
        <SectionHeading title={isSimple ? s.science.oneHealth.crossTitleSimple : s.science.oneHealth.crossTitleScientific} description={isSimple ? s.science.oneHealth.crossDescriptionSimple : s.science.oneHealth.crossDescriptionScientific} />
        {isSimple && <div className="-mt-2 mb-4 flex flex-wrap gap-2">{hintFor('gene-transfer')}{hintFor('plasmid')}</div>}
        <div className="grid gap-4 md:grid-cols-3">
          {researchConcepts.map(({ entry }, index) => {
            const Icon = researchIcons[index]
            return (
              <article key={entry.title} className="card p-5"><div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg" style={{ background: `${colors[index]}12`, color: colors[index] }}><Icon size={19} strokeWidth={1.8} /></div><h3 className="text-sm font-semibold text-[#16324F]">{entry.title}</h3><p className="mt-2 text-xs leading-6 text-slate-600">{entry.text}</p><div className={`mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400 ${isUrdu ? '!tracking-normal' : ''}`}><FlaskConical size={12} /> {s.science.oneHealth.methodAware} <ArrowRight size={12} className="ms-auto rtl:-scale-x-100" /></div></article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
