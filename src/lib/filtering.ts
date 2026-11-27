import type { Gene, Reference } from '../types'

export interface GeneFilterInput {
  query?: string
  category?: string
  family?: string
}

export function matchesGeneFilters(gene: Gene, { query = '', category = 'All categories', family = 'All families' }: GeneFilterInput): boolean {
  const term = query.trim().toLowerCase()
  const searchText = `${gene.name} ${gene.family} ${gene.category} ${gene.antimicrobialClasses.join(' ')} ${gene.function}`.toLowerCase()
  return (!term || searchText.includes(term))
    && (category === 'All categories' || gene.category === category)
    && (family === 'All families' || gene.family === family)
}

export function matchesReferenceQuery(reference: Reference, query: string): boolean {
  const term = query.trim().toLowerCase()
  if (!term) return true
  return `${reference.organization} ${reference.title} ${reference.year ?? ''} ${reference.doi ?? ''} ${reference.version ?? ''} ${reference.sourceType} ${reference.topics.join(' ')}`.toLowerCase().includes(term)
}