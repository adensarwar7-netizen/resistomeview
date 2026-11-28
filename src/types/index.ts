export type Role =
  | 'Microbiology Student'
  | 'Researcher'
  | 'One Health Analyst'
  | 'Guest / Evaluator'

export type EvidenceClassification = 'established' | 'context-dependent' | 'illustrative' | 'unverified'

export interface EvidenceMetadata {
  classification: EvidenceClassification
  referenceIds: string[]
  limitations: string[]
}

export interface DemoUser {
  role: Role
  email: string
  enteredAt: string
  workspaceId: string
}

export interface Gene extends EvidenceMetadata {
  id: string
  name: string
  family: string
  category: string
  function: string
  mechanismSummary: string
  antimicrobialClasses: string[]
  oneHealth: string
  interpretationNote: string
  ur?: UrduText<Gene>
}

export interface MechanismStep {
  id: string
  title: string
  description: string
}

export interface Mechanism extends EvidenceMetadata {
  id: string
  title: string
  shortTitle: string
  diagram: 'enzyme' | 'target' | 'permeability' | 'efflux' | 'bypass' | 'biofilm'
  description: string
  significance: string
  markers: string[]
  antimicrobialClasses: string[]
  color: string
  steps: MechanismStep[]
  ur?: MechanismUrdu
}

export interface CaseStudy extends EvidenceMetadata {
  id: string
  number: string
  title: string
  subtitle: string
  organism: string
  geneIds: string[]
  mechanismIds: string[]
  antimicrobialClasses: string[]
  summary: string
  explanation: string
  oneHealth: string
  interpretation: string
  investigationPrompts: string[]
  accent: string
  ur?: UrduText<CaseStudy>
}

export interface HealthSector extends EvidenceMetadata {
  id: string
  title: string
  shortTitle: string
  description: string
  surveillance: string[]
  examples: string[]
  connectionNote: string
  emphasis: {
    label: string
    value: number
  }[]
  ur?: UrduText<HealthSector>
}

export interface Reference {
  id: string
  organization: string
  title: string
  url: string
  description: string
  topics: string[]
  sourceType: 'Fact sheet' | 'Book' | 'Database' | 'Programme' | 'Guide' | 'Textbook' | 'Journal article' | 'Technical document'
  authors?: string
  year?: number
  publishedAt?: string
  doi?: string
  version?: string
  validUntil?: string
  reviewedAt: string
  verificationStatus: 'metadata-reviewed' | 'source-excerpt-reviewed' | 'not-independently-verified'
  limitations: string[]
  ur?: UrduText<Reference>
}

export type Language = 'en' | 'ur'

/**
 * Translated prose for a curated record. Keys mirror the record's own field names so the
 * English object stays the source of truth for identifiers, symbols, numbers and URLs.
 */
export type UrduText<T> = {
  [K in keyof T as K extends 'ur' ? never : K]?: T[K] extends string ? string : T[K] extends readonly string[] ? readonly string[] : never
}

/** `steps` is the one nested record set in the curated data, so it is overlaid position by position. */
export type MechanismUrdu = UrduText<Omit<Mechanism, 'steps' | 'classification' | 'referenceIds' | 'color'>> & {
  steps?: UrduText<MechanismStep>[]
}

/** Level A/B term card content: familiar wording first, then the correct scientific wording. */
export interface TermExplanation {
  plain: string
  scientific: string
  example: string
  deeper?: string
  ur?: UrduText<Omit<TermExplanation, 'ur'>>
}

export interface GlossaryTerm extends TermExplanation {
  id: string
  /** Familiar-language label shown in Simple View. */
  label: string
  /** Correct scientific term. */
  term: string
}

export interface GuideText {
  title: string
  intro: string
  points: string[]
}

export interface GuideSection {
  id: string
  en: GuideText
  ur: GuideText
}

export interface SimulatedMicResult {
  id: string
  agent: string
  category: 'Access' | 'Watch'
  mic: number
  illustrativeBreakpoint: number
  interpretation: string
}

