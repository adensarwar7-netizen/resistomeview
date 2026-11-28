import type { EvidenceClassification, InvestigationDraft, InvestigationReport, InvestigationReportBlock, InvestigationTopic, Language } from '../types'

/** Headings and origin labels, supplied by the caller so the report follows the selected language. */
export interface ReportLabels {
  question: string
  biology: string
  determinants: string
  evidence: string
  conclusions: string
  notConclusions: string
  limitations: string
  notes: string
  yourInput: string
  curated: string
  illustrative: string
  provenance: string
  preparedOn: string
  dataset: string
}

const MAX_ITEMS = 24
const MAX_ITEM_LENGTH = 1200

function clip(value: string): string {
  return value.trim().slice(0, MAX_ITEM_LENGTH)
}

function block(heading: string, origin: InvestigationReportBlock['origin'], items: string[]): InvestigationReportBlock | null {
  const cleaned = items.map(clip).filter(Boolean).slice(0, MAX_ITEMS)
  return cleaned.length > 0 ? { heading, origin, items: cleaned } : null
}

/**
 * The report is assembled only from what the visitor actually did: their own question and
 * notes, plus the curated records the topic points at. Nothing is inferred or scored.
 */
export function buildInvestigationReport(params: {
  topic: InvestigationTopic
  draft: InvestigationDraft
  labels: ReportLabels
  datasetVersion: string
  preparedAt: string
  language: Language
  /** Display names for `topic.geneIds`, so the report never shows a record slug in place of a gene symbol. */
  determinants: string[]
  /** Translated wording for each evidence level; the level itself is never renamed or rescored. */
  levelLabel: (level: EvidenceClassification) => string
}): InvestigationReport {
  const { topic, draft, labels, datasetVersion, preparedAt, language, determinants, levelLabel } = params

  const blocks = [
    block(labels.question, 'user', [draft.question, draft.notes]),
    block(labels.biology, 'curated', [topic.biologyScientific, topic.takeaway]),
    block(labels.determinants, 'curated', determinants),
    block(labels.evidence, 'curated', topic.connections.map((connection) => `${connection.scientific} [${levelLabel(connection.level)}]`)),
    block(labels.conclusions, 'curated', topic.canConclude),
    block(labels.notConclusions, 'curated', topic.cannotConclude),
    block(labels.limitations, 'curated', topic.limitations),
  ].filter(Boolean) as InvestigationReportBlock[]

  return {
    version: 1,
    topicId: topic.id,
    question: clip(draft.question) || topic.question,
    preparedAt,
    language,
    blocks,
    provenance: [
      `${labels.dataset}: ${datasetVersion}`,
      ...topic.referenceIds.map((id) => `${id} (${topic.id})`),
    ],
    limitations: topic.limitations.map(clip),
  }
}

function escapeTable(value: string): string {
  return value.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ')
}

/** Markdown, with each block's origin stated in its heading so provenance survives export. */
export function reportToMarkdown(report: InvestigationReport, labels: ReportLabels): string {
  const originLabel: Record<InvestigationReportBlock['origin'], string> = {
    user: labels.yourInput,
    curated: labels.curated,
    illustrative: labels.illustrative,
  }
  const lines = [
    `# ${labels.question}`,
    '',
    `- ${labels.preparedOn}: ${report.preparedAt}`,
    `- Topic: ${report.topicId}`,
    `- ${labels.provenance}: ${report.provenance.length} entries`,
    '',
    `## ${labels.question} (${originLabel.user})`,
    '',
    report.question,
  ]

  for (const section of report.blocks) {
    if (section.heading === labels.question) continue
    lines.push('', `## ${section.heading} (${originLabel[section.origin]})`, '')
    for (const item of section.items) lines.push(`- ${item}`)
  }

  lines.push('', `## ${labels.provenance}`, '')
  for (const entry of report.provenance) lines.push(`- ${entry}`)

  if (report.limitations.length > 0) {
    lines.push('', `## ${labels.limitations}`, '')
    for (const entry of report.limitations) lines.push(`- ${escapeTable(entry)}`)
  }

  lines.push('', `---`, '', `${labels.curated} · ${labels.illustrative} · ${report.language.toUpperCase()}`)
  return lines.join('\n')
}

export function reportToJson(report: InvestigationReport): string {
  return `${JSON.stringify(report, null, 2)}\n`
}

/**
 * Object URLs are revoked on the next tick: Safari can cancel a download whose URL is released
 * synchronously, and leaving it alive would retain the report in memory for the tab's lifetime.
 */
export function downloadTextFile(filename: string, mime: string, content: string): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false
  const url = URL.createObjectURL(new Blob([content], { type: `${mime};charset=utf-8` }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.rel = 'noopener'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 4000)
  return true
}

export function reportFilename(topicId: string, preparedAt: string, extension: string): string {
  const stamp = preparedAt.replace(/[:.]/g, '-').slice(0, 19)
  return `resistomeview-investigation-${topicId}-${stamp}.${extension}`
}
