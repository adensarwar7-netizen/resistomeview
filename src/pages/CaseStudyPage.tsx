import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Bookmark, ChevronDown, Dna, FileText, Globe2, Microscope, ShieldCheck, Trash2 } from 'lucide-react'
import { Badge } from '../components/Logo'
import { Drawer } from '../components/UI'
import { GeneDetail } from '../components/GeneDetail'
import { ScientificEvidence } from '../components/ScientificEvidence'
import { LearningFlow, TermHint } from '../components/Experience'
import { glossaryById, termToExplanation } from '../data/glossary'
import { useWorkspace } from '../context/WorkspaceContext'
import { useExperience } from '../context/useExperience'
import { caseStudies } from '../data/cases'
import { genes } from '../data/genes'
import { mechanisms } from '../data/mechanisms'
import type { Gene } from '../types'
import { NotFoundPage } from './NotFoundPage'

const caseSteps = [
  { id: 'found', label: 'What was found', target: 'case-summary' },
  { id: 'explanation', label: 'What it means', target: 'case-explanation' },
  { id: 'mismatch', label: 'When results disagree', target: 'case-mismatch' },
  { id: 'onehealth', label: 'One Health lens', target: 'case-onehealth' },
  { id: 'genes', label: 'Genes involved', target: 'case-genes' },
  { id: 'evidence', label: 'Evidence and limits', target: 'case-evidence' },
  { id: 'notes', label: 'Your notes', target: 'case-notes' },
]

