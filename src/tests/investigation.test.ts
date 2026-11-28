import { describe, expect, it } from 'vitest'
import { investigationTopics } from '../data/investigationTopics'
import { genes } from '../data/genes'
import { mechanisms } from '../data/mechanisms'
import { caseStudies } from '../data/cases'
import { references } from '../data/references'
import { healthSectors } from '../data/oneHealth'
import { buildInvestigationReport, reportToJson, reportToMarkdown } from '../lib/investigationReport'
import type { InvestigationDraft, InvestigationTopic } from '../types'
import type { ReportLabels } from '../lib/investigationReport'

const labels: ReportLabels = {
  question: 'Your question',
  biology: 'What is happening',
  determinants: 'Molecular determinants',
  evidence: 'Evidence map',
  conclusions: 'What can be concluded',
  notConclusions: 'What cannot be concluded',
  limitations: 'Limitations',
  notes: 'Notes',
  yourInput: 'Your input',
  curated: 'Curated',
  illustrative: 'Illustrative',
  provenance: 'Provenance',
  preparedOn: 'Prepared on',
  dataset: 'Dataset',
}

const topic: InvestigationTopic = investigationTopics[1]

function draftFor(overrides: Partial<InvestigationDraft> = {}): InvestigationDraft {
  return {
    topicId: topic.id,
    question: 'Does finding a resistance gene mean the infection is resistant?',
    step: 6,
    inspectedConnections: [],
    compareKind: 'genes',
    compareIds: [],
    notes: 'Detection and susceptibility are different kinds of evidence.',
    updatedAt: '2026-11-27T00:00:00.000Z',
    ...overrides,
  }
}

function build(draft: InvestigationDraft) {
  return buildInvestigationReport({
    topic,
    draft,
    labels,
    datasetVersion: 'bundled local dataset',
    preparedAt: '2026-11-27T00:00:00.000Z',
    language: 'en',
    determinants: topic.geneIds.map((id) => genes.find((gene) => gene.id === id)?.name ?? id),
    levelLabel: (level) => `level:${level}`,
  })
}

describe('curated investigation topics', () => {
  it('names only records that exist in the bundled library', () => {
    const geneIds = new Set(genes.map((item) => item.id))
    const mechanismIds = new Set(mechanisms.map((item) => item.id))
    const caseIds = new Set(caseStudies.map((item) => item.id))
    const referenceIds = new Set(references.map((item) => item.id))

    for (const item of investigationTopics) {
      for (const id of item.geneIds) expect(geneIds.has(id), `${item.id} gene ${id}`).toBe(true)
      for (const id of item.mechanismIds) expect(mechanismIds.has(id), `${item.id} mechanism ${id}`).toBe(true)
      for (const id of item.caseIds) expect(caseIds.has(id), `${item.id} case ${id}`).toBe(true)
      for (const id of item.referenceIds) expect(referenceIds.has(id), `${item.id} reference ${id}`).toBe(true)
      expect(item.id.length).toBeGreaterThan(0)
    }
  })

  it('keeps every evidence-map endpoint resolvable', () => {
    const resolvers: Record<string, (id: string) => boolean> = {
      gene: (id) => genes.some((item) => item.id === id),
      mechanism: (id) => mechanisms.some((item) => item.id === id),
      case: (id) => caseStudies.some((item) => item.id === id),
      sector: (id) => healthSectors.some((item) => item.id === id),
    }
    for (const item of investigationTopics) {
      for (const connection of item.connections) {
        for (const node of [connection.from, connection.to]) {
          const [column, id] = node.split(':')
          expect(resolvers[column]?.(id), `${item.id}: ${node}`).toBe(true)
        }
        expect(['encodes', 'explains', 'observed-in', 'supported-by', 'shared-with']).toContain(connection.kind)
      }
    }
  })

  it('grades evidence with the library vocabulary rather than invented scores', () => {
    for (const item of investigationTopics) {
      for (const connection of item.connections) {
        expect(['established', 'context-dependent', 'illustrative', 'unverified']).toContain(connection.level)
        expect(connection.referenceIds.length).toBeGreaterThan(0)
      }
    }
  })

  it('states what cannot be concluded and the limits of each topic', () => {
    for (const item of investigationTopics) {
      expect(item.cannotConclude.length).toBeGreaterThan(0)
      expect(item.limitations.length).toBeGreaterThan(0)
      expect(item.canConclude.length).toBeGreaterThan(0)
    }
  })
})

describe('investigation report', () => {
  it('separates what the visitor wrote from curated content', () => {
    const report = build(draftFor())
    const userBlocks = report.blocks.filter((block) => block.origin === 'user')
    expect(userBlocks).toHaveLength(1)
    expect(userBlocks[0].items).toEqual([report.question, 'Detection and susceptibility are different kinds of evidence.'])
    for (const block of report.blocks.filter((item) => item.origin === 'curated')) {
      expect(block.items.join(' ')).not.toContain('Detection and susceptibility are different')
    }
  })

  it('shows determinant display names rather than record slugs', () => {
    const report = build(draftFor())
    const determinants = report.blocks.find((block) => block.heading === labels.determinants)
    expect(determinants?.items).toEqual(topic.geneIds.map((id) => genes.find((gene) => gene.id === id)?.name ?? id))
    expect(determinants?.items.join(' ')).not.toContain('bla-ctx-m')
  })

  it('labels evidence strength in the caller language', () => {
    const report = build(draftFor())
    const evidence = report.blocks.find((block) => block.heading === labels.evidence)
    expect(evidence?.items.length).toBe(topic.connections.length)
    for (const item of evidence?.items ?? []) expect(item).toContain('[level:')
  })

  it('drops empty visitor input and clips oversized input', () => {
    const report = build(draftFor({ question: '   ', notes: 'x'.repeat(3000) }))
    const userBlock = report.blocks.find((block) => block.origin === 'user')
    expect(userBlock?.items).toEqual(['x'.repeat(1200)])
    expect(report.question).toBe(topic.question)
  })

  it('carries provenance into both export formats', () => {
    const report = build(draftFor())
    expect(report.provenance[0]).toContain(labels.dataset)
    const markdown = reportToMarkdown(report, labels)
    expect(markdown).toContain(`## ${labels.question} (${labels.yourInput})`)
    expect(markdown).toContain(`## ${labels.determinants} (${labels.curated})`)
    expect(markdown).toContain(`## ${labels.provenance}`)
    expect(markdown).toContain(`## ${labels.limitations}`)
    expect(JSON.parse(reportToJson(report)).blocks.length).toBe(report.blocks.length)
  })
})
