import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Dna, Info, Layers3 } from 'lucide-react'
import { PageHeader, Badge } from '../components/Logo'
import { DiscoverPlayPlayer } from '../components/DiscoverPlayPlayer'
import { MechanismDiagram } from '../components/MechanismDiagram'
import { Drawer, Modal } from '../components/UI'
import { GeneDetail } from '../components/GeneDetail'
import { ScientificEvidence } from '../components/ScientificEvidence'
import { TermHint } from '../components/Experience'
import { termToExplanation } from '../data/glossary'
import { localizedGenes, localizedGlossaryTerm, localizedMechanisms } from '../data/localized'
import { videoForMechanism } from '../data/discoverPlay'
import { useLanguage } from '../i18n/LanguageContext'
import { useWorkspace } from '../context/WorkspaceContext'
import { useExperience } from '../context/useExperience'
import type { Gene } from '../types'

/** Each mechanism is named after the process it describes, so that process is explained beside it. */
const MECHANISM_TERMS: Record<string, string[]> = {
  'enzymatic-inactivation': ['enzyme-inactivation', 'esbl'],
  'target-alteration': ['target-modification'],
  'active-efflux': ['efflux-pump'],
  'reduced-permeability': ['susceptibility-testing'],
  'pathway-bypass': ['resistance-gene'],
  'biofilm-tolerance': ['evidence-layers'],
}

