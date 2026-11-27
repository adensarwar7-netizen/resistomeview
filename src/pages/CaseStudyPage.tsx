import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronDown, Dna, Globe2, Microscope, ShieldCheck } from 'lucide-react'
import { Badge } from '../components/Logo'
import { Drawer } from '../components/UI'
import { GeneDetail } from '../components/GeneDetail'
import { caseStudies } from '../data/cases'
import { genes } from '../data/genes'
import { mechanisms } from '../data/mechanisms'
import type { Gene } from '../types'
import { NotFoundPage } from './NotFoundPage'

export function CaseStudyPage() {
  const { caseId } = useParams()
  const navigate = useNavigate()
  const [selectedGene, setSelectedGene] = useState<Gene | null>(null)
  const [openPrompt, setOpenPrompt] = useState<number | null>(0)
  const caseStudy = caseStudies.find((item) => item.id === caseId)

  if (!caseStudy) return <NotFoundPage />

  const mechanism = mechanisms.find((item) => item.id === caseStudy.mechanismId)!
  const caseGenes = caseStudy.geneIds.map((id) => genes.find((gene) => gene.id === id)!)

  return (
    <div>
      <button onClick={() => navigate('/explorer')} className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-slate-600 transition hover:text-[#138A83]"><ArrowLeft size={15} /> Back to AMR Explorer</button>
      <section className="relative mb-6 overflow-hidden rounded-xl border border-slate-200 bg-white p-6 sm:p-8" style={{ borderTopColor: caseStudy.accent, borderTopWidth: 3 }}>
        <div className="absolute right-0 top-0 h-44 w-44 translate-x-1/3 -translate-y-1/3 rounded-full opacity-[0.07]" style={{ background: caseStudy.accent }} />
        <div className="relative">
          <div className="mb-4 flex flex-wrap items-center gap-2"><Badge tone="teal">Case {caseStudy.number} of 03</Badge><Badge>{mechanism.shortTitle}</Badge><Badge tone="amber">Educational scenario</Badge></div>
          <h1 className="max-w-4xl text-2xl font-semibold leading-tight tracking-[-0.03em] text-[#16324F] sm:text-[34px]">{caseStudy.title}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{caseStudy.summary}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="flex gap-3 rounded-lg bg-[#F8FAFC] p-4"><Microscope size={18} className="mt-0.5 shrink-0 text-[#6686A5]" /><div><div className="eyebrow mb-1.5">Organism context</div><div className="text-xs leading-5 text-slate-700">{caseStudy.organism}</div></div></div>
            <div className="flex gap-3 rounded-lg bg-[#F8FAFC] p-4"><Dna size={18} className="mt-0.5 shrink-0 text-[#138A83]" /><div><div className="eyebrow mb-1.5">Associated antimicrobial classes</div><div className="text-xs leading-5 text-slate-700">{caseStudy.antimicrobialClasses.join(' · ')}</div></div></div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <section className="card p-5 sm:p-6">
            <div className="eyebrow mb-3">Scientific explanation</div>
            <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#16324F]">Understanding the mechanism</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{caseStudy.explanation}</p>
            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4"><div className="mb-1 text-xs font-semibold text-[#16324F]">Why context changes interpretation</div><p className="text-xs leading-5 text-slate-600">{mechanism.significance}</p></div>
          </section>

          <section className="card p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2"><Globe2 size={18} className="text-[#138A83]" /><div><div className="eyebrow">One Health lens</div><h2 className="mt-1 text-lg font-semibold text-[#16324F]">Connections, not assumptions</h2></div></div>
            <p className="text-sm leading-7 text-slate-600">{caseStudy.oneHealth}</p>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {['Human', 'Animal', 'Environment'].map((label, index) => <div key={label} className="rounded-lg border border-slate-200 bg-white px-2 py-3 text-center text-[11px] font-semibold text-slate-600">{label}{index < 2 && <ArrowRight size={12} className="mx-auto mt-2 text-slate-300" />}</div>)}
            </div>
            <p className="mt-3 text-[10px] leading-5 text-slate-500">Illustrative relationship map. Arrows indicate shared pathways for investigation, not proven direction of transmission.</p>
          </section>

          <section className="card overflow-hidden">
            <div className="border-b border-slate-200 p-5 sm:p-6"><div className="eyebrow mb-2">Guided inquiry</div><h2 className="text-lg font-semibold text-[#16324F]">Questions for further exploration</h2></div>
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
          <section className="card p-5">
            <div className="eyebrow mb-3">Relevant gene examples</div>
            <div className="space-y-2">{caseGenes.map((gene) => <button key={gene.id} onClick={() => setSelectedGene(gene)} className="flex w-full items-center justify-between rounded-lg border border-slate-200 p-3 text-left transition hover:border-[#138A83]/40 hover:bg-teal-50/40"><div><div className="science-mono text-sm font-semibold text-[#16324F]">{gene.name}</div><div className="mt-1 text-[10px] text-slate-500">{gene.category}</div></div><ArrowRight size={14} className="text-slate-400" /></button>)}</div>
            <Link to={`/mechanisms?mechanism=${mechanism.id}`} className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#16324F] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#234765]">Open mechanism diagram <ArrowRight size={14} /></Link>
          </section>
          <section className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
            <div className="mb-3 flex items-center gap-2"><ShieldCheck size={17} className="text-[#A77522]" /><h2 className="text-sm font-semibold text-amber-900">Educational interpretation</h2></div>
            <p className="text-xs leading-6 text-amber-900/80">{caseStudy.interpretation}</p>
          </section>
          <section className="card p-5">
            <div className="eyebrow mb-3">Evidence ladder</div>
            <div className="space-y-4">{['Gene presence', 'Gene expression', 'Demonstrated phenotype'].map((label, index) => <div key={label} className="flex gap-3"><div className={`science-mono flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${index === 2 ? 'bg-[#16324F] text-white' : 'bg-slate-100 text-slate-500'}`}>{index + 1}</div><div><div className="text-xs font-semibold text-[#16324F]">{label}</div><div className="mt-1 text-[10px] leading-4 text-slate-500">{index === 0 ? 'Molecular detection' : index === 1 ? 'Transcript or protein evidence' : 'Measured susceptibility under defined conditions'}</div></div></div>)}</div>
          </section>
        </aside>
      </div>

      <Drawer open={Boolean(selectedGene)} onClose={() => setSelectedGene(null)} title={selectedGene?.name ?? 'Gene details'} subtitle="Case-associated reference gene">{selectedGene && <GeneDetail gene={selectedGene} />}</Drawer>
    </div>
  )
}
