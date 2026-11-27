import { useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpenCheck, Dna, Globe2, History, Layers3, Library, Microscope, ShieldCheck, Sparkles } from 'lucide-react'
import { PageHeader, Badge, SectionHeading } from '../components/Logo'
import { DashboardCharts } from '../components/DashboardCharts'
import { Rovi } from '../components/Rovi'
import { ScientificDisclosure } from '../components/Experience'
import { useGuidance } from '../components/RoviGuide'
import { caseStudies, featuredCase } from '../data/cases'
import { genes } from '../data/genes'
import { mechanisms } from '../data/mechanisms'
import { healthSectors } from '../data/oneHealth'
import { useAuth } from '../context/AuthContext'
import { useWorkspace } from '../context/WorkspaceContext'
import { useExperience } from '../context/useExperience'

const metrics = [
  { label: 'Reference Gene Entries', value: genes.length, detail: 'Curated, not prevalence data', icon: Layers3, path: '/genes', tone: '#138A83' },
  { label: 'Mechanism Categories', value: mechanisms.length, detail: 'Resistance & tolerance models', icon: Dna, path: '/mechanisms', tone: '#6686A5' },
  { label: 'One Health Compartments', value: healthSectors.length, detail: 'Connected health sectors', icon: Globe2, path: '/one-health', tone: '#3D8B6D' },
  { label: 'Educational Case Studies', value: caseStudies.length, detail: 'Guided research scenarios', icon: BookOpenCheck, path: '/explorer', tone: '#D69B36' },
]

const entryPoints = [
  {
    id: 'microbes',
    title: 'Discover Microbes',
    simple: 'Follow a real-world case, one step at a time.',
    scientific: 'Educational case studies linking isolate, organism, and determinant.',
    path: '/explorer',
    icon: Microscope,
    tone: '#D69B36',
  },
  {
    id: 'resistance',
    title: 'Explore Resistance',
    simple: 'Genes linked to medicine resistance, in plain language first.',
    scientific: 'Reference gene entries with family, class, and evidence classification.',
    path: '/genes',
    icon: Library,
    tone: '#138A83',
  },
  {
    id: 'mechanisms',
    title: 'Understand Molecular Mechanisms',
    simple: 'How microbes push medicines out, destroy them, or change their targets.',
    scientific: 'Six mechanism categories with stepped diagrams and marker examples.',
    path: '/mechanisms',
    icon: Dna,
    tone: '#6686A5',
  },
  {
    id: 'onehealth',
    title: 'Discover One Health',
    simple: 'Where the same resistance genes show up in people, animals, and the environment.',
    scientific: 'Sector surveillance contexts and comparative teaching indices.',
    path: '/one-health',
    icon: Globe2,
    tone: '#3D8B6D',
  },
]

