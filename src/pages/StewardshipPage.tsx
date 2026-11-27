import { useSearchParams } from 'react-router-dom'
import { Activity, BookOpen, CheckCircle2, ClipboardCheck, Languages, Microscope, Pill, ShieldCheck, Syringe, Users } from 'lucide-react'
import { PageHeader, Badge } from '../components/Logo'
import { MicExplorer } from '../components/MicExplorer'
import { BilingualGuide } from '../components/BilingualGuide'
import { awareCategories, terminology } from '../data/education'
import { useExperience } from '../context/useExperience'

const principles = [
  { icon: ClipboardCheck, title: 'Confirm the indication', text: 'Use clinical assessment and appropriate diagnostics before starting antimicrobial therapy.' },
  { icon: Microscope, title: 'Use diagnostics well', text: 'Collect useful samples, interpret results in context, and review therapy as evidence evolves.' },
  { icon: Pill, title: 'Choose deliberately', text: 'Select agent, dose, route, and duration according to qualified guidance and patient-specific factors.' },
  { icon: Activity, title: 'Review & de-escalate', text: 'Reassess whether therapy is needed and whether a narrower or safer option is appropriate.' },
  { icon: Syringe, title: 'Prevent infection', text: 'Vaccination, sanitation, hygiene, and infection prevention reduce avoidable antimicrobial use.' },
  { icon: Users, title: 'Measure & learn', text: 'Use prescribing, susceptibility, and outcome data to improve stewardship programs.' },
]

export function StewardshipPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { isSimple } = useExperience()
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
        <button onClick={() => selectSection('stewardship')} className="mb-6 text-xs font-semibold text-[#138A83] hover:underline">{isSimple ? '← Back to Using medicines wisely' : '← Back to antibiotic stewardship'}</button>
        <PageHeader eyebrow={isSimple ? 'Learning guide in two languages' : 'Bilingual educational guide'} title="AMR learning in English and Urdu" description="Concise, accessible explanations for students, professionals, and One Health learners." />
        <BilingualGuide />
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow={isSimple ? 'Using medicines wisely' : 'Antibiotic stewardship'}
        title={isSimple ? 'Keeping antibiotics working for longer' : 'Preserve effectiveness through responsible use'}
        description={isSimple
          ? 'How the WHO groups antibiotics, the habits that keep them working, and what the words on a laboratory report mean. This page teaches the ideas; it does not give medical advice.'
          : 'Explore the WHO AWaRe framework, core stewardship principles, and the language used to interpret antimicrobial susceptibility.'}
        actions={<Badge tone="amber">{isSimple ? 'Education, not medical advice' : 'Education, not clinical advice'}</Badge>}
      />

      <nav className="mb-6 inline-flex rounded-lg border border-slate-200 bg-white p-1" aria-label="Stewardship sections">
        <button type="button" aria-current={section === 'stewardship' ? 'page' : undefined} onClick={() => selectSection('stewardship')} className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold transition ${section === 'stewardship' ? 'bg-[#16324F] text-white' : 'text-slate-600 hover:bg-slate-50'}`}><ShieldCheck size={14} /> {isSimple ? 'Using medicines wisely' : 'Stewardship & AWaRe'}</button>
        <button type="button" onClick={() => selectSection('guide')} className="inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"><Languages size={14} /> English / اردو Guide</button>
      </nav>

      <section data-rovi="stewardship-aware" className="mb-8">
        <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end"><div><div className="eyebrow mb-2">{isSimple ? 'How the WHO groups antibiotics' : 'WHO AWaRe framework'}</div><h2 className="text-lg font-semibold text-[#16324F]">Access. Watch. Reserve.</h2><p className="mt-1 text-xs leading-5 text-slate-500">{isSimple ? 'Three groups that describe how carefully an antibiotic should be used.' : 'A classification that supports appropriate antibiotic use and stewardship.'}</p></div><Badge tone="neutral">{isSimple ? 'A group is not a prescription' : 'Category ≠ indication'}</Badge></div>
        <div className="grid gap-4 md:grid-cols-3">
          {awareCategories.map((category) => (
            <article key={category.id} className="card overflow-hidden"><div className="h-1" style={{ background: category.color }} /><div className="p-5"><div className="mb-3 flex items-center justify-between"><div className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: `${category.color}14`, color: category.color }}><Pill size={18} /></div><span className="science-mono text-[10px] font-semibold uppercase tracking-[0.12em]" style={{ color: category.color }}>{category.name}</span></div><p className="text-xs leading-6 text-slate-600">{category.description}</p><div className="mt-4 border-t border-slate-100 pt-3"><div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-400"><CheckCircle2 size={12} /> Stewardship principle</div><p className="text-xs leading-5 text-slate-600">{category.principle}</p></div></div></article>
          ))}
        </div>
        <p className="mt-3 text-[10px] leading-5 text-slate-500">Classification depends on the antibiotic and indication. Consult the current WHO AWaRe source and local clinical guidance; no drug-specific recommendation is made here.</p>
      </section>

      <section data-rovi="stewardship-principles" className="mb-8">
        <div className="mb-4"><div className="eyebrow mb-2">{isSimple ? 'Habits that keep antibiotics working' : 'Core principles'}</div><h2 className="text-lg font-semibold text-[#16324F]">{isSimple ? 'It takes a system, not one decision' : 'Stewardship is a system, not a single decision'}</h2></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map(({ icon: Icon, title, text }) => <article key={title} className="card flex gap-3 p-4"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-[#138A83]"><Icon size={17} strokeWidth={1.8} /></div><div><h3 className="text-xs font-semibold text-[#16324F]">{title}</h3><p className="mt-1.5 text-[11px] leading-5 text-slate-600">{text}</p></div></article>)}
        </div>
      </section>

      <section className="mb-8">
        <div className="mb-4"><div className="eyebrow mb-2">{isSimple ? 'Words on a lab report' : 'Shared terminology'}</div><h2 className="text-lg font-semibold text-[#16324F]">{isSimple ? 'What the result words mean' : 'Reading susceptibility results'}</h2><p className="mt-1 text-xs leading-5 text-slate-500">{isSimple ? 'These definitions are general. The exact cut-offs still depend on the organism and the drug.' : 'Definitions are general; interpretive standards remain organism- and drug-specific.'}</p></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {terminology.map((item) => <article key={item.term} className="card p-4"><div className="science-mono mb-2 text-sm font-semibold text-[#16324F]">{item.term}</div><p className="text-[11px] leading-5 text-slate-600">{item.definition}</p></article>)}
        </div>
      </section>

      <div data-rovi="stewardship-mic"><MicExplorer /></div>

      <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl bg-[#16324F] p-5 text-white sm:flex-row sm:items-center"><div className="flex gap-3"><BookOpen size={20} className="mt-0.5 shrink-0 text-teal-300" /><div><div className="text-sm font-semibold">Continue with the bilingual learning guide</div><p className="mt-1 text-xs leading-5 text-slate-300">Five foundational AMR topics in English and Urdu.</p></div></div><button onClick={() => selectSection('guide')} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-[#16324F] transition hover:bg-teal-50">Open learning guide →</button></div>
    </div>
  )
}
