import { describe, expect, it } from 'vitest'
import { genes, familyDistribution, geneCategories, geneFamilies } from '../data/genes'
import { mechanisms, markerDistribution } from '../data/mechanisms'
import { caseStudies } from '../data/cases'
import { references, referenceById } from '../data/references'
import { healthSectors } from '../data/oneHealth'
import { simulatedMicResults, micScale, guideSections } from '../data/education'

const expectedGenes = ['blaCTX-M', 'blaTEM', 'blaSHV', 'mecA', 'vanA', 'tetA', 'sul1', 'acrB']

describe('gene library', () => {
  it('contains exactly the eight curated determinants, once each', () => {
    expect(genes.map((gene) => gene.name).sort()).toEqual([...expectedGenes].sort())
    expect(new Set(genes.map((gene) => gene.id)).size).toBe(genes.length)
  })

  it('gives every gene a complete, non-empty educational record', () => {
    for (const gene of genes) {
      expect(gene.id.length).toBeGreaterThan(0)
      expect(gene.name.length).toBeGreaterThan(0)
      expect(gene.family.length).toBeGreaterThan(0)
      expect(gene.category.length).toBeGreaterThan(0)
      expect(gene.function.length).toBeGreaterThan(40)
      expect(gene.mechanismSummary.length).toBeGreaterThan(40)
      expect(gene.interpretationNote.length).toBeGreaterThan(20)
      expect(gene.oneHealth.length).toBeGreaterThan(20)
      expect(gene.antimicrobialClasses.length).toBeGreaterThan(0)
      expect(gene.referenceIds.length).toBeGreaterThan(0)
      expect(gene.limitations.length).toBeGreaterThan(0)
      expect(['established', 'context-dependent', 'illustrative']).toContain(gene.classification)
    }
  })

  it('resolves every gene reference ID', () => {
    for (const gene of genes) {
      for (const referenceId of gene.referenceIds) {
        expect(referenceById[referenceId], `${gene.name} → ${referenceId}`).toBeDefined()
      }
    }
  })

  it('derives family and category lists from the dataset without duplicates', () => {
    expect(geneFamilies.length).toBe(new Set(genes.map((gene) => gene.family)).size)
    expect(geneCategories.length).toBe(new Set(genes.map((gene) => gene.category)).size)
    for (const category of geneCategories) {
      expect(genes.some((gene) => gene.category === category)).toBe(true)
    }
  })

  it('uses unambiguous interpretation notes for presence-versus-phenotype limits', () => {
    const noteText = genes.map((gene) => gene.interpretationNote.toLowerCase()).join(' ')
    expect(noteText).toMatch(/presence|does not|not all|alone/)
  })
})

describe('mechanisms', () => {
  it('contains six unique mechanisms with three explanatory steps each', () => {
    expect(mechanisms).toHaveLength(6)
    expect(new Set(mechanisms.map((mechanism) => mechanism.id)).size).toBe(6)
    for (const mechanism of mechanisms) {
      expect(mechanism.steps).toHaveLength(3)
      expect(mechanism.steps.every((step) => step.title.length > 0 && step.description.length > 0)).toBe(true)
      expect(mechanism.referenceIds.length).toBeGreaterThan(0)
      expect(mechanism.limitations.length).toBeGreaterThan(0)
    }
  })

  it('resolves every mechanism reference ID', () => {
    for (const mechanism of mechanisms) {
      for (const referenceId of mechanism.referenceIds) {
        expect(referenceById[referenceId], `${mechanism.id} → ${referenceId}`).toBeDefined()
      }
    }
  })

  it('reports marker counts that match the underlying arrays', () => {
    expect(markerDistribution).toHaveLength(mechanisms.length)
    markerDistribution.forEach((entry, index) => {
      expect(entry.value).toBe(mechanisms[index].markers.length)
    })
  })
})

