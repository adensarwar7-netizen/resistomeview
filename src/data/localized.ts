import type { CaseStudy, Gene, GlossaryTerm, HealthSector, InvestigationTopic, Mechanism, Reference } from '../types'
import { localizeWith } from '../i18n/core'
import { caseUr } from './ur/cases'
import { geneUr } from './ur/genes'
import { glossaryUr } from './ur/glossary'
import { investigationTopicUr } from './ur/investigation'
import { mechanismUr } from './ur/mechanisms'
import { healthSectorUr } from './ur/oneHealth'
import { referenceUr } from './ur/references'
import { mechanisms } from './mechanisms'
import { caseStudies } from './cases'
import { genes } from './genes'
import { healthSectors } from './oneHealth'
import { glossary } from './glossary'
import { investigationTopics } from './investigationTopics'
import { references } from './references'
import type { Language } from '../types'

/**
 * Curated records stay English at rest and gain Urdu at read time, keyed by `id`, so a gene
 * symbol, an organism name or a reference URL can never drift between the two languages.
 */
export function localizedMechanisms(language: Language): Mechanism[] {
  return mechanisms.map((item) => localizeWith(item, mechanismUr[item.id], language))
}

export function localizedCases(language: Language): CaseStudy[] {
  return caseStudies.map((item) => localizeWith(item, caseUr[item.id], language))
}

export function localizedGenes(language: Language): Gene[] {
  return genes.map((item) => localizeWith(item, geneUr[item.id], language))
}

export function localizedSectors(language: Language): HealthSector[] {
  return healthSectors.map((item) => localizeWith(item, healthSectorUr[item.id], language))
}

export function localizedGlossary(language: Language): GlossaryTerm[] {
  return glossary.map((item) => localizeWith(item, glossaryUr[item.id], language))
}

export function localizedReferences(language: Language): Reference[] {
  return references.map((item) => localizeWith(item, referenceUr[item.id], language))
}

export function localizedGene(id: string, language: Language): Gene | undefined {
  const record = genes.find((item) => item.id === id)
  return record && localizeWith(record, geneUr[id], language)
}

export function localizedMechanism(id: string, language: Language): Mechanism | undefined {
  const record = mechanisms.find((item) => item.id === id)
  return record && localizeWith(record, mechanismUr[id], language)
}

export function localizedCase(id: string, language: Language): CaseStudy | undefined {
  const record = caseStudies.find((item) => item.id === id)
  return record && localizeWith(record, caseUr[id], language)
}

export function localizedSector(id: string, language: Language): HealthSector | undefined {
  const record = healthSectors.find((item) => item.id === id)
  return record && localizeWith(record, healthSectorUr[id], language)
}

export function localizedReference(id: string, language: Language): Reference | undefined {
  const record = references.find((item) => item.id === id)
  return record && localizeWith(record, referenceUr[id], language)
}

/** Pass the result to `termToExplanation` from `./glossary` when only the explanation is needed. */
export function localizedGlossaryTerm(id: string, language: Language): GlossaryTerm | undefined {
  const record = glossary.find((item) => item.id === id)
  return record && localizeWith(record, glossaryUr[id], language)
}

export function localizedInvestigationTopics(language: Language): InvestigationTopic[] {
  return investigationTopics.map((item) => localizeWith(item, investigationTopicUr[item.id], language))
}

export function localizedInvestigationTopic(id: string, language: Language): InvestigationTopic | undefined {
  const record = investigationTopics.find((item) => item.id === id)
  return record && localizeWith(record, investigationTopicUr[id], language)
}
