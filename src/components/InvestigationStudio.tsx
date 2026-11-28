import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Copy, Download, ExternalLink, FileJson, RotateCcw, Save } from 'lucide-react'
import { Badge } from './Logo'
import { EvidenceMap } from './EvidenceMap'
import { EmptyState } from './UI'
import { languageNames } from './LanguagePicker'
import { useLanguage } from '../i18n/LanguageContext'
import { useWorkspace } from '../context/WorkspaceContext'
import { useExperience } from '../context/useExperience'
import { caseStudies } from '../data/cases'
import { mechanisms } from '../data/mechanisms'
import { genes } from '../data/genes'
import { healthSectors } from '../data/oneHealth'
import { references } from '../data/references'
import {
  localizedCase,
  localizedCases,
  localizedGene,
  localizedGenes,
  localizedInvestigationTopics,
  localizedMechanism,
  localizedMechanisms,
  localizedReference,
  localizedReferences,
  localizedSector,
  localizedSectors,
} from '../data/localized'
import { buildInvestigationReport, downloadTextFile, reportFilename, reportToJson, reportToMarkdown } from '../lib/investigationReport'
import type { ReportLabels } from '../lib/investigationReport'
import type {
  EvidenceClassification,
  InvestigationConnection,
  InvestigationDraft,
  InvestigationReport,
  InvestigationTopic,
  ReportOrigin,
} from '../types'

const STEP_KEYS = ['step1', 'step2', 'step3', 'step4', 'step5', 'step6', 'step7'] as const
const QUESTION_LIMIT = 400
const NOTES_LIMIT = 3000

type EntryFilter = { kind: 'case' | 'mechanism' | 'organism' | 'class'; value: string }

/**
 * The seven steps are a route through records that already exist in the bundled library. Nothing
 * is generated: a step only shows what the curated topic can actually support, and every claim
 * carries the same evidence level the library already stores for it.
 */