export function CaseStudyPage() {
  const { caseId } = useParams()
  const navigate = useNavigate()
  const [selectedGene, setSelectedGene] = useState<Gene | null>(null)
  const [openPrompt, setOpenPrompt] = useState<number | null>(0)
  const [noteBody, setNoteBody] = useState('')
  const { toggleBookmark, isBookmarked, addNote, deleteNote, data } = useWorkspace()
  const { isSimple } = useExperience()
  const caseStudy = caseStudies.find((item) => item.id === caseId)

  if (!caseStudy) return <NotFoundPage />
  const saved = isBookmarked('case', caseStudy.id)
  const caseNotes = data.notes.filter((note) => note.caseId === caseStudy.id)

  const caseMechanisms = caseStudy.mechanismIds.flatMap((id) => {
    const mechanism = mechanisms.find((item) => item.id === id)
    return mechanism ? [mechanism] : []
  })
  const caseGenes = caseStudy.geneIds.flatMap((id) => {
    const gene = genes.find((item) => item.id === id)
    return gene ? [gene] : []
  })
  const mechanism = caseMechanisms[0] ?? mechanisms[0]
  const evidenceLayers = glossaryById['evidence-layers']

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><button onClick={() => navigate('/explorer')} className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 transition hover:text-[#138A83]"><ArrowLeft size={15} /> {isSimple ? 'Back to Discover microbes' : 'Back to AMR Explorer'}</button><button onClick={() => toggleBookmark('case', caseStudy.id)} className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition ${saved ? 'border-[#138A83] bg-teal-50 text-[#138A83]' : 'border-slate-200 bg-white text-slate-600 hover:border-[#138A83]/40'}`} aria-pressed={saved}><Bookmark size={14} fill={saved ? 'currentColor' : 'none'} />{saved ? 'Case saved' : 'Save case'}</button></div>
      <section data-rovi="case-summary" tabIndex={-1} className="relative mb-6 overflow-hidden rounded-xl border border-slate-200 bg-white p-6 outline-none sm:p-8" style={{ borderTopColor: caseStudy.accent, borderTopWidth: 3 }}>
        <div className="absolute right-0 top-0 h-44 w-44 translate-x-1/3 -translate-y-1/3 rounded-full opacity-[0.07]" style={{ background: caseStudy.accent }} />
        <div className="relative">
          <div className="mb-4 flex flex-wrap items-center gap-2"><Badge tone="teal">Case {caseStudy.number} of 03</Badge>{caseMechanisms.map((item) => <Badge key={item.id}>{item.shortTitle}</Badge>)}<Badge tone="amber">Educational scenario</Badge></div>
          <h1 className="max-w-4xl text-2xl font-semibold leading-tight tracking-[-0.03em] text-[#16324F] sm:text-[34px]">{caseStudy.title}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{caseStudy.summary}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="flex gap-3 rounded-lg bg-[#F8FAFC] p-4"><Microscope size={18} className="mt-0.5 shrink-0 text-[#6686A5]" /><div><div className="eyebrow mb-1.5">{isSimple ? 'Which microbe' : 'Organism context'}</div><div className="text-xs leading-5 text-slate-700">{caseStudy.organism}</div></div></div>
            <div className="flex gap-3 rounded-lg bg-[#F8FAFC] p-4"><Dna size={18} className="mt-0.5 shrink-0 text-[#138A83]" /><div><div className="eyebrow mb-1.5">{isSimple ? 'Medicines involved' : 'Associated antimicrobial classes'}</div><div className="text-xs leading-5 text-slate-700">{caseStudy.antimicrobialClasses.join(' · ')}</div></div></div>
          </div>
        </div>
      </section>

      {isSimple && (
        <LearningFlow
          activityId={`case:${caseStudy.id}`}
          title="Work through this case"
          description="Seven short stops, in order. Jump ahead, go back, or skip at any point — nothing is locked."
          steps={caseSteps}
          onComplete={
            <div className="mt-3 flex flex-wrap items-center gap-2.5 rounded-lg border border-teal-200 bg-teal-50/60 p-3">
              <span className="text-xs font-semibold text-[#0F6F69]">Next step:</span>
              <button type="button" className="btn-secondary h-9 px-3 text-xs" onClick={() => navigate(`/mechanisms?mechanism=${mechanism.id}`)}>See how {mechanism.shortTitle.toLowerCase()} works</button>
              <button type="button" className="text-xs font-semibold text-[#138A83] hover:underline" onClick={() => navigate('/explorer')}>Explore another case</button>
            </div>
          }
        />
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <section data-rovi="case-explanation" tabIndex={-1} className="card p-5 outline-none sm:p-6">
            <div className="eyebrow mb-3">{isSimple ? 'What this result means' : 'Scientific explanation'}</div>
            <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#16324F]">Understanding the mechanism</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{caseStudy.explanation}</p>
            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4"><div className="mb-1 text-xs font-semibold text-[#16324F]">Why context changes interpretation</div><p className="text-xs leading-5 text-slate-600">{caseMechanisms.map((item) => item.significance).join(' ')}</p></div>
          </section>

          <section data-rovi="case-notes" tabIndex={-1} className="card p-5 outline-none sm:p-6">
            <div className="mb-4 flex items-center gap-2"><FileText size={17} className="text-[#D69B36]" /><div><div className="eyebrow">{isSimple ? 'Private to this browser' : 'Private local working notes'}</div><h2 className="mt-1 text-lg font-semibold text-[#16324F]">{isSimple ? 'Write down your questions' : 'Record questions for this case'}</h2></div></div>
            <label htmlFor="case-note" className="field-label">Note</label>
            <textarea id="case-note" value={noteBody} maxLength={4000} onChange={(event) => setNoteBody(event.target.value)} className="min-h-24 w-full rounded-lg border border-slate-300 p-3 text-sm leading-6 focus:border-[#138A83]" placeholder="Capture an observation, uncertainty, or follow-up question. Do not enter patient identifiers." />
            <div className="mt-2 flex items-center justify-between gap-3"><span className="text-[10px] text-slate-400">{noteBody.length} / 4000</span><button className="btn-secondary" disabled={!noteBody.trim()} onClick={() => { if (addNote(caseStudy.id, noteBody)) setNoteBody('') }}>Save note</button></div>
            {caseNotes.length > 0 && <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">{caseNotes.map((note) => <article key={note.id} className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4"><div className="flex items-start justify-between gap-3"><span className="text-[10px] text-slate-400">Saved {new Date(note.createdAt).toLocaleString()}</span><button className="icon-button h-8 w-8" onClick={() => deleteNote(note.id)} aria-label="Delete case note"><Trash2 size={14} /></button></div><p className="mt-2 whitespace-pre-wrap text-xs leading-6 text-slate-600">{note.body}</p></article>)}</div>}
          </section>

          <section data-rovi="case-onehealth" tabIndex={-1} className="card p-5 outline-none sm:p-6">
            <div className="mb-4 flex items-center gap-2"><Globe2 size={18} className="text-[#138A83]" /><div><div className="eyebrow">{isSimple ? 'People, animals, and the environment' : 'One Health lens'}</div><h2 className="mt-1 text-lg font-semibold text-[#16324F]">Connections, not assumptions</h2></div></div>
            <p className="text-sm leading-7 text-slate-600">{caseStudy.oneHealth}</p>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {['Human', 'Animal', 'Environment'].map((label, index) => <div key={label} className="rounded-lg border border-slate-200 bg-white px-2 py-3 text-center text-[11px] font-semibold text-slate-600">{label}{index < 2 && <ArrowRight size={12} className="mx-auto mt-2 text-slate-300" />}</div>)}
            </div>
            <p className="mt-3 text-[10px] leading-5 text-slate-500">Illustrative relationship map. Arrows indicate shared pathways for investigation, not proven direction of transmission.</p>
          </section>

          <section data-rovi="case-inquiry" className="card overflow-hidden">
            <div className="border-b border-slate-200 p-5 sm:p-6"><div className="eyebrow mb-2">{isSimple ? 'Think about these' : 'Guided inquiry'}</div><h2 className="text-lg font-semibold text-[#16324F]">Questions for further exploration</h2></div>
            <div className="divide-y divide-slate-100">
              {caseStudy.investigationPrompts.map((prompt, index) => (
                <div key={prompt}>
                  <button onClick={() => setOpenPrompt(openPrompt === index ? null : index)} className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6" aria-expanded={openPrompt === index}>
                    <span className="science-mono flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-50 text-[11px] font-semibold text-[#138A83]">0{index + 1}</span>
                    <span className="flex-1 text-sm font-medium leading-6 text-[#16324F]">{prompt}</span>
                    <ChevronDown size={16} className={`shrink-0 text-slate-400 transition ${openPrompt === index ? 'rotate-180' : ''}`} />
                  </button>
                  {openPrompt === index && <div className="px-5 pb-5 pl-16 text-xs leading-6 text-slate-600 sm:px-6">Use the gene library and mechanism visualizer to compare what is known, what is measured, and what still requires evidence. This prompt is an educational starting point, not an experimental protocol.</div>}
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <section data-rovi="case-genes" tabIndex={-1} className="card p-5 outline-none">
            <div className="eyebrow mb-3">{isSimple ? 'The genes in this case' : 'Relevant gene examples'}</div>
            <div className="space-y-2">{caseGenes.map((gene) => <button key={gene.id} onClick={() => setSelectedGene(gene)} className="flex w-full items-center justify-between rounded-lg border border-slate-200 p-3 text-left transition hover:border-[#138A83]/40 hover:bg-teal-50/40"><div><div className="science-mono text-sm font-semibold text-[#16324F]">{gene.name}</div><div className="mt-1 text-[10px] text-slate-500">{gene.category}</div></div><ArrowRight size={14} className="text-slate-400" /></button>)}</div>
            <Link to={`/mechanisms?mechanism=${mechanism.id}`} className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#16324F] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#234765]">Open mechanism diagram <ArrowRight size={14} /></Link>
          </section>
          <section className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
            <div className="mb-3 flex items-center gap-2"><ShieldCheck size={17} className="text-[#A77522]" /><h2 className="text-sm font-semibold text-amber-900">{isSimple ? 'What this case cannot tell you' : 'Educational interpretation'}</h2></div>
            <p className="text-xs leading-6 text-amber-900/80">{caseStudy.interpretation}</p>
          </section>
          <div data-rovi="case-evidence" tabIndex={-1} className="outline-none">
            <ScientificEvidence evidence={caseStudy} compact />
          </div>
          <section data-rovi="case-mismatch" tabIndex={-1} className="card p-5 outline-none">
            <div className="eyebrow mb-1">{isSimple ? 'When genetic findings and laboratory results do not match' : 'Distinct evidence layers'}</div>
            <p className="mb-3 text-[10px] leading-4 text-slate-500">These are complementary questions, not a required sequence.</p>
            <div className="space-y-4">{['Gene presence', 'Gene expression', 'Demonstrated phenotype'].map((label, index) => <div key={label} className="flex gap-3"><div className={`science-mono flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${index === 2 ? 'bg-[#16324F] text-white' : 'bg-slate-100 text-slate-500'}`}>{index + 1}</div><div><div className="text-xs font-semibold text-[#16324F]">{label}</div><div className="mt-1 text-[10px] leading-4 text-slate-500">{index === 0 ? 'Molecular detection' : index === 1 ? 'Transcript or protein evidence' : 'Measured susceptibility under defined conditions'}</div></div></div>)}</div>
            {isSimple && evidenceLayers && <div className="mt-4 border-t border-slate-100 pt-3"><TermHint term={evidenceLayers.label} explanation={termToExplanation(evidenceLayers)} compact /></div>}
          </section>
        </aside>
      </div>

      <Drawer open={Boolean(selectedGene)} onClose={() => setSelectedGene(null)} title={selectedGene?.name ?? 'Gene details'} subtitle="Case-associated reference gene">{selectedGene && <GeneDetail gene={selectedGene} />}</Drawer>
    </div>
  )
}
