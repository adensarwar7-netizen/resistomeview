export type Role =
  | 'Microbiology Student'
  | 'Researcher'
  | 'One Health Analyst'
  | 'Guest / Evaluator'

export interface DemoUser {
  role: Role
  email: string
  enteredAt: string
}

export interface Gene {
  id: string
  name: string
  family: string
  category: string
  function: string
  mechanismSummary: string
  antimicrobialClasses: string[]
  oneHealth: string
  interpretationNote: string
  referenceIds: string[]
}

export interface MechanismStep {
  id: string
  title: string
  description: string
}

export interface Mechanism {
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

export interface CaseStudy {
  id: string
  number: string
  title: string
  subtitle: string
  organism: string
  geneIds: string[]
  mechanismId: string
  antimicrobialClasses: string[]
  summary: string
  explanation: string
  oneHealth: string
  interpretation: string
  investigationPrompts: string[]
  accent: string
}

export interface HealthSector {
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