export function InvestigationStudio() {
  const { s, t, language } = useLanguage()
  const { addAnalysis, updateAnalysis, data, status } = useWorkspace()
  const { setProgress } = useExperience()
  const [searchParams, setSearchParams] = useSearchParams()
  const topRef = useRef<HTMLDivElement | null>(null)

  const topics = useMemo(() => localizedInvestigationTopics(language), [language])
  const topicsById = useMemo(() => new Map(topics.map((topic) => [topic.id, topic])), [topics])

  const [entry, setEntry] = useState<EntryFilter | null>(null)
  const [topicId, setTopicId] = useState<string | null>(null)
  const [question, setQuestion] = useState('')
  const [step, setStep] = useState(0)
  const [inspected, setInspected] = useState<string[]>([])
  const [selectedEdge, setSelectedEdge] = useState<string | null>(null)
  const [compareKind, setCompareKind] = useState<InvestigationDraft['compareKind']>('genes')
  const [compareIds, setCompareIds] = useState<string[]>([])
  const [notes, setNotes] = useState('')
  const [analysisId, setAnalysisId] = useState<string | null>(null)
  const [report, setReport] = useState<InvestigationReport | null>(null)
  const [flash, setFlash] = useState<string | null>(null)

  const topic = topicId ? topicsById.get(topicId) ?? null : null

  const labels = useMemo<ReportLabels>(() => ({
    question: s.investigation.questionLabel,
    biology: s.investigation.biologyTitle,
    determinants: s.investigation.determinantsTitle,
    evidence: s.investigation.connectionsTitle,
    conclusions: s.investigation.whatWeCanSay,
    notConclusions: s.investigation.whatWeCannotSay,
    limitations: s.investigation.limitationsTitle,
    notes: s.investigation.notesLabel,
    yourInput: s.investigation.yourInput,
    curated: s.investigation.curated,
    illustrative: s.investigation.illustrative,
    provenance: s.investigation.provenance,
    preparedOn: s.investigation.preparedOn,
    dataset: s.header.localDataset,
  }), [s])

  const levelLabel = useCallback((level: EvidenceClassification) => {
    if (level === 'established') return s.investigation.levelEstablished
    if (level === 'context-dependent') return s.investigation.levelContext
    if (level === 'illustrative') return s.investigation.levelIllustrative
    return s.investigation.levelUnverified
  }, [s])

  const flashMessage = useCallback((message: string) => {
    setFlash(message)
    window.setTimeout(() => setFlash(null), 3000)
  }, [])

  const openTopic = useCallback((next: InvestigationTopic, at = 0) => {
    setTopicId(next.id)
    setQuestion((current) => current || next.question)
    setInspected([])
    setSelectedEdge(null)
    setCompareIds([])
    setCompareKind('genes')
    setNotes('')
    setReport(null)
    setAnalysisId(null)
    setStep(at)
    setProgress(`investigation:${next.id}`, at + 1)
  }, [setProgress])

  // Deep links from the case, gene, mechanism and sector screens land on a topic that can support them.
  useEffect(() => {
    const wanted = searchParams.get('topic') ?? ''
    const fromCase = searchParams.get('case') ?? ''
    const fromMechanism = searchParams.get('mechanism') ?? ''
    if (!wanted && !fromCase && !fromMechanism) return
    const direct = wanted ? topicsById.get(wanted) : undefined
    if (direct) {
      openTopic(direct)
    } else if (fromCase) {
      setEntry({ kind: 'case', value: fromCase })
    } else if (fromMechanism) {
      setEntry({ kind: 'mechanism', value: fromMechanism })
    }
    const cleared = new URLSearchParams(searchParams)
    cleared.delete('topic')
    cleared.delete('case')
    cleared.delete('mechanism')
    setSearchParams(cleared, { replace: true })
    // Only the incoming link is read here; re-running it would wipe an investigation in progress.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicsById])

  const candidates = useMemo(() => {
    if (!entry) return topics
    if (entry.kind === 'case') return topics.filter((item) => item.caseIds.includes(entry.value))
    if (entry.kind === 'mechanism') return topics.filter((item) => item.mechanismIds.includes(entry.value))
    if (entry.kind === 'organism') {
      const ids = caseStudies.filter((item) => item.organism === entry.value).map((item) => item.id)
      return topics.filter((item) => item.caseIds.some((id) => ids.includes(id)))
    }
    const geneIds = genes.filter((item) => item.antimicrobialClasses.includes(entry.value)).map((item) => item.id)
    const mechanismIds = mechanisms.filter((item) => item.antimicrobialClasses.includes(entry.value)).map((item) => item.id)
    return topics.filter((item) => item.geneIds.some((id) => geneIds.includes(id)) || item.mechanismIds.some((id) => mechanismIds.includes(id)))
  }, [entry, topics])

  // Entry chips filter on the canonical record values but are labelled in the active language,
  // using the same canonical-to-localized mapping the explorer applies to its filters.
  const entryChoices = useMemo(() => {
    const labels = new Map<string, string>()
    localizedGenes(language).forEach((local, index) => {
      genes[index]?.antimicrobialClasses.forEach((value, position) => {
        const translated = local.antimicrobialClasses[position]
        if (translated) labels.set(value, translated)
      })
    })
    localizedCases(language).forEach((local, index) => {
      const canonical = caseStudies[index]?.organism
      if (canonical && local.organism) labels.set(canonical, local.organism)
    })
    const collect = (values: string[]) => [...new Set(values)]
      .map((value) => ({ value, label: labels.get(value) ?? value }))
      .sort((a, b) => a.value.localeCompare(b.value))
    return {
      organisms: collect(caseStudies.map((item) => item.organism)),
      classes: collect(genes.flatMap((item) => item.antimicrobialClasses)),
    }
  }, [language])

  const goTo = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(STEP_KEYS.length - 1, next))
    setStep(clamped)
    if (topicId) setProgress(`investigation:${topicId}`, clamped + 1)
    topRef.current?.scrollIntoView({ block: 'start' })
  }, [setProgress, topicId])

  const currentDraft = useCallback((): InvestigationDraft => ({
    topicId: topic?.id ?? '',
    question: question.slice(0, QUESTION_LIMIT),
    step,
    inspectedConnections: inspected.slice(0, 40),
    compareKind,
    compareIds: compareIds.slice(0, 6),
    notes: notes.slice(0, NOTES_LIMIT),
    updatedAt: new Date().toISOString(),
  }), [compareIds, compareKind, inspected, notes, question, step, topic])

  const saveDraft = useCallback(() => {
    if (!topic || status !== 'ready') return null
    const draft = currentDraft()
    if (analysisId) {
      updateAnalysis(analysisId, { question: draft.question, notes: draft.notes, draft })
      return analysisId
    }
    const created = addAnalysis({ title: topic.label.slice(0, 120), question: draft.question, notes: draft.notes, draft })
    if (created) setAnalysisId(created)
    return created
  }, [addAnalysis, analysisId, currentDraft, status, topic, updateAnalysis])

  const generate = useCallback(() => {
    if (!topic) return
    const datasetNote = t(s.investigation.datasetNote, {
      genes: genes.length,
      mechanisms: mechanisms.length,
      cases: caseStudies.length,
      sectors: healthSectors.length,
      references: references.length,
    })
    const built = buildInvestigationReport({
      topic,
      draft: currentDraft(),
      labels,
      datasetVersion: datasetNote,
      preparedAt: new Date().toISOString(),
      language,
      determinants: topic.geneIds.map((id) => localizedGene(id, language)?.name ?? id),
      levelLabel,
    })
    setReport(built)
    const id = saveDraft()
    if (id) updateAnalysis(id, { report: built })
    flashMessage(s.investigation.reportSaved)
  }, [currentDraft, flashMessage, labels, language, levelLabel, saveDraft, s.investigation.datasetNote, s.investigation.reportSaved, t, topic, updateAnalysis])

  const inspect = useCallback((connection: InvestigationConnection) => {
    setSelectedEdge(connection.id)
    setInspected((current) => (current.includes(connection.id) ? current : [...current, connection.id].slice(-40)))
  }, [])

  const selected = useMemo(
    () => topic?.connections.find((connection) => connection.id === selectedEdge) ?? null,
    [selectedEdge, topic],
  )

  const resetAll = useCallback(() => {
    setTopicId(null)
    setQuestion('')
    setStep(0)
    setInspected([])
    setSelectedEdge(null)
    setCompareIds([])
    setNotes('')
    setReport(null)
    setEntry(null)
    setAnalysisId(null)
  }, [])

  const resumable = data.analyses.filter((analysis) => analysis.draft || analysis.report)

  return (
    <div ref={topRef} className="scroll-mt-24" data-rovi="investigation-studio">
      <div className="grid gap-6 lg:grid-cols-[228px_minmax(0,1fr)]">
        <nav aria-label={s.investigation.stepsLabel} className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <ol className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:pb-0">
            {STEP_KEYS.map((key, index) => (
              <li key={key} className="shrink-0 lg:shrink">
                <button
                  type="button"
                  onClick={() => goTo(index)}
                  aria-current={index === step ? 'step' : undefined}
                  className={`flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-start text-xs font-semibold transition ${index === step ? 'border-[#138A83] bg-teal-50 text-[#0f6a64]' : index <= step ? 'border-slate-200 bg-white text-[#16324F] hover:border-[#138A83]' : 'border-dashed border-slate-200 bg-white text-slate-400'}`}
                >
                  {index <= step ? <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#138A83]" /> : <Circle size={14} className="mt-0.5 shrink-0" />}
                  <span className="leading-snug">{s.investigation[key]}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className="mt-3 hidden text-[11px] leading-5 text-slate-500 lg:block">{s.pages.case.skipNote}</p>
        </nav>

        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs font-semibold text-[#138A83]">{t(s.investigation.stepProgress, { current: step + 1 })}</div>
            {topic && (
              <button type="button" className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 hover:text-[#16324F] hover:underline" onClick={resetAll}>
                <RotateCcw size={13} className="rtl:-scale-x-100" /> {s.investigation.reset}
              </button>
            )}
          </div>

          {step === 0 ? (
            <QuestionStep
              topics={topics}
              candidates={candidates}
              entry={entry}
              setEntry={setEntry}
              organisms={entryChoices.organisms}
              drugClasses={entryChoices.classes}
              question={question}
              setQuestion={setQuestion}
              topic={topic}
              onPick={openTopic}
              resumable={resumable}
              onOpenSaved={(id) => {
                const analysis = data.analyses.find((item) => item.id === id)
                const saved = analysis?.draft
                const nextTopic = saved ? topicsById.get(saved.topicId) : null
                if (!analysis || !nextTopic) return
                setTopicId(nextTopic.id)
                setQuestion(saved?.question || nextTopic.question)
                setInspected(saved?.inspectedConnections ?? [])
                setCompareKind(saved?.compareKind ?? 'genes')
                setCompareIds(saved?.compareIds ?? [])
                setNotes(saved?.notes ?? '')
                setReport(analysis.report ?? null)
                setAnalysisId(analysis.id)
                setStep(Math.min(saved?.step ?? 0, STEP_KEYS.length - 1))
              }}
            />
          ) : !topic ? (
            <EmptyState
              title={s.investigation.chooseTopic}
              description={s.investigation.questionHelp}
              action={<button type="button" className="btn-primary" onClick={() => setStep(0)}>{s.common.back}</button>}
            />
          ) : step === 1 ? (
            <BiologyStep topic={topic} />
          ) : step === 2 ? (
            <DeterminantsStep topic={topic} levelLabel={levelLabel} />
          ) : step === 3 ? (
            <MapStep topic={topic} inspected={inspected} selected={selected} onInspect={inspect} levelLabel={levelLabel} />
          ) : step === 4 ? (
            <EvaluationStep topic={topic} />
          ) : step === 5 ? (
            <CompareStep kind={compareKind} setKind={setCompareKind} ids={compareIds} setIds={setCompareIds} />
          ) : (
            <ReportStep
              report={report}
              labels={labels}
              notes={notes}
              setNotes={setNotes}
              onGenerate={generate}
              onSave={saveDraft}
              onNotify={flashMessage}
            />
          )}

          {topic && step > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4">
              <button type="button" className="btn-secondary inline-flex items-center gap-1.5" onClick={() => goTo(step - 1)}>
                <ArrowLeft size={15} className="rtl:-scale-x-100" /> {s.investigation.back}
              </button>
              {step < STEP_KEYS.length - 1 && (
                <button type="button" className="btn-primary inline-flex items-center gap-1.5" onClick={() => goTo(step + 1)}>
                  {s.investigation.nextStep} <ArrowRight size={15} className="rtl:-scale-x-100" />
                </button>
              )}
              {status === 'ready' ? (
                <button
                  type="button"
                  className="ms-auto inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 hover:text-[#16324F] hover:underline"
                  onClick={() => { saveDraft(); flashMessage(s.investigation.draftKept) }}
                >
                  <Save size={13} /> {s.investigation.saveToWorkspace}
                </button>
              ) : (
                <span className="ms-auto text-[11px] text-slate-500">{s.investigation.notSaved}</span>
              )}
            </div>
          )}
        </div>
      </div>

      {flash && (
        <div role="status" aria-live="polite" className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 rounded-full bg-[#16324F] px-4 py-2 text-xs font-semibold text-white shadow-lg">{flash}</div>
      )}
    </div>
  )
}

function QuestionStep({
  topics,
  candidates,
  entry,
  setEntry,
  organisms,
  drugClasses,
  question,
  setQuestion,
  topic,
  onPick,
  resumable,
  onOpenSaved,
}: {
  topics: InvestigationTopic[]
  candidates: InvestigationTopic[]
  entry: EntryFilter | null
  setEntry: (value: EntryFilter | null) => void
  organisms: { value: string; label: string }[]
  drugClasses: { value: string; label: string }[]
  question: string
  setQuestion: (value: string) => void
  topic: InvestigationTopic | null
  onPick: (topic: InvestigationTopic) => void
  resumable: { id: string; title: string; question: string; report?: InvestigationReport; draft?: InvestigationDraft }[]
  onOpenSaved: (id: string) => void
}) {
  const { s, language } = useLanguage()
  const shown = entry ? candidates : topics
  const casesEn = caseStudies.map((item) => localizedCase(item.id, language))
  return (
    <div className="space-y-5">
      <section className="card p-4 sm:p-5" data-rovi="investigation-question">
        <label className="field-label" htmlFor="investigation-question">{s.investigation.questionLabel}</label>
        <textarea
          id="investigation-question"
          value={question}
          rows={3}
          maxLength={QUESTION_LIMIT}
          onChange={(event) => setQuestion(event.target.value.slice(0, QUESTION_LIMIT))}
          placeholder={s.investigation.questionPlaceholder}
          className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm leading-7 text-[#16324F] focus:border-[#138A83]"
        />
        <p className="mt-2 text-[11px] leading-5 text-slate-500">{s.investigation.questionHelp}</p>
      </section>

      <section className="card p-4 sm:p-5">
        <div className="eyebrow mb-1.5">{s.investigation.supportedTopics}</div>
        <p className="text-[11px] leading-5 text-slate-500">{s.investigation.unsupportedTopic}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {shown.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onPick(item)}
              className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition ${topic?.id === item.id ? 'border-[#138A83] bg-teal-50 text-[#0f6a64]' : 'border-slate-200 bg-white text-[#16324F] hover:border-[#138A83]'}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        {shown.length === 0 && (
          <p className="mt-3 text-xs font-semibold text-amber-700">{s.common.notFound} {s.investigation.unsupportedTopic}</p>
        )}
        {entry && (
          <button type="button" className="mt-3 text-[11px] font-semibold text-slate-500 hover:text-[#16324F] hover:underline" onClick={() => setEntry(null)}>
            {s.common.clear}
          </button>
        )}
        {topics.length > 0 && !entry && <p className="mt-3 text-[11px] text-slate-400">{s.investigation.ownQuestion}</p>}
      </section>

      <section className="grid gap-4 md:grid-cols-3" data-rovi="investigation-entries">
        <EntryGroup title={s.investigation.startFromCase} body={s.pages.explorer.intro}>
          {casesEn.map((item) => item && (
            <EntryChip key={item.id} active={entry?.kind === 'case' && entry.value === item.id} onClick={() => setEntry({ kind: 'case', value: item.id })}>
              <span className="me-1 text-slate-400">{item.number}</span>{item.title}
            </EntryChip>
          ))}
        </EntryGroup>
        <EntryGroup title={s.investigation.columns.mechanism} body={s.pages.mechanisms.intro}>
          {mechanisms.map((item) => {
            const record = localizedMechanism(item.id, language)
            return record && (
              <EntryChip key={item.id} active={entry?.kind === 'mechanism' && entry.value === item.id} onClick={() => setEntry({ kind: 'mechanism', value: item.id })}>
                {record.shortTitle}
              </EntryChip>
            )
          })}
        </EntryGroup>
        <EntryGroup title={s.common.organism} body={s.investigation.entryOrganismsBody}>
          {organisms.map((organism) => (
            <EntryChip key={organism.value} active={entry?.kind === 'organism' && entry.value === organism.value} onClick={() => setEntry({ kind: 'organism', value: organism.value })}>
              <span className="science-mono">{organism.label}</span>
            </EntryChip>
          ))}
          <span className="mt-1 w-full text-[10px] font-semibold text-slate-400">{s.investigation.fieldClasses}</span>
          {drugClasses.map((item) => (
            <EntryChip key={item.value} active={entry?.kind === 'class' && entry.value === item.value} onClick={() => setEntry({ kind: 'class', value: item.value })}>
              {item.label}
            </EntryChip>
          ))}
        </EntryGroup>
      </section>

      <section className="card p-4 sm:p-5" data-rovi="investigation-saved">
        <div className="eyebrow mb-1.5">{s.investigation.savedInvestigations}</div>
        {resumable.length === 0 ? (
          <p className="text-xs leading-5 text-slate-500">{s.investigation.noSaved}</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {resumable.slice(0, 6).map((analysis) => (
              <li key={analysis.id} className="flex flex-wrap items-center justify-between gap-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-semibold text-[#16324F]">{analysis.title}</div>
                  <div className="truncate text-[11px] text-slate-500">{analysis.question}</div>
                </div>
                <button type="button" className="btn-secondary h-8 shrink-0 px-3 text-[11px]" onClick={() => onOpenSaved(analysis.id)}>
                  {analysis.report ? s.investigation.reportTitle : s.investigation.continue}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

function EntryGroup({ title, body, children }: { title: string; body: string; children: React.ReactNode }) {
  return (
    <div className="card h-full p-4">
      <div className="text-xs font-semibold text-[#16324F]">{title}</div>
      <p className="mt-1 text-[11px] leading-5 text-slate-500">{body}</p>
      <div className="mt-2.5 flex flex-wrap gap-1.5">{children}</div>
    </div>
  )
}

function EntryChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${active ? 'border-[#138A83] bg-teal-50 text-[#0f6a64]' : 'border-slate-200 bg-white text-slate-600 hover:border-[#138A83]'}`}
    >
      {children}
    </button>
  )
}

function Panel({ id, eyebrow, title, children }: { id?: string; eyebrow?: string; title: string; children: React.ReactNode }) {
  return (
    <section className="card p-4 sm:p-5" data-rovi={id}>
      {eyebrow && <div className="eyebrow mb-1.5">{eyebrow}</div>}
      <h3 className="text-base font-semibold leading-7 text-[#16324F]">{title}</h3>
      {children}
    </section>
  )
}

function BiologyStep({ topic }: { topic: InvestigationTopic }) {
  const { s, language } = useLanguage()
  const { isSimple } = useExperience()
  return (
    <div className="space-y-4">
      <Panel id="investigation-biology" eyebrow={s.investigation.biologyTitle} title={topic.question}>
        <p className="mt-2 text-sm leading-7 text-slate-700">{isSimple ? topic.biologyPlain : topic.biologyScientific}</p>
        {isSimple && (
          <details className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
            <summary className="cursor-pointer text-xs font-semibold text-[#16324F]">{s.investigation.deeperScience}</summary>
            <p className="mt-2 text-xs leading-6 text-slate-600">{topic.biologyScientific}</p>
          </details>
        )}
        <p className="mt-3 text-[11px] leading-5 text-slate-500">{s.investigation.levelMeaning}</p>
      </Panel>

      <Panel eyebrow={s.investigation.takeaway} title={topic.takeaway}>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-slate-50 p-3">
            <div className="text-[10px] font-semibold uppercase text-slate-500">{s.investigation.whyItMatters}</div>
            <p className="mt-1 text-xs leading-6 text-slate-700">{topic.biologyPlain}</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-3">
            <div className="text-[10px] font-semibold uppercase text-slate-500">{s.investigation.howItWorks}</div>
            <ul className="mt-1 space-y-1">
              {topic.mechanismIds.map((id) => {
                const record = localizedMechanism(id, language)
                return record && (
                  <li key={id} className="flex items-start gap-1.5 text-xs leading-6 text-slate-700">
                    <ArrowRight size={12} className="mt-1.5 shrink-0 text-[#138A83] rtl:-scale-x-100" />
                    <Link to={`/mechanisms?mechanism=${id}`} className="hover:text-[#138A83] hover:underline">{record.title}</Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </Panel>

      {topic.caseIds.length > 0 && (
        <Panel eyebrow={s.investigation.familiarExample} title={s.pages.case.summary}>
          <ul className="mt-2 space-y-2">
            {topic.caseIds.map((id) => {
              const record = localizedCase(id, language)
              return record && (
                <li key={id} className="text-xs leading-6 text-slate-700">
                  <Link to={`/explorer/case/${id}`} className="font-semibold text-[#16324F] hover:text-[#138A83] hover:underline">
                    {record.number} {record.title}
                  </Link>
                  <p className="mt-0.5 text-slate-500">{record.subtitle}</p>
                </li>
              )
            })}
          </ul>
        </Panel>
      )}
    </div>
  )
}

function LevelBadge({ level, label }: { level: EvidenceClassification; label: string }) {
  const tone = level === 'established' ? 'teal' : level === 'context-dependent' ? 'amber' : level === 'illustrative' ? 'blue' : 'neutral'
  return <Badge tone={tone}>{label}</Badge>
}

function DeterminantsStep({ topic, levelLabel }: { topic: InvestigationTopic; levelLabel: (level: EvidenceClassification) => string }) {
  const { s, language } = useLanguage()
  const records = topic.geneIds.map((id) => localizedGene(id, language)).filter(Boolean)
  return (
    <div className="space-y-4">
      <Panel id="investigation-determinants" eyebrow={s.investigation.determinantsTitle} title={s.pages.genes.results}>
        <p className="mt-1 text-xs leading-6 text-slate-600">{s.investigation.determinantsHelp}</p>
        <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-6 text-amber-900">{s.investigation.geneNotResistance}</div>
      </Panel>

      {records.map((gene) => gene && (
        <article key={gene.id} className="card p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="science-mono text-sm font-bold text-[#16324F]">{gene.name}</h4>
            <Badge tone="neutral">{gene.family}</Badge>
            <Badge tone="blue">{gene.category}</Badge>
            <span className="ms-auto"><LevelBadge level={gene.classification} label={levelLabel(gene.classification)} /></span>
          </div>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">
            {[
              [s.investigation.fieldFunction, gene.function],
              [s.investigation.fieldMechanism, gene.mechanismSummary],
              [s.investigation.fieldClasses, gene.antimicrobialClasses.join(', ')],
              [s.investigation.fieldOneHealth, gene.oneHealth],
            ].map(([label, value]) => value && (
              <div key={label} className="rounded-lg bg-slate-50 p-3">
                <dt className="text-[10px] font-semibold uppercase text-slate-500">{label}</dt>
                <dd className="mt-1 text-xs leading-6 text-slate-700">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[11px] leading-5 text-slate-500">{s.investigation.fieldInterpretation}: {gene.interpretationNote}</p>
          {gene.limitations.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {gene.limitations.map((item) => <li key={item}><Badge tone="neutral">{item}</Badge></li>)}
            </ul>
          )}
          <Link to={`/genes?search=${encodeURIComponent(gene.name)}`} className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#138A83] hover:underline">
            {s.common.gene} <ArrowRight size={12} className="rtl:-scale-x-100" />
          </Link>
        </article>
      ))}
    </div>
  )
}

function MapStep({
  topic,
  inspected,
  selected,
  onInspect,
  levelLabel,
}: {
  topic: InvestigationTopic
  inspected: string[]
  selected: InvestigationConnection | null
  onInspect: (connection: InvestigationConnection) => void
  levelLabel: (level: EvidenceClassification) => string
}) {
  const { s, language, t } = useLanguage()
  const columnLabel = {
    gene: s.investigation.columns.gene,
    mechanism: s.investigation.columns.mechanism,
    case: s.investigation.columns.case,
    sector: s.investigation.columns.sector,
  }
  const sources = selected ? selected.referenceIds.map((id) => localizedReference(id, language)).filter(Boolean) : []
  return (
    <div className="space-y-4">
      <Panel id="investigation-map" eyebrow={s.investigation.connectionsTitle} title={topic.label}>
        <p className="mt-1 text-xs leading-6 text-slate-600">{s.investigation.connectionsHelp}</p>
      </Panel>

      <EvidenceMap
        topic={topic}
        inspected={inspected}
        onInspect={onInspect}
        labelFor={(node) => nodeLabel(node, language)}
        labels={{
          columnLabel,
          edge: s.investigation.connectionsTitle,
          level: (level) => levelLabel(level as EvidenceClassification),
        }}
      />

      <section className="card p-4 sm:p-5" data-rovi="investigation-connection">
        <div className="eyebrow mb-1.5">{s.investigation.selectedConnection}</div>
        {!selected ? (
          <p className="text-xs leading-6 text-slate-500">{s.investigation.inspectEdge}</p>
        ) : (
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-[#16324F]">
                {nodeLabel(selected.from, language)} <span className="mx-1 text-slate-400">{s.investigation.edgeKinds[selected.kind]}</span> {nodeLabel(selected.to, language)}
              </span>
              <span className="ms-auto"><LevelBadge level={selected.level} label={levelLabel(selected.level)} /></span>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-700">{selected.reading}</p>
            <p className="mt-1.5 text-xs leading-6 text-slate-500">{selected.scientific}</p>
            <div className="mt-3 border-t border-slate-100 pt-3">
              <div className="text-[10px] font-semibold uppercase text-slate-500">{s.common.sources}</div>
              {sources.length === 0 ? (
                <p className="mt-1 text-xs text-slate-500">{s.investigation.noSource}</p>
              ) : (
                <ul className="mt-1.5 space-y-1.5">
                  {sources.map((reference) => reference && (
                    <li key={reference.id}>
                      <a href={reference.url} target="_blank" rel="noreferrer noopener" className="inline-flex items-start gap-1.5 text-xs font-semibold text-[#138A83] hover:underline">
                        {reference.organization}: {reference.title} <ExternalLink size={12} className="mt-0.5 shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

/** Node identifiers are `column:id`; the label comes from the record itself so it follows the language. */
function nodeLabel(node: string, language: 'en' | 'ur'): string {
  const [column, id] = node.split(':')
  if (column === 'gene') return localizedGene(id, language)?.name ?? id
  if (column === 'mechanism') return localizedMechanism(id, language)?.shortTitle ?? id
  if (column === 'case') return localizedCase(id, language)?.title ?? id
  if (column === 'sector') return localizedSector(id, language)?.shortTitle ?? id
  return id
}

function EvaluationStep({ topic }: { topic: InvestigationTopic }) {
  const { s, language } = useLanguage()
  const rows = topic.referenceIds.map((id) => localizedReference(id, language)).filter(Boolean)
  return (
    <div className="space-y-4">
      <Panel id="investigation-evaluation" eyebrow={s.investigation.evaluationTitle} title={s.common.sources}>
        <p className="mt-1 text-xs leading-6 text-slate-600">{s.investigation.evaluationIntro}</p>
      </Panel>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-start text-xs">
            <caption className="sr-only">{s.investigation.evaluationTitle}</caption>
            <thead className="bg-slate-50 text-start text-[10px] uppercase text-slate-500">
              <tr>
                <th scope="col" className="p-3 text-start font-semibold">{s.investigation.sourceName}</th>
                <th scope="col" className="p-3 text-start font-semibold">{s.investigation.finding}</th>
                <th scope="col" className="p-3 text-start font-semibold">{s.investigation.versionInfo}</th>
                <th scope="col" className="p-3 text-start font-semibold">{s.investigation.verification}</th>
                <th scope="col" className="p-3 text-start font-semibold">{s.common.limitations}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((reference) => reference && (
                <tr key={reference.id} className="align-top">
                  <th scope="row" className="p-3 text-start font-semibold text-[#16324F]">
                    <a href={reference.url} target="_blank" rel="noreferrer noopener" className="inline-flex items-start gap-1.5 hover:text-[#138A83] hover:underline">
                      {reference.organization} <ExternalLink size={12} className="mt-0.5 shrink-0" />
                    </a>
                    <span className="mt-0.5 block font-normal text-slate-500">{reference.title}</span>
                  </th>
                  <td className="p-3 text-slate-700">{reference.description}</td>
                  <td className="p-3 text-slate-600">
                    <span className="science-mono">{[reference.version, reference.year, reference.publishedAt].filter(Boolean).join(' · ') || s.common.unknown}</span>
                    <span className="mt-1 block text-[11px] text-slate-400">{s.investigation.reviewedOn} <span className="science-mono">{reference.reviewedAt}</span></span>
                  </td>
                  <td className="p-3 text-slate-600">{reference.verificationStatus === 'metadata-reviewed' ? s.science.references.statusMetadata : reference.verificationStatus === 'source-excerpt-reviewed' ? s.science.references.statusExcerpt : s.science.references.statusUnverified}</td>
                  <td className="p-3 text-slate-600">{reference.limitations.length ? reference.limitations.join(' ') : s.common.unknown}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Panel eyebrow={topic.label} title={s.investigation.whatWeCanSay}>
          <ul className="mt-2 space-y-2">
            {topic.canConclude.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs leading-6 text-slate-700">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#138A83]" /> {item}
              </li>
            ))}
          </ul>
        </Panel>
        <Panel eyebrow={topic.label} title={s.investigation.whatWeCannotSay}>
          <ul className="mt-2 space-y-2">
            {topic.cannotConclude.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs leading-6 text-slate-700">
                <Circle size={14} className="mt-0.5 shrink-0 text-[#B04A3A]" /> {item}
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  )
}

function CompareStep({
  kind,
  setKind,
  ids,
  setIds,
}: {
  kind: InvestigationDraft['compareKind']
  setKind: (value: InvestigationDraft['compareKind']) => void
  ids: string[]
  setIds: (value: string[]) => void
}) {
  const { s, language } = useLanguage()
  const catalogue = useMemo(() => {
    if (kind === 'genes') return localizedGenes(language).map((item) => ({ id: item.id, label: item.name, mono: true, rows: [[s.investigation.fieldFunction, item.function], [s.investigation.fieldMechanism, item.mechanismSummary], [s.investigation.fieldClasses, item.antimicrobialClasses.join(', ')], [s.investigation.fieldOneHealth, item.oneHealth], [s.investigation.fieldInterpretation, item.interpretationNote]] }))
    if (kind === 'mechanisms') return localizedMechanisms(language).map((item) => ({ id: item.id, label: item.shortTitle, mono: false, rows: [[s.investigation.fieldDescription, item.description], [s.investigation.fieldSignificance, item.significance], [s.investigation.fieldMarkers, item.markers.join(', ')], [s.investigation.fieldClasses, item.antimicrobialClasses.join(', ')]] }))
    if (kind === 'cases') return localizedCases(language).map((item) => ({ id: item.id, label: `${item.number} ${item.title}`, mono: false, rows: [[s.common.organism, item.organism], [s.investigation.fieldSummary, item.summary], [s.investigation.fieldExplanation, item.explanation], [s.investigation.fieldOneHealth, item.oneHealth], [s.investigation.fieldInterpretation, item.interpretation]] }))
    return localizedSectors(language).map((item) => ({ id: item.id, label: item.shortTitle, mono: false, rows: [[s.investigation.fieldDescription, item.description], [s.investigation.fieldSurveillance, item.surveillance.join('; ')], [s.investigation.fieldConnectionNote, item.connectionNote]] }))
  }, [kind, language, s])

  const tabs: [InvestigationDraft['compareKind'], string][] = [
    ['genes', s.investigation.compareGenes],
    ['mechanisms', s.investigation.compareMechanisms],
    ['cases', s.investigation.compareCases],
    ['sectors', s.investigation.compareSectors],
  ]
  const chosen = catalogue.filter((item) => ids.includes(item.id))
  const headings = chosen[0]?.rows.map(([label]) => label) ?? []

  const toggle = (id: string) => {
    setIds(ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id].slice(0, 4))
  }

  return (
    <div className="space-y-4" data-rovi="investigation-compare">
      <Panel id="investigation-compare-heading" eyebrow={s.investigation.compareTitle} title={s.investigation.comparisonTable}>
        <p className="mt-1 text-xs leading-6 text-slate-600">{s.investigation.compareHelp}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {tabs.map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => { setKind(value); setIds([]) }}
              className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${kind === value ? 'border-[#138A83] bg-teal-50 text-[#0f6a64]' : 'border-slate-200 bg-white text-slate-600 hover:border-[#138A83]'}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {catalogue.map((item) => (
            <EntryChip key={item.id} active={ids.includes(item.id)} onClick={() => toggle(item.id)}>
              <span className={item.mono ? 'science-mono' : undefined}>{item.label}</span>
            </EntryChip>
          ))}
        </div>
      </Panel>

      {chosen.length < 2 ? (
        <EmptyState title={s.investigation.comparisonTable} description={s.investigation.selectTwo} />
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-xs">
              <caption className="sr-only">{s.investigation.comparisonTable}</caption>
              <thead className="bg-slate-50">
                <tr>
                  <th scope="col" className="p-3 text-start font-semibold text-slate-500">{s.common.evidence}</th>
                  {chosen.map((item) => (
                    <th key={item.id} scope="col" className="p-3 text-start font-semibold text-[#16324F]">
                      <span className={item.mono ? 'science-mono' : undefined}>{item.label}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 align-top">
                {headings.map((heading, index) => (
                  <tr key={heading}>
                    <th scope="row" className="bg-slate-50/60 p-3 text-start text-[10px] font-semibold uppercase text-slate-500">{heading}</th>
                    {chosen.map((item) => (
                      <td key={item.id} className="p-3 leading-6 text-slate-700">{item.rows[index]?.[1] || s.investigation.noCommonField}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

function ReportStep({
  report,
  labels,
  notes,
  setNotes,
  onGenerate,
  onSave,
  onNotify,
}: {
  report: InvestigationReport | null
  labels: ReportLabels
  notes: string
  setNotes: (value: string) => void
  onGenerate: () => void
  onSave: () => string | null
  onNotify: (message: string) => void
}) {
  const { s, t, language } = useLanguage()
  const originLabel = (origin: ReportOrigin) => (origin === 'user' ? labels.yourInput : origin === 'curated' ? labels.curated : labels.illustrative)

  const copy = async () => {
    if (!report) return
    try {
      await navigator.clipboard.writeText(reportToMarkdown(report, labels))
      onNotify(s.investigation.reportCopied)
    } catch {
      onNotify(s.common.copy)
    }
  }

  return (
    <div className="space-y-4">
      <Panel id="investigation-report" eyebrow={s.investigation.reportTitle} title={s.investigation.reportIntro}>
        <label className="field-label mt-3 block" htmlFor="investigation-notes">{labels.notes}</label>
        <textarea
          id="investigation-notes"
          value={notes}
          rows={3}
          maxLength={NOTES_LIMIT}
          onChange={(event) => setNotes(event.target.value.slice(0, NOTES_LIMIT))}
          placeholder={s.investigation.notesPlaceholder}
          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm leading-7 text-[#16324F] focus:border-[#138A83]"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="btn-primary inline-flex items-center gap-1.5" onClick={onGenerate}>
            <FileJson size={15} /> {s.investigation.generateReport}
          </button>
          <button type="button" className="btn-secondary inline-flex items-center gap-1.5" onClick={() => { onSave() ? onNotify(s.investigation.savedToast) : onNotify(s.investigation.notSaved) }}>
            <Save size={15} /> {s.investigation.saveToWorkspace}
          </button>
        </div>
        <p className="mt-2 text-[11px] leading-5 text-slate-500">{s.investigation.exportHint}</p>
      </Panel>

      {!report ? (
        <EmptyState title={s.investigation.reportTitle} description={s.investigation.reportIntro} />
      ) : (
        <div className="card space-y-4 p-4 sm:p-5" data-rovi="investigation-report-output">
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-3 text-[11px] text-slate-500">
            <span>{labels.preparedOn}: <span className="science-mono">{report.preparedAt.slice(0, 10)}</span></span>
            {report.language !== language && <span className="rounded-full bg-amber-50 px-2 py-0.5 font-semibold text-amber-800">{t(s.investigation.preparedIn, { language: languageNames[report.language] })}</span>}
            <span className="ms-auto">{s.investigation.provenance}: {report.provenance.length}</span>
          </div>

          {report.blocks.map((block) => (
            <section key={block.heading}>
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-sm font-semibold text-[#16324F]">{block.heading}</h4>
                <Badge tone={block.origin === 'user' ? 'teal' : block.origin === 'curated' ? 'blue' : 'amber'}>{originLabel(block.origin)}</Badge>
              </div>
              <ul className="mt-1.5 space-y-1.5">
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs leading-6 text-slate-700">
                    <ArrowRight size={12} className="mt-1.5 shrink-0 text-slate-300 rtl:-scale-x-100" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section>
            <h4 className="text-sm font-semibold text-[#16324F]">{labels.provenance}</h4>
            <ul className="mt-1.5 space-y-1">
              {report.provenance.map((line) => <li key={line} className="text-[11px] leading-5 text-slate-600">{line}</li>)}
            </ul>
          </section>

          <section className="rounded-lg border border-amber-200 bg-amber-50 p-3">
            <h4 className="text-xs font-semibold text-amber-900">{s.investigation.limitationsTitle}</h4>
            <ul className="mt-1.5 space-y-1">
              {report.limitations.map((line) => <li key={line} className="text-[11px] leading-5 text-amber-900">{line}</li>)}
            </ul>
          </section>

          <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
            <button
              type="button"
              className="btn-secondary inline-flex items-center gap-1.5"
              onClick={() => { if (downloadTextFile(reportFilename(report.topicId, report.preparedAt, 'md'), 'text/markdown', reportToMarkdown(report, labels))) onNotify(s.investigation.savedToast) }}
            >
              <Download size={15} /> {s.investigation.downloadMarkdown}
            </button>
            <button
              type="button"
              className="btn-secondary inline-flex items-center gap-1.5"
              onClick={() => { if (downloadTextFile(reportFilename(report.topicId, report.preparedAt, 'json'), 'application/json', reportToJson(report))) onNotify(s.investigation.savedToast) }}
            >
              <Download size={15} /> {s.investigation.downloadJson}
            </button>
            <button type="button" className="btn-secondary inline-flex items-center gap-1.5" onClick={copy}>
              <Copy size={15} /> {s.investigation.copyReport}
            </button>
          </div>
        </div>
      )}

      <p className="text-[11px] leading-5 text-slate-500">{s.investigation.geneNotResistance}</p>
      <Link to="/references" className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#138A83] hover:underline">
        {s.common.sources} <ArrowRight size={12} className="rtl:-scale-x-100" />
      </Link>
    </div>
  )
}
