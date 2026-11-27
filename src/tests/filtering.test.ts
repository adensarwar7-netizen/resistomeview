import { describe, expect, it } from 'vitest'
import { genes } from '../data/genes'
import { references } from '../data/references'
import { matchesGeneFilters, matchesReferenceQuery } from '../lib/filtering'

const namesFor = (filters: Parameters<typeof matchesGeneFilters>[1]) =>
  genes.filter((gene) => matchesGeneFilters(gene, filters)).map((gene) => gene.name).sort()

describe('gene filters', () => {
  it('shows the full library when no filters are applied', () => {
    expect(namesFor({})).toHaveLength(8)
  })

  it('matches identifiers case-insensitively and by substring', () => {
    expect(namesFor({ query: 'mecA' })).toEqual(['mecA'])
    expect(namesFor({ query: '  MECA ' })).toEqual(['mecA'])
    expect(namesFor({ query: 'bla' })).toEqual(['blaCTX-M', 'blaSHV', 'blaTEM'])
  })

  it('matches mechanism categories and antimicrobial classes', () => {
    expect(namesFor({ query: 'efflux' })).toEqual(['acrB', 'tetA'])
    expect(namesFor({ query: 'tetracyclines' })).toEqual(['tetA'])
    expect(namesFor({ category: 'Target alteration' })).toEqual(['mecA', 'vanA'])
  })

  it('applies family filters and combines them with text search', () => {
    expect(namesFor({ family: 'Class A β-lactamase' })).toEqual(['blaCTX-M', 'blaSHV', 'blaTEM'])
    expect(namesFor({ query: 'blaTEM', family: 'Class A β-lactamase' })).toEqual(['blaTEM'])
    expect(namesFor({ query: 'blaTEM', family: 'RND efflux pump' })).toEqual([])
  })

  it('treats an unknown free-text query as an empty result, not an error', () => {
    expect(namesFor({ query: 'not-a-real-determinant' })).toEqual([])
  })
})

describe('reference search', () => {
  it('returns all sources for an empty query', () => {
    expect(references.filter((reference) => matchesReferenceQuery(reference, ''))).toHaveLength(references.length)
    expect(references.filter((reference) => matchesReferenceQuery(reference, '   '))).toHaveLength(references.length)
  })

  it('matches titles and topics case-insensitively', () => {
    const aware = references.filter((reference) => matchesReferenceQuery(reference, 'aware')).map((reference) => reference.id)
    expect(aware).toContain('aware')
    expect(aware).toContain('aware-2025')
    expect(references.filter((reference) => matchesReferenceQuery(reference, 'CARD')).length).toBeGreaterThan(0)
  })

  it('matches by organization and returns nothing for unrelated text', () => {
    expect(references.filter((reference) => matchesReferenceQuery(reference, 'world health organization')).length).toBeGreaterThan(0)
    expect(references.filter((reference) => matchesReferenceQuery(reference, 'zzz-no-match')).length).toBe(0)
  })
})