export type ViewMode = 'simple' | 'scientific'

export interface WorkspacePreferences {
  language: Language
  sidebarCollapsed: boolean
  mechanismId: string
  activeStep: number
  sectorId: string
  micResultId: string
  viewMode: ViewMode
  guidanceEnabled: boolean
  motionEnabled: boolean
}

/** Per-activity learning progress, keyed by activity identifier. */
export type WorkspaceProgress = Record<string, number>

export interface WorkspaceBookmark {
  type: 'case' | 'gene'
  id: string
  savedAt: string
}

export interface WorkspaceNote {
  id: string
  caseId: string
  body: string
  createdAt: string
  updatedAt: string
}

export interface WorkspaceAnalysis {
  id: string
  title: string
  question: string
  notes: string
  caseId?: string
  geneId?: string
  createdAt: string
  updatedAt: string
  /** Present once the visitor generates a report; the analysis list also holds work in progress. */
  report?: InvestigationReport
  draft?: InvestigationDraft
}

export interface WorkspaceHistoryEntry {
  id: string
  path: string
  /** Title captured at visit time, kept for workspaces written before routes carried the label. */
  label?: string
  visitedAt: string
}

/** One labelled edge in the evidence map: what connects to what, and what supports that claim. */
export interface InvestigationConnection {
  id: string
  /** Node identifier such as `gene:bla-ctx-m` or `mechanism:enzymatic-inactivation`. */
  from: string
  to: string
  /** Relationship wording shown on the edge. */
  kind: 'encodes' | 'explains' | 'observed-in' | 'supported-by' | 'shared-with'
  /** What the edge means, in familiar language. */
  reading: string
  /** The same claim stated precisely. */
  scientific: string
  referenceIds: string[]
  level: EvidenceClassification
}

/**
 * A question the studio can actually support from the bundled dataset. Topics are curated
 * rather than generated: an investigation is only offered where there is evidence to show.
 */
export interface InvestigationTopic {
  id: string
  label: string
  question: string
  biologyPlain: string
  biologyScientific: string
  takeaway: string
  mechanismIds: string[]
  geneIds: string[]
  caseIds: string[]
  referenceIds: string[]
  connections: InvestigationConnection[]
  canConclude: string[]
  cannotConclude: string[]
  limitations: string[]
  ur?: InvestigationTopicUrdu
}

export type InvestigationTopicUrdu =
  UrduText<Omit<InvestigationTopic, 'connections' | 'ur' | 'mechanismIds' | 'geneIds' | 'caseIds' | 'referenceIds' | 'id'>> & {
    connections?: UrduText<Omit<InvestigationConnection, 'referenceIds' | 'level' | 'from' | 'to'>>[]
  }

/** Where a report line came from, stated on the line itself. */
export type ReportOrigin = 'user' | 'curated' | 'illustrative'

export interface InvestigationReportBlock {
  heading: string
  origin: ReportOrigin
  items: string[]
}

/** The saved, exportable result of one investigation. */
export interface InvestigationReport {
  version: 1
  topicId: string
  question: string
  preparedAt: string
  language: Language
  blocks: InvestigationReportBlock[]
  /** Bundled sources the report draws on, with the dataset they came from. */
  provenance: string[]
  limitations: string[]
}

/** In-progress studio state, so a visitor can leave and come back to the same step. */
export interface InvestigationDraft {
  topicId: string
  question: string
  step: number
  inspectedConnections: string[]
  compareKind: 'genes' | 'mechanisms' | 'cases' | 'sectors'
  compareIds: string[]
  notes: string
  updatedAt: string
}

export interface WorkspaceData {
  schemaVersion: 1
  preferences: WorkspacePreferences
  bookmarks: WorkspaceBookmark[]
  notes: WorkspaceNote[]
  analyses: WorkspaceAnalysis[]
  history: WorkspaceHistoryEntry[]
  progress: WorkspaceProgress
  updatedAt: string
}