export function MechanismsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedId = searchParams.get('mechanism')
  const { data, status, setPreference } = useWorkspace()
  const { isSimple } = useExperience()
  const { s, t, isUrdu, language } = useLanguage()
  const list = useMemo(() => localizedMechanisms(language), [language])
  const geneList = useMemo(() => localizedGenes(language), [language])
  const selected = list.find((item) => item.id === requestedId)
    ?? list.find((item) => item.id === data.preferences.mechanismId)
    ?? list[0]
  const [activeStep, setActiveStep] = useState(() => data.preferences.mechanismId === selected.id ? data.preferences.activeStep : 0)
  const [selectedGene, setSelectedGene] = useState<Gene | null>(null)
  const [showGuide, setShowGuide] = useState(false)
  const selectedVideo = videoForMechanism(selected.id)

  useEffect(() => {
    setActiveStep(data.preferences.mechanismId === selected.id ? data.preferences.activeStep : 0)
    setPreference('mechanismId', selected.id)
    if (requestedId && requestedId !== selected.id) setSearchParams({ mechanism: selected.id }, { replace: true })
  }, [selected.id, status])

  const selectMechanism = (id: string) => {
    setSearchParams({ mechanism: id }, { replace: true })
    setPreference('mechanismId', id)
    setPreference('activeStep', 0)
    setActiveStep(0)
  }

  const selectStep = (index: number) => {
    setActiveStep(index)
    setPreference('activeStep', index)
  }

  const currentIndex = list.findIndex((item) => item.id === selected.id)
  const previous = list[(currentIndex - 1 + list.length) % list.length]
  const next = list[(currentIndex + 1) % list.length]

  return (
    <div>
      <PageHeader
        eyebrow={isSimple ? s.science.mechanisms.eyebrowSimple : s.science.mechanisms.eyebrowScientific}
        title={isSimple ? s.science.mechanisms.titleSimple : s.science.mechanisms.titleScientific}
        description={isSimple ? s.science.mechanisms.descriptionSimple : s.science.mechanisms.descriptionScientific}
        actions={<button className="btn-secondary" onClick={() => setShowGuide(true)}><Info size={15} /> {s.science.mechanisms.howToRead}</button>}
      />

      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside data-rovi="mechanism-list">
          <div className="card overflow-hidden lg:sticky lg:top-[100px]">
            <div className="border-b border-slate-200 px-4 py-3.5"><div className="flex items-center gap-2 text-xs font-semibold text-[#16324F]"><Layers3 size={15} className="text-[#138A83]" /> {s.science.mechanisms.collection}</div></div>
            <nav className="space-y-1 p-2" aria-label={s.science.mechanisms.selectionAria}>
              {list.map((mechanism, index) => (
                <button key={mechanism.id} onClick={() => selectMechanism(mechanism.id)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-start transition ${selected.id === mechanism.id ? 'bg-[#16324F] text-white' : 'text-slate-600 hover:bg-slate-50 hover:text-[#16324F]'}`}>
                  <span className="science-mono flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[10px] font-semibold" style={{ background: selected.id === mechanism.id ? 'rgba(255,255,255,.1)' : `${mechanism.color}12`, color: selected.id === mechanism.id ? '#8FE0D5' : mechanism.color }}>0{index + 1}</span>
                  <span className="text-xs font-medium leading-5">{mechanism.shortTitle}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        <div className="min-w-0 space-y-6">
          <section data-rovi="mechanism-diagram" className="card overflow-hidden">
            <div className="border-b border-slate-200 p-5 sm:p-6">
              <div className="mb-3 flex flex-wrap items-center gap-2"><Badge tone="teal">{t(s.science.mechanisms.badge, { current: `0${currentIndex + 1}`, total: `0${list.length}` })}</Badge><Badge tone="amber">{isSimple ? s.science.mechanisms.badgeSimple : s.science.mechanisms.badgeScientific}</Badge></div>
              <h2 className={`text-xl font-semibold tracking-[-0.02em] text-[#16324F] sm:text-2xl ${isUrdu ? '!tracking-normal' : ''}`}>{selected.title}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{selected.description}</p>
            </div>
            <div className="p-4 sm:p-6">
              <MechanismDiagram key={selected.id} mechanism={selected} activeStep={activeStep} onStepChange={selectStep} />
              <div data-rovi="mechanism-steps" className="mt-4 grid gap-2 sm:grid-cols-3">
                {selected.steps.map((step, index) => (
                  <button key={step.id} onClick={() => selectStep(index)} className={`rounded-lg border p-3 text-start transition ${activeStep === index ? 'border-[#138A83] bg-teal-50/70' : 'border-slate-200 bg-white hover:border-slate-300'}`} aria-pressed={activeStep === index}>
                    <div className={`science-mono mb-1.5 text-[10px] font-semibold ${activeStep === index ? 'text-[#138A83]' : 'text-slate-400'}`}>{t(s.science.mechanisms.stepLabel, { n: `0${index + 1}` })}</div>
                    <div className="text-xs font-semibold leading-5 text-[#16324F]">{step.title}</div>
                  </button>
                ))}
              </div>
              <div data-rovi="mechanism-explanation" key={`${selected.id}-${activeStep}`} className="animate-page-in mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5">
                <div className="eyebrow mb-2">{t(s.science.mechanisms.selectedStep, { n: `0${activeStep + 1}` })}</div>
                <h3 className="text-sm font-semibold text-[#16324F]">{selected.steps[activeStep].title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{selected.steps[activeStep].description}</p>
                {isSimple && (MECHANISM_TERMS[selected.id] ?? []).map((termId) => { const term = localizedGlossaryTerm(termId, language); return term ? <div key={termId} className="mt-3"><TermHint term={term.label} explanation={termToExplanation(term)} compact /></div> : null })}
              </div>
              {selectedVideo && <div className="mt-5"><DiscoverPlayPlayer key={selected.id} video={selectedVideo} headingLevel={3} /></div>}
            </div>
          </section>

          <div className="grid gap-5 md:grid-cols-2">
            <section data-rovi="mechanism-markers" className="card p-5">
              <div className="mb-3 flex items-center gap-2"><Dna size={16} className="text-[#138A83]" /><h3 className="text-sm font-semibold text-[#16324F]">{isSimple ? s.science.mechanisms.markersHeadingSimple : s.science.mechanisms.markersHeadingScientific}</h3></div>
              <div className="space-y-2">{selected.markers.map((marker) => { const gene = geneList.find((item) => item.name === marker); return gene ? <button key={marker} onClick={() => setSelectedGene(gene)} className="science-mono flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2.5 text-start text-xs font-semibold text-[#16324F] transition hover:border-[#138A83]/40 hover:bg-teal-50/40">{marker}<ArrowRight size={13} className="text-slate-400 rtl:-scale-x-100" /></button> : <div key={marker} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs leading-5 text-slate-600">{marker}</div> })}</div>
              <p className="mt-3 text-[10px] leading-5 text-slate-500">{s.science.mechanisms.markersNote}</p>
            </section>
            <section className="card p-5">
              <div className="eyebrow mb-2">{isSimple ? s.science.mechanisms.classesHeadingSimple : s.science.mechanisms.classesHeadingScientific}</div>
              <div className="mb-5 flex flex-wrap gap-1.5">{selected.antimicrobialClasses.map((item) => <Badge key={item} tone="blue">{item}</Badge>)}</div>
              <div className="eyebrow mb-2">{isSimple ? s.science.mechanisms.significanceHeadingSimple : s.science.mechanisms.significanceHeadingScientific}</div>
              <p className="text-xs leading-6 text-slate-600">{selected.significance}</p>
              <div className="mt-4"><ScientificEvidence evidence={selected} compact /></div>
            </section>
          </div>

          <div className="flex flex-col justify-between gap-3 sm:flex-row">
            <button className="btn-secondary" onClick={() => selectMechanism(previous.id)}><ArrowLeft size={15} className="rtl:-scale-x-100" /> {previous.shortTitle}</button>
            <button className="btn-secondary" onClick={() => selectMechanism(next.id)}>{next.shortTitle} <ArrowRight size={15} className="rtl:-scale-x-100" /></button>
          </div>
        </div>
      </div>

      <Drawer open={Boolean(selectedGene)} onClose={() => setSelectedGene(null)} title={selectedGene?.name ?? s.science.mechanisms.geneDetails} subtitle={s.science.mechanisms.drawerSubtitle}>{selectedGene && <GeneDetail gene={selectedGene} />}</Drawer>
      <Modal open={showGuide} onClose={() => setShowGuide(false)} title={s.science.mechanisms.guideTitle}>
        <div className="space-y-4 text-sm leading-6 text-slate-600">
          <p>{s.science.mechanisms.guideIntro}</p>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4"><div className="text-xs font-semibold text-[#16324F]">{s.science.mechanisms.guideSequence}</div><ol className="mt-2 list-decimal space-y-1 ps-5 text-xs"><li>{s.science.mechanisms.guideStep1}</li><li>{s.science.mechanisms.guideStep2}</li><li>{s.science.mechanisms.guideStep3}</li><li>{s.science.mechanisms.guideStep4}</li></ol></div>
          <p>{s.science.mechanisms.guideOutro}</p>
        </div>
      </Modal>
    </div>
  )
}
