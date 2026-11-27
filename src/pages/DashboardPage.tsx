import { useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpenCheck, Dna, Globe2, Layers3, Microscope, ShieldCheck, Sparkles } from 'lucide-react'
import { PageHeader, Badge, SectionHeading } from '../components/Logo'
import { DashboardCharts } from '../components/DashboardCharts'
import { caseStudies, featuredCase } from '../data/cases'
import { genes, geneFamilies } from '../data/genes'
import { mechanisms } from '../data/mechanisms'
import { healthSectors } from '../data/oneHealth'
import { useAuth } from '../context/AuthContext'

const metrics = [
  { label: 'Resistance Gene Families', value: geneFamilies.length, detail: 'Curated reference families', icon: Layers3, path: '/genes', tone: '#138A83' },
  { label: 'Molecular Mechanisms', value: mechanisms.length, detail: 'Interactive conceptual models', icon: Dna, path: '/mechanisms', tone: '#6686A5' },
  { label: 'One Health Compartments', value: healthSectors.length, detail: 'Connected health sectors', icon: Globe2, path: '/one-health', tone: '#3D8B6D' },
  { label: 'Educational Case Studies', value: caseStudies.length, detail: 'Guided research scenarios', icon: BookOpenCheck, path: '/explorer', tone: '#D69B36' },
]

export function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useAuth()

  return (
    <div>
      <PageHeader
        eyebrow="Research overview"
        title={`Welcome, ${user?.role === 'Guest / Evaluator' ? 'explorer' : 'researcher'}.`}
        description="Move from a gene identifier to its molecular context, then explore why the finding matters across human, animal, and environmental health."
        actions={<Badge tone="teal"><span className="h-1.5 w-1.5 rounded-full bg-[#138A83]" /> Offline-ready</Badge>}
      />

      <section className="relative mb-6 overflow-hidden rounded-xl bg-[#16324F] text-white shadow-[0_10px_30px_rgba(22,50,79,0.1)]">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(90deg, #fff 1px, transparent 1px), linear-gradient(#fff 1px, transparent 1px)', backgroundSize: '34px 34px' }} />
        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[42px] border-[#138A83]/10" />
        <div className="relative grid gap-6 p-6 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2"><Badge tone="teal" className="border-teal-300/20 bg-teal-300/10 text-teal-200"><Sparkles size={11} /> Selected case study</Badge><span className="font-mono text-[10px] text-slate-400">{featuredCase.number} / 03</span></div>
            <h2 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">{featuredCase.title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">{featuredCase.summary}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-slate-400"><span className="flex items-center gap-1.5"><Microscope size={13} className="text-teal-300" /> {featuredCase.organism}</span><span className="flex items-center gap-1.5"><Dna size={13} className="text-teal-300" /> {featuredCase.geneIds.length} gene examples</span></div>
          </div>
          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-[#16324F] transition hover:bg-teal-50" onClick={() => navigate(`/explorer/case/${featuredCase.id}`)}>Explore case <ArrowRight size={16} /></button>
        </div>
      </section>

      <section className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4" aria-label="Research metrics">
        {metrics.map(({ label, value, detail, icon: Icon, path, tone }) => (
          <button key={label} onClick={() => navigate(path)} className="card group p-4 text-left transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md sm:p-5">
            <div className="flex items-start justify-between gap-3"><div className="text-[11px] font-medium leading-5 text-slate-500 sm:text-xs">{label}</div><div className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:flex" style={{ background: `${tone}12`, color: tone }}><Icon size={17} strokeWidth={1.8} /></div></div>
            <div className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#16324F]">{value}</div>
            <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] text-slate-400"><span className="truncate">{detail}</span><ArrowRight size={12} className="shrink-0 opacity-0 transition group-hover:opacity-100" /></div>
          </button>
        ))}
      </section>

      <DashboardCharts onMechanismSelect={(id) => navigate(`/mechanisms?mechanism=${id}`)} onFamilySelect={(family) => navigate(`/genes?family=${encodeURIComponent(family)}`)} />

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

      <div className="mt-7 flex gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4 sm:p-5">
        <ShieldCheck size={19} className="mt-0.5 shrink-0 text-[#6686A5]" />
        <div><div className="text-xs font-semibold text-[#16324F]">Interpret with care</div><p className="mt-1 text-xs leading-5 text-slate-600">ResistomeView contains {genes.length} representative gene entries and conceptual datasets. Gene presence, gene expression, and demonstrated phenotypic resistance are different findings; none should be treated as a standalone clinical conclusion.</p></div>
      </div>
    </div>
  )
}
