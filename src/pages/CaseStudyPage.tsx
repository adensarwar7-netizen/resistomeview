import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Bookmark, ChevronDown, Dna, FileText, Globe2, Microscope, ShieldCheck, Trash2 } from 'lucide-react'
import { Badge } from '../components/Logo'
import { Drawer } from '../components/UI'
import { GeneDetail } from '../components/GeneDetail'
import { ScientificEvidence } from '../components/ScientificEvidence'
import { LearningFlow, TermHint } from '../components/Experience'
import { termToExplanation } from '../data/glossary'
import { localizedGlossaryTerm } from '../data/localized'
import { useWorkspace } from '../context/WorkspaceContext'
import { useExperience } from '../context/useExperience'
import { caseStudies } from '../data/cases'
import { localizedCase, localizedGenes, localizedMechanisms } from '../data/localized'
import { formatSavedDate } from '../lib/dateFormat'
import { useLanguage } from '../i18n/LanguageContext'
import type { Gene } from '../types'
import { NotFoundPage } from './NotFoundPage'

export function CaseStudyPage() {
  const { caseId } = useParams()
  const navigate = useNavigate()
  const { s, t, isUrdu, language } = useLanguage()
  const cs = s.explore.caseStudy
  const [selectedGene, setSelectedGene] = useState<Gene | null>(null)
  const [openPrompt, setOpenPrompt] = useState<number | null>(0)
  const [noteBody, setNoteBody] = useState('')
  const { toggleBookmark, isBookmarked, addNote, deleteNote, data } = useWorkspace()
  const { isSimple } = useExperience()
  const caseStudy = localizedCase(caseId ?? '', language)

  // The step identifiers and their targets are data; only the labels follow the language.
  const caseSteps = [
    { id: 'found', label: cs.steps.found, target: 'case-summary' },
    { id: 'explanation', label: cs.steps.explanation, target: 'case-explanation' },
    { id: 'mismatch', label: cs.steps.mismatch, target: 'case-mismatch' },
    { id: 'onehealth', label: cs.steps.onehealth, target: 'case-onehealth' },
    { id: 'genes', label: cs.steps.genes, target: 'case-genes' },
    { id: 'evidence', label: cs.steps.evidence, target: 'case-evidence' },
    { id: 'notes', label: cs.steps.notes, target: 'case-notes' },
  ]

  if (!caseStudy) return <NotFoundPage />
  const saved = isBookmarked('case', caseStudy.id)
  const caseNotes = data.notes.filter((note) => note.caseId === caseStudy.id)

  const localizedMechanismList = localizedMechanisms(language)
  const localizedGeneList = localizedGenes(language)
  const caseTotal = String(caseStudies.length).padStart(2, '0')

  const caseMechanisms = caseStudy.mechanismIds.flatMap((id) => {
    const mechanism = localizedMechanismList.find((item) => item.id === id)
    return mechanism ? [mechanism] : []
  })
  const caseGenes = caseStudy.geneIds.flatMap((id) => {
    const gene = localizedGeneList.find((item) => item.id === id)
    return gene ? [gene] : []
  })
  const mechanism = caseMechanisms[0] ?? localizedMechanismList[0]
  const evidenceLayers = localizedGlossaryTerm('evidence-layers', language)
  const sectors = [cs.sectorHuman, cs.sectorAnimal, cs.sectorEnvironment]
  const evidenceLayersList = [
    { label: cs.layerPresence, hint: cs.layerPresenceHint },
    { label: cs.layerExpression, hint: cs.layerExpressionHint },
    { label: cs.layerPhenotype, hint: cs.layerPhenotypeHint },
  ]

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><button onClick={() => navigate('/explorer')} className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 transition hover:text-[#138A83]"><ArrowLeft size={15} className="rtl:-scale-x-100" /> {isSimple ? cs.backSimple : cs.backScientific}</button><button onClick={() => toggleBookmark('case', caseStudy.id)} className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition ${saved ? 'border-[#138A83] bg-teal-50 text-[#138A83]' : 'border-slate-200 bg-white text-slate-600 hover:border-[#138A83]/40'}`} aria-pressed={saved}><Bookmark size={14} fill={saved ? 'currentColor' : 'none'} />{saved ? cs.caseSaved : cs.saveCase}</button></div>
      <section data-rovi="case-summary" tabIndex={-1} className="relative mb-6 overflow-hidden rounded-xl border border-slate-200 bg-white p-6 outline-none sm:p-8" style={{ borderTopColor: caseStudy.accent, borderTopWidth: 3 }}>
        <div className="absolute end-0 top-0 h-44 w-44 translate-x-1/3 -translate-y-1/3 rounded-full opacity-[0.07] rtl:-translate-x-1/3" style={{ background: caseStudy.accent }} />
        <div className="relative">
          <div className="mb-4 flex flex-wrap items-center gap-2"><Badge tone="teal">{t(cs.caseOfTotal, { number: caseStudy.number, total: caseTotal })}</Badge>{caseMechanisms.map((item) => <Badge key={item.id}>{item.shortTitle}</Badge>)}<Badge tone="amber">{cs.educationalScenario}</Badge></div>
          <h1 className={`max-w-4xl text-2xl font-semibold leading-tight tracking-[-0.03em] text-[#16324F] sm:text-[34px] ${isUrdu ? '!tracking-normal' : ''}`}>{caseStudy.title}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{caseStudy.summary}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="flex gap-3 rounded-lg bg-[#F8FAFC] p-4"><Microscope size={18} className="mt-0.5 shrink-0 text-[#6686A5]" /><div><div className="eyebrow mb-1.5">{isSimple ? cs.organismSimple : cs.organismScientific}</div><div className="text-xs leading-5 text-slate-700">{caseStudy.organism}</div></div></div>
            <div className="flex gap-3 rounded-lg bg-[#F8FAFC] p-4"><Dna size={18} className="mt-0.5 shrink-0 text-[#138A83]" /><div><div className="eyebrow mb-1.5">{isSimple ? cs.medicinesSimple : cs.medicinesScientific}</div><div className="text-xs leading-5 text-slate-700">{caseStudy.antimicrobialClasses.join(' · ')}</div></div></div>
          </div>
        </div>
      </section>

      {isSimple && (
        <LearningFlow
          activityId={`case:${caseStudy.id}`}
          title={cs.flowTitle}
          description={cs.flowDescription}
          steps={caseSteps}
          onComplete={
            <div className="mt-3 flex flex-wrap items-center gap-2.5 rounded-lg border border-teal-200 bg-teal-50/60 p-3">
              <span className="text-xs font-semibold text-[#0F6F69]">{cs.nextStep}</span>
              <button type="button" className="btn-secondary h-9 px-3 text-xs" onClick={() => navigate(`/mechanisms?mechanism=${mechanism.id}`)}>{t(cs.seeHowWorks, { name: mechanism.shortTitle.toLowerCase() })}</button>
              <button type="button" className="text-xs font-semibold text-[#138A83] hover:underline" onClick={() => navigate('/explorer')}>{cs.exploreAnother}</button>
            </div>
          }
        />
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <section data-rovi="case-explanation" tabIndex={-1} className="card p-5 outline-none sm:p-6">
            <div className="eyebrow mb-3">{isSimple ? cs.explanationSimple : cs.explanationScientific}</div>
            <h2 className={`text-lg font-semibold tracking-[-0.02em] text-[#16324F] ${isUrdu ? '!tracking-normal' : ''}`}>{cs.mechanismHeading}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{caseStudy.explanation}</p>
            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4"><div className="mb-1 text-xs font-semibold text-[#16324F]">{cs.whyContext}</div><p className="text-xs leading-5 text-slate-600">{caseMechanisms.map((item) => item.significance).join(' ')}</p></div>
          </section>

          <section data-rovi="case-notes" tabIndex={-1} className="card p-5 outline-none sm:p-6">
            <div className="mb-4 flex items-center gap-2"><FileText size={17} className="text-[#D69B36]" /><div><div className="eyebrow">{isSimple ? cs.notesPrivacySimple : cs.notesPrivacyScientific}</div><h2 className="mt-1 text-lg font-semibold text-[#16324F]">{isSimple ? cs.notesTitleSimple : cs.notesTitleScientific}</h2></div></div>
            <label htmlFor="case-note" className="field-label">{cs.noteLabel}</label>
            <textarea id="case-note" value={noteBody} maxLength={4000} onChange={(event) => setNoteBody(event.target.value)} className="min-h-24 w-full rounded-lg border border-slate-300 p-3 text-sm leading-6 focus:border-[#138A83]" placeholder={cs.notePlaceholder} />
            <div className="mt-2 flex items-center justify-between gap-3"><span className="text-[10px] text-slate-400">{noteBody.length} / 4000</span><button className="btn-secondary" disabled={!noteBody.trim()} onClick={() => { if (addNote(caseStudy.id, noteBody)) setNoteBody('') }}>{cs.saveNote}</button></div>
            {caseNotes.length > 0 && <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">{caseNotes.map((note) => <article key={note.id} className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4"><div className="flex items-start justify-between gap-3"><span className="text-[10px] text-slate-400">{t(cs.noteSavedOn, { date: formatSavedDate(note.createdAt, language) })}</span><button className="icon-button h-8 w-8" onClick={() => deleteNote(note.id)} aria-label={cs.deleteNoteAria}><Trash2 size={14} /></button></div><p className="mt-2 whitespace-pre-wrap text-xs leading-6 text-slate-600">{note.body}</p></article>)}</div>}
          </section>

          <section data-rovi="case-onehealth" tabIndex={-1} className="card p-5 outline-none sm:p-6">
            <div className="mb-4 flex items-center gap-2"><Globe2 size={18} className="text-[#138A83]" /><div><div className="eyebrow">{isSimple ? cs.oneHealthSimple : cs.oneHealthScientific}</div><h2 className="mt-1 text-lg font-semibold text-[#16324F]">{cs.connectionsHeading}</h2></div></div>
            <p className="text-sm leading-7 text-slate-600">{caseStudy.oneHealth}</p>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {sectors.map((label, index) => <div key={label} className="rounded-lg border border-slate-200 bg-white px-2 py-3 text-center text-[11px] font-semibold text-slate-600">{label}{index < 2 && <ArrowRight size={12} className="mx-auto mt-2 text-slate-300 rtl:-scale-x-100" />}</div>)}
            </div>
            <p className="mt-3 text-[10px] leading-5 text-slate-500">{cs.connectionCaption}</p>
          </section>

          <section data-rovi="case-inquiry" className="card overflow-hidden">
            <div className="border-b border-slate-200 p-5 sm:p-6"><div className="eyebrow mb-2">{isSimple ? cs.promptsSimple : cs.promptsScientific}</div><h2 className="text-lg font-semibold text-[#16324F]">{cs.promptsHeading}</h2></div>
            <div className="divide-y divide-slate-100">
              {caseStudy.investigationPrompts.map((prompt, index) => (
                <div key={prompt}>
                  <button onClick={() => setOpenPrompt(openPrompt === index ? null : index)} className="flex w-full items-center gap-4 px-5 py-4 text-start sm:px-6" aria-expanded={openPrompt === index}>
                    <span className="science-mono flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-50 text-[11px] font-semibold text-[#138A83]">0{index + 1}</span>
                    <span className="flex-1 text-sm font-medium leading-6 text-[#16324F]">{prompt}</span>
                    <ChevronDown size={16} className={`shrink-0 text-slate-400 transition ${openPrompt === index ? 'rotate-180' : ''}`} />
                  </button>
                  {openPrompt === index && <div className="px-5 pb-5 ps-16 text-xs leading-6 text-slate-600 sm:px-6">{cs.promptBody}</div>}
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <section data-rovi="case-genes" tabIndex={-1} className="card p-5 outline-none">
            <div className="eyebrow mb-3">{isSimple ? cs.genesSimple : cs.genesScientific}</div>
            <div className="space-y-2">{caseGenes.map((gene) => <button key={gene.id} onClick={() => setSelectedGene(gene)} className="flex w-full items-center justify-between rounded-lg border border-slate-200 p-3 text-start transition hover:border-[#138A83]/40 hover:bg-teal-50/40"><div><div className="science-mono text-sm font-semibold text-[#16324F]">{gene.name}</div><div className="mt-1 text-[10px] text-slate-500">{gene.category}</div></div><ArrowRight size={14} className="text-slate-400 rtl:-scale-x-100" /></button>)}</div>
            <Link to={`/mechanisms?mechanism=${mechanism.id}`} className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#16324F] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#234765]">{cs.openMechanism} <ArrowRight size={14} className="rtl:-scale-x-100" /></Link>
          </section>
          <section className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
            <div className="mb-3 flex items-center gap-2"><ShieldCheck size={17} className="text-[#A77522]" /><h2 className="text-sm font-semibold text-amber-900">{isSimple ? cs.cannotSimple : cs.cannotScientific}</h2></div>
            <p className="text-xs leading-6 text-amber-900/80">{caseStudy.interpretation}</p>
          </section>
          <div data-rovi="case-evidence" tabIndex={-1} className="outline-none">
            <ScientificEvidence evidence={caseStudy} compact />
          </div>
          <section data-rovi="case-mismatch" tabIndex={-1} className="card p-5 outline-none">
            <div className="eyebrow mb-1">{isSimple ? cs.mismatchSimple : cs.mismatchScientific}</div>
            <p className="mb-3 text-[10px] leading-4 text-slate-500">{cs.mismatchNote}</p>
            <div className="space-y-4">{evidenceLayersList.map((layer, index) => <div key={layer.label} className="flex gap-3"><div className={`science-mono flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${index === 2 ? 'bg-[#16324F] text-white' : 'bg-slate-100 text-slate-500'}`}>{index + 1}</div><div><div className="text-xs font-semibold text-[#16324F]">{layer.label}</div><div className="mt-1 text-[10px] leading-4 text-slate-500">{layer.hint}</div></div></div>)}</div>
            {isSimple && evidenceLayers && <div className="mt-4 border-t border-slate-100 pt-3"><TermHint term={evidenceLayers.label} explanation={termToExplanation(evidenceLayers)} compact /></div>}
          </section>
        </aside>
      </div>

      <Drawer open={Boolean(selectedGene)} onClose={() => setSelectedGene(null)} title={selectedGene?.name ?? s.explore.explorer.geneDetails} subtitle={cs.drawerSubtitle}>{selectedGene && <GeneDetail gene={selectedGene} />}</Drawer>
    </div>
  )
}