export function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data } = useWorkspace()
  const { isSimple, animate } = useExperience()
  const { start, offered, guidanceEnabled } = useGuidance()

  const recent = data.history.slice(0, 3)

  const entries = (
    <section className="mb-7 grid gap-3 sm:grid-cols-2" aria-label="Ways to start exploring">
      {entryPoints.map((entry) => (
        <button
          key={entry.id}
          type="button"
          data-rovi={`home-entry-${entry.id}`}
          onClick={() => navigate(entry.path)}
          className="card group flex items-start gap-4 p-5 text-left transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: `${entry.tone}14`, color: entry.tone }}>
            <entry.icon size={21} strokeWidth={1.8} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-[#16324F] group-hover:text-[#138A83]">{entry.title}</span>
            <span className="mt-1.5 block text-xs leading-5 text-slate-600">{isSimple ? entry.simple : entry.scientific}</span>
          </span>
          <ArrowRight size={16} className="mt-1 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-[#138A83]" />
        </button>
      ))}
    </section>
  )

  const featured = (
    <section data-rovi="home-featured" className="relative mb-6 overflow-hidden rounded-xl bg-[#16324F] text-white shadow-[0_10px_30px_rgba(22,50,79,0.1)]">
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(90deg, #fff 1px, transparent 1px), linear-gradient(#fff 1px, transparent 1px)', backgroundSize: '34px 34px' }} />
      <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[42px] border-[#138A83]/10" />
      <div className="relative grid gap-6 p-6 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="max-w-3xl">
          <div className="mb-3 flex flex-wrap items-center gap-2"><Badge tone="teal" className="border-teal-300/20 bg-teal-300/10 text-teal-200"><Sparkles size={11} /> {isSimple ? 'Start with this case' : 'Selected case study'}</Badge><span className="font-mono text-[10px] text-slate-400">{featuredCase.number} / 03</span></div>
          <h2 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">{featuredCase.title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">{featuredCase.summary}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-slate-400"><span className="flex items-center gap-1.5"><Microscope size={13} className="text-teal-300" /> {featuredCase.organism}</span><span className="flex items-center gap-1.5"><Dna size={13} className="text-teal-300" /> {featuredCase.geneIds.length} gene examples</span></div>
        </div>
        <button className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-[#16324F] transition hover:bg-teal-50" onClick={() => navigate(`/explorer/case/${featuredCase.id}`)}>Explore case <ArrowRight size={16} /></button>
      </div>
    </section>
  )

  const metricGrid = (
    <section className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4" aria-label="Research metrics">
      {metrics.map(({ label, value, detail, icon: Icon, path, tone }) => (
        <button key={label} onClick={() => navigate(path)} className="card group p-4 text-left transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md sm:p-5">
          <div className="flex items-start justify-between gap-3"><div className="text-[11px] font-medium leading-5 text-slate-500 sm:text-xs">{label}</div><div className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:flex" style={{ background: `${tone}12`, color: tone }}><Icon size={17} strokeWidth={1.8} /></div></div>
          <div className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#16324F]">{value}</div>
          <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] text-slate-400"><span className="truncate">{detail}</span><ArrowRight size={12} className="shrink-0 opacity-0 transition group-hover:opacity-100" /></div>
        </button>
      ))}
    </section>
  )

  const charts = <DashboardCharts onMechanismSelect={(id) => navigate(`/mechanisms?mechanism=${id}`)} onFamilySelect={(family) => navigate(`/genes?family=${encodeURIComponent(family)}`)} />

  const mechanismOverview = (
    <section className="mt-8">
      <SectionHeading title="Compact mechanism overview" description="Select a mechanism to open its interactive diagram and evidence-aware explanation." action={<button className="text-xs font-semibold text-[#138A83] hover:underline" onClick={() => navigate('/mechanisms')}>View all mechanisms</button>} />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {mechanisms.map((mechanism, index) => (
          <button key={mechanism.id} onClick={() => navigate(`/mechanisms?mechanism=${mechanism.id}`)} className="card group flex items-center gap-4 p-4 text-left transition hover:border-slate-300 hover:shadow-md">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-bold" style={{ background: `${mechanism.color}12`, color: mechanism.color }}>{String(index + 1).padStart(2, '0')}</div>
            <div className="min-w-0"><div className="text-sm font-semibold text-[#16324F]">{mechanism.shortTitle}</div><div className="mt-1 truncate text-[11px] text-slate-500">{mechanism.markers.slice(0, 2).join(' · ')}</div></div>
            <ArrowRight size={14} className="ml-auto shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-[#138A83]" />
          </button>
        ))}
      </div>
    </section>
  )

  const carePanel = (
    <div className="mt-7 flex gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4 sm:p-5">
      <ShieldCheck size={19} className="mt-0.5 shrink-0 text-[#6686A5]" />
      <div><div className="text-xs font-semibold text-[#16324F]">Interpret with care</div><p className="mt-1 text-xs leading-5 text-slate-600">ResistomeView contains {genes.length} representative gene entries and conceptual datasets. Gene presence, gene expression, and demonstrated phenotypic resistance are different findings; none should be treated as a standalone clinical conclusion.</p></div>
    </div>
  )

  if (!isSimple) {
    return (
      <div>
        <PageHeader
          eyebrow="Research overview"
          title={`Welcome, ${user?.role === 'Guest / Evaluator' ? 'explorer' : 'researcher'}.`}
          description="Move from a gene identifier to its molecular context, then explore why the finding matters across human, animal, and environmental health."
          actions={<Badge tone="teal"><span className="h-1.5 w-1.5 rounded-full bg-[#138A83]" /> {genes.length} reference entries</Badge>}
        />
        {entries}
        {featured}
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
          <div className="eyebrow mb-2.5">{user?.role === 'Guest / Evaluator' || !user ? 'Welcome' : `Welcome back, ${user.role.toLowerCase()}`}</div>
          <h1 className="text-2xl font-semibold tracking-[-0.025em] text-[#16324F] sm:text-[32px]">What would you like to explore today?</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Choose one starting point. Every topic keeps its scientific detail available — switch to Scientific view, or open a detail panel, whenever you want identifiers, numbers, and references.
          </p>
        </div>
        {guidanceEnabled && offered && (
          <div className="flex shrink-0 items-center gap-3 rounded-xl border border-teal-200 bg-teal-50/50 p-4">
            <Rovi state="greeting" size={54} animate={animate} />
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#16324F]">Rovi is here</div>
              <p className="mt-1 text-[11px] leading-5 text-slate-600">{offered.introduction}</p>
              <button type="button" className="mt-2 text-[11px] font-semibold text-[#138A83] hover:underline" onClick={() => start(offered.id)}>Guide me →</button>
            </div>
          </div>
        )}
      </div>

      {entries}

      {recent.length > 0 && (
        <section data-rovi="home-continue" className="mb-7 rounded-xl border border-slate-200 bg-white p-4" aria-label="Continue where you left off">
          <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-[#16324F]"><History size={14} className="text-[#6686A5]" /> Continue where you left off</div>
          <div className="flex flex-wrap gap-2">
            {recent.map((entry) => (
              <button key={entry.id} type="button" onClick={() => navigate(entry.path)} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-slate-600 transition hover:border-[#138A83]/40 hover:text-[#138A83]">
                {entry.label} <ArrowRight size={12} />
              </button>
            ))}
          </div>
        </section>
      )}

      {featured}

      <ScientificDisclosure
        roviId="home-advanced"
        label="Advanced analysis"
        description="Dataset counts, distribution charts, indices, and the full mechanism catalogue."
      >
        {metricGrid}
        {charts}
        {mechanismOverview}
      </ScientificDisclosure>

      {carePanel}
    </div>
  )
}
