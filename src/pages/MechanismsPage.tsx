import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Dna, Info, Layers3 } from 'lucide-react'
import { PageHeader, Badge } from '../components/Logo'
import { MechanismDiagram } from '../components/MechanismDiagram'
import { Drawer, Modal } from '../components/UI'
import { GeneDetail } from '../components/GeneDetail'
import { ScientificEvidence } from '../components/ScientificEvidence'
import { mechanisms } from '../data/mechanisms'
import { genes } from '../data/genes'
import { useWorkspace } from '../context/WorkspaceContext'
import { useExperience } from '../context/useExperience'
import type { Gene } from '../types'

export function MechanismsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedId = searchParams.get('mechanism')
  const { data, status, setPreference } = useWorkspace()
  const { isSimple } = useExperience()
  const selected = mechanisms.find((item) => item.id === requestedId)
    ?? mechanisms.find((item) => item.id === data.preferences.mechanismId)
    ?? mechanisms[0]
  const [activeStep, setActiveStep] = useState(() => data.preferences.mechanismId === selected.id ? data.preferences.activeStep : 0)
  const [selectedGene, setSelectedGene] = useState<Gene | null>(null)
  const [showGuide, setShowGuide] = useState(false)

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

  const currentIndex = mechanisms.findIndex((item) => item.id === selected.id)
  const previous = mechanisms[(currentIndex - 1 + mechanisms.length) % mechanisms.length]
  const next = mechanisms[(currentIndex + 1) % mechanisms.length]

  return (
    <div>
      <PageHeader
        eyebrow={isSimple ? 'How resistance works' : 'Molecular mechanism visualizer'}
        title={isSimple ? 'How microbes survive an antibiotic' : 'See how resistance works at a high level'}
        description={isSimple
          ? 'Pick a mechanism, then choose a numbered part of the picture to see what it does. Every picture is a simplified model for learning, not a laboratory protocol.'
          : 'Choose a mechanism, select numbered diagram components, and reveal concise explanations. All diagrams are conceptual, not experimental protocols.'}
        actions={<button className="btn-secondary" onClick={() => setShowGuide(true)}><Info size={15} /> How to read</button>}
      />

      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside data-rovi="mechanism-list">
          <div className="card overflow-hidden lg:sticky lg:top-[100px]">
            <div className="border-b border-slate-200 px-4 py-3.5"><div className="flex items-center gap-2 text-xs font-semibold text-[#16324F]"><Layers3 size={15} className="text-[#138A83]" /> Mechanism collection</div></div>
            <nav className="space-y-1 p-2" aria-label="Mechanism selection">
              {mechanisms.map((mechanism, index) => (
                <button key={mechanism.id} onClick={() => selectMechanism(mechanism.id)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition ${selected.id === mechanism.id ? 'bg-[#16324F] text-white' : 'text-slate-600 hover:bg-slate-50 hover:text-[#16324F]'}`}>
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
              <div className="mb-3 flex flex-wrap items-center gap-2"><Badge tone="teal">Mechanism 0{currentIndex + 1} of 06</Badge><Badge tone="amber">{isSimple ? 'Simplified picture' : 'Conceptual diagram'}</Badge></div>
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#16324F] sm:text-2xl">{selected.title}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{selected.description}</p>
            </div>
            <div className="p-4 sm:p-6">
              <MechanismDiagram key={selected.id} mechanism={selected} activeStep={activeStep} onStepChange={selectStep} />
              <div data-rovi="mechanism-steps" className="mt-4 grid gap-2 sm:grid-cols-3">
                {selected.steps.map((step, index) => (
                  <button key={step.id} onClick={() => selectStep(index)} className={`rounded-lg border p-3 text-left transition ${activeStep === index ? 'border-[#138A83] bg-teal-50/70' : 'border-slate-200 bg-white hover:border-slate-300'}`} aria-pressed={activeStep === index}>
                    <div className={`science-mono mb-1.5 text-[10px] font-semibold ${activeStep === index ? 'text-[#138A83]' : 'text-slate-400'}`}>STEP 0{index + 1}</div>
                    <div className="text-xs font-semibold leading-5 text-[#16324F]">{step.title}</div>
                  </button>
                ))}
              </div>
              <div data-rovi="mechanism-explanation" key={`${selected.id}-${activeStep}`} className="animate-page-in mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5">
                <div className="eyebrow mb-2">Selected step · 0{activeStep + 1}</div>
                <h3 className="text-sm font-semibold text-[#16324F]">{selected.steps[activeStep].title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{selected.steps[activeStep].description}</p>
              </div>
            </div>
          </section>

          <div className="grid gap-5 md:grid-cols-2">
            <section data-rovi="mechanism-markers" className="card p-5">
              <div className="mb-3 flex items-center gap-2"><Dna size={16} className="text-[#138A83]" /><h3 className="text-sm font-semibold text-[#16324F]">{isSimple ? 'Genes linked to this mechanism' : 'Relevant example markers'}</h3></div>
              <div className="space-y-2">{selected.markers.map((marker) => { const gene = genes.find((item) => item.name === marker); return gene ? <button key={marker} onClick={() => setSelectedGene(gene)} className="science-mono flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2.5 text-left text-xs font-semibold text-[#16324F] transition hover:border-[#138A83]/40 hover:bg-teal-50/40">{marker}<ArrowRight size={13} className="text-slate-400" /></button> : <div key={marker} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs leading-5 text-slate-600">{marker}</div> })}</div>
              <p className="mt-3 text-[10px] leading-5 text-slate-500">Markers are examples, not an exhaustive or defining gene list.</p>
            </section>
            <section className="card p-5">
              <div className="eyebrow mb-2">{isSimple ? 'Medicines affected' : 'Associated antimicrobial classes'}</div>
              <div className="mb-5 flex flex-wrap gap-1.5">{selected.antimicrobialClasses.map((item) => <Badge key={item} tone="blue">{item}</Badge>)}</div>
              <div className="eyebrow mb-2">{isSimple ? 'Why it matters' : 'Biological significance'}</div>
              <p className="text-xs leading-6 text-slate-600">{selected.significance}</p>
              <div className="mt-4"><ScientificEvidence evidence={selected} compact /></div>
            </section>
          </div>

          <div className="flex flex-col justify-between gap-3 sm:flex-row">
            <button className="btn-secondary" onClick={() => selectMechanism(previous.id)}><ArrowLeft size={15} /> {previous.shortTitle}</button>
            <button className="btn-secondary" onClick={() => selectMechanism(next.id)}>{next.shortTitle} <ArrowRight size={15} /></button>
          </div>
        </div>
      </div>

      <Drawer open={Boolean(selectedGene)} onClose={() => setSelectedGene(null)} title={selectedGene?.name ?? 'Gene details'} subtitle="Example marker from the selected mechanism">{selectedGene && <GeneDetail gene={selectedGene} />}</Drawer>
      <Modal open={showGuide} onClose={() => setShowGuide(false)} title="How to read the visualizer">
        <div className="space-y-4 text-sm leading-6 text-slate-600">
          <p>Each diagram is a simplified educational model of one high-level resistance process. It is not drawn to molecular scale and does not represent a specific isolate.</p>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4"><div className="text-xs font-semibold text-[#16324F]">Interactive sequence</div><ol className="mt-2 list-decimal space-y-1 pl-5 text-xs"><li>Choose a mechanism from the collection.</li><li>Select a numbered component in the diagram or step card.</li><li>Read the step explanation and its biological context.</li><li>Open a gene marker to inspect interpretation boundaries.</li></ol></div>
          <p>Mechanisms often interact. A diagram isolates one concept so it can be understood clearly; real phenotypes may involve several processes at once.</p>
        </div>
      </Modal>
    </div>
  )
}
