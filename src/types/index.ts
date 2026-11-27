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
}

export type Language = 'en' | 'ur'

export interface GuideSection {
  id: string
  en: {
    title: string
    intro: string
    points: string[]
  }
  ur: {
    title: string
    intro: string
    points: string[]
  }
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
}

export interface WorkspaceHistoryEntry {
  id: string
  path: string
  label: string
  visitedAt: string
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
