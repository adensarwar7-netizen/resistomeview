import { useWorkspace } from '../context/WorkspaceContext'
import { useExperience } from '../context/useExperience'
import { Activity, ArrowRight, Droplets, FlaskConical, Globe2, Info, Leaf, Network, Stethoscope } from 'lucide-react'
import { Legend, PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip } from 'recharts'
import { PageHeader, Badge, SectionHeading } from '../components/Logo'
import { OneHealthDiagram } from '../components/OneHealthDiagram'
import { ScientificEvidence } from '../components/ScientificEvidence'
import { healthSectors } from '../data/oneHealth'
import { sectorRadarData } from '../lib/chartData'

const colors = ['#138A83', '#6686A5', '#3D8B6D']

const researchConcepts = [
  { icon: Stethoscope, title: 'Clinical surveillance', text: 'Combine isolate identification, susceptibility testing, antimicrobial-use data, and infection-prevention context.' },
  { icon: Leaf, title: 'Agricultural surveillance', text: 'Connect veterinary diagnostics, responsible use, husbandry, and food-chain monitoring with human-health questions.' },
  { icon: Droplets, title: 'Environmental surveillance', text: 'Use standardized sampling and method-aware interpretation for water, soil, sediments, and wastewater.' },
]

export function OneHealthPage() {
  const { data, setPreference } = useWorkspace()
  const { isSimple } = useExperience()
  const selected = healthSectors.find((sector) => sector.id === data.preferences.sectorId) ?? healthSectors[0]
  const selectedId = selected.id
  const selectedIndex = healthSectors.findIndex((sector) => sector.id === selectedId)

  return (
    <div>
      <PageHeader
        eyebrow={isSimple ? 'One Health' : 'One Health Observatory'}
        title={isSimple ? 'People, animals, and the environment are connected' : 'Three sectors. One interconnected system.'}
        description={isSimple
          ? 'Resistance does not stop at the clinic door. Choose a sector to see what is monitored there and how the three sectors share information. Links are shown as illustrations, not as proven transmission.'
          : 'Explore how human, animal, and environmental surveillance can inform a shared AMR question without turning illustrative links into unsupported claims.'}
        actions={<Badge tone="amber"><Info size={12} /> {isSimple ? 'Illustrative links, not proof' : 'Illustrative connections'}</Badge>}
      />

      <div className="mb-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section data-rovi="onehealth-map" className="card p-4 sm:p-6">
          <div className="mb-2 flex flex-col justify-between gap-2 sm:flex-row sm:items-center"><div><h2 className="text-base font-semibold text-[#16324F]">{isSimple ? 'Choose a sector' : 'Interactive sector map'}</h2><p className="mt-1 text-xs text-slate-500">{isSimple ? 'Tap a sector to see what is monitored there' : 'Select a sector to reveal its surveillance context'}</p></div><Badge tone="teal"><Network size={12} /> 3 connected sectors</Badge></div>
          <OneHealthDiagram sectors={healthSectors} selectedId={selectedId} onSelect={(id) => setPreference('sectorId', id)} />
          <div className="grid gap-2 sm:grid-cols-3">
            {healthSectors.map((sector, index) => <button key={sector.id} onClick={() => setPreference('sectorId', sector.id)} aria-pressed={selectedId === sector.id} className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition ${selectedId === sector.id ? 'text-white' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`} style={selectedId === sector.id ? { background: colors[index], borderColor: colors[index] } : undefined}>{sector.shortTitle}</button>)}
          </div>
        </section>

        <aside data-rovi="onehealth-detail" key={selected.id} className="animate-page-in card overflow-hidden">
          <div className="p-5 text-white" style={{ background: colors[selectedIndex] }}>
            <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70">Selected sector · 0{selectedIndex + 1}</div>
            <h2 className="mt-2 text-xl font-semibold">{selected.title}</h2>
            <p className="mt-3 text-xs leading-6 text-white/80">{selected.description}</p>
          </div>
          <div className="p-5">
            <div className="eyebrow mb-3">{isSimple ? 'What is watched here' : 'Surveillance concepts'}</div>
            <ul className="space-y-3">{selected.surveillance.map((item) => <li key={item} className="flex gap-2.5 text-xs leading-5 text-slate-600"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: colors[selectedIndex] }} />{item}</li>)}</ul>
            <div className="mt-5 border-t border-slate-200 pt-4"><div className="eyebrow mb-2">Illustrative examples</div><div className="flex flex-wrap gap-1.5">{selected.examples.map((item) => <Badge key={item}>{item}</Badge>)}</div></div>
            <div className="mt-5"><ScientificEvidence evidence={selected} compact /></div>
          </div>
        </aside>
      </div>

      <div className="mb-6 flex gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
        <Globe2 size={18} className="mt-0.5 shrink-0 text-[#6686A5]" />
        <div><h3 className="text-xs font-semibold text-[#16324F]">Why the selected sector matters</h3><p className="mt-1 text-xs leading-5 text-slate-600">{selected.connectionNote}</p></div>
      </div>

      <section data-rovi="onehealth-radar" className="card mb-8 p-5 sm:p-6">
        <SectionHeading title={isSimple ? 'What each sector focuses on' : 'Comparative surveillance emphasis'} description={isSimple ? 'Teaching scores from 0 to 100 for comparing themes. They are invented for learning, not measured resistance levels.' : 'A simulated 0–100 index for comparing educational themes, not measured AMR prevalence.'} action={<Badge tone="amber">Simulated index</Badge>} />
        <div className="grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_260px]">
          <div className="h-[330px] min-w-0" role="img" aria-label="Radar chart comparing simulated surveillance emphasis across sectors">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={sectorRadarData} outerRadius="70%">
                <PolarGrid stroke="#DCE5EA" />
                <PolarAngleAxis dataKey="dimension" tick={{ fontSize: 10, fill: '#64798A' }} />
                <Tooltip formatter={(value, name) => [`${value} / 100`, name]} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                {healthSectors.map((sector, index) => <Radar key={sector.id} name={sector.shortTitle} dataKey={sector.shortTitle} stroke={colors[index]} fill={colors[index]} fillOpacity={0.1} strokeWidth={2} />)}
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-6 text-slate-600"><Activity size={18} className="mb-3 text-[#138A83]" /><strong className="block text-[#16324F]">Read with methodological care</strong><p className="mt-2">These teaching values do not represent countries, hospitals, farms, or field samples. Real surveillance requires harmonized methods, denominators, metadata, and local interpretation.</p></div>
        </div>
      </section>

      <section>
        <SectionHeading title={isSimple ? 'Asking one question across three sectors' : 'Building a shared surveillance question'} description={isSimple ? 'Connecting the information does not assume that every shared gene means direct transmission.' : 'A One Health approach connects data without assuming that every shared gene represents direct transmission.'} />
        <div className="grid gap-4 md:grid-cols-3">
          {researchConcepts.map(({ icon: Icon, title, text }, index) => (
            <article key={title} className="card p-5"><div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg" style={{ background: `${colors[index]}12`, color: colors[index] }}><Icon size={19} strokeWidth={1.8} /></div><h3 className="text-sm font-semibold text-[#16324F]">{title}</h3><p className="mt-2 text-xs leading-6 text-slate-600">{text}</p><div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400"><FlaskConical size={12} /> Method-aware interpretation <ArrowRight size={12} className="ml-auto" /></div></article>
          ))}
        </div>
      </section>
    </div>
  )
}