describe('case studies', () => {
  it('contains three unique, fully linked cases', () => {
    expect(caseStudies).toHaveLength(3)
    expect(new Set(caseStudies.map((caseStudy) => caseStudy.id)).size).toBe(3)
    expect(new Set(caseStudies.map((caseStudy) => caseStudy.number)).size).toBe(3)
    for (const caseStudy of caseStudies) {
      expect(caseStudy.geneIds.length).toBeGreaterThan(0)
      expect(caseStudy.mechanismIds.length).toBeGreaterThan(0)
      expect(caseStudy.investigationPrompts.length).toBeGreaterThan(0)
      expect(caseStudy.referenceIds.length).toBeGreaterThan(0)
    }
  })

  it('links genes, mechanisms and references to records that exist', () => {
    const geneIds = new Set(genes.map((gene) => gene.id))
    const mechanismIds = new Set(mechanisms.map((mechanism) => mechanism.id))
    for (const caseStudy of caseStudies) {
      for (const geneId of caseStudy.geneIds) expect(geneIds.has(geneId), `${caseStudy.id} → gene ${geneId}`).toBe(true)
      for (const mechanismId of caseStudy.mechanismIds) expect(mechanismIds.has(mechanismId), `${caseStudy.id} → mechanism ${mechanismId}`).toBe(true)
      for (const referenceId of caseStudy.referenceIds) expect(referenceById[referenceId], `${caseStudy.id} → ${referenceId}`).toBeDefined()
    }
  })
})

describe('references', () => {
  it('keeps IDs and URLs unique and HTTPS-only', () => {
    expect(new Set(references.map((reference) => reference.id)).size).toBe(references.length)
    expect(new Set(references.map((reference) => reference.url)).size).toBe(references.length)
    for (const reference of references) {
      expect(reference.url.startsWith('https://'), reference.id).toBe(true)
      expect(reference.title.length).toBeGreaterThan(0)
      expect(reference.organization.length).toBeGreaterThan(0)
      expect(reference.reviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(reference.limitations.length).toBeGreaterThan(0)
    }
  })

  it('records a last-reviewed date that is not in the future relative to the review date', () => {
    const reviewDate = '2026-11-27'
    for (const reference of references) {
      expect(reference.reviewedAt <= reviewDate, `${reference.id} reviewed ${reference.reviewedAt}`).toBe(true)
    }
  })
})

describe('One Health sectors', () => {
  it('has at least three sectors with aligned radar dimensions', () => {
    expect(healthSectors.length).toBeGreaterThanOrEqual(3)
    const dimensionCount = healthSectors[0].emphasis.length
    const dimensionLabels = healthSectors[0].emphasis.map((dimension) => dimension.label)
    for (const sector of healthSectors) {
      expect(new Set(sector.id).size).toBeGreaterThan(0)
      expect(sector.emphasis).toHaveLength(dimensionCount)
      expect(sector.emphasis.map((dimension) => dimension.label)).toEqual(dimensionLabels)
      expect(sector.referenceIds.length).toBeGreaterThan(0)
    }
  })
})

describe('simulated MIC teaching data', () => {
  it('labels every MIC result as illustrative and stays on the dilution scale', () => {
    expect(simulatedMicResults.length).toBeGreaterThanOrEqual(2)
    expect(new Set(simulatedMicResults.map((result) => result.id)).size).toBe(simulatedMicResults.length)
    for (const result of simulatedMicResults) {
      expect(micScale).toContain(result.mic)
      expect(micScale).toContain(result.illustrativeBreakpoint)
      expect(result.agent).toMatch(/simulated/i)
      expect(result.interpretation).toMatch(/simulat/i)
      expect(result.interpretation).not.toMatch(/take .*mg|prescrib|treat with/i)
    }
  })

  it('keeps the bilingual guide content present and non-trivial', () => {
    expect(guideSections.length).toBeGreaterThanOrEqual(4)
    expect(new Set(guideSections.map((section) => section.id)).size).toBe(guideSections.length)
    for (const section of guideSections) {
      expect(section.en.title.length).toBeGreaterThan(0)
      expect(section.en.points.length).toBeGreaterThan(0)
      expect(section.ur.title.length).toBeGreaterThan(0)
      expect(section.ur.points.length).toBe(section.en.points.length)
    }
  })
})