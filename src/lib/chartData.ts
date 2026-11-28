import type { Language } from '../types'
import { localizedSectors } from '../data/localized'

/**
 * Radar rows for the One Health sector chart. The dimension order and every numeric value come
 * from the curated sectors and never change. Only the labels move: the series keys follow the
 * sector's localized `shortTitle`, and `dimensionLabels` maps each English `emphasis[].label`
 * to its translated axis text. Unmapped labels fall back to the data value, so a new dimension
 * still renders.
 */
export function sectorRadarDataFor(language: Language, dimensionLabels: Record<string, string> = {}) {
  const sectors = localizedSectors(language)
  return sectors[0].emphasis.map((dimension, index) => ({
    dimension: dimensionLabels[dimension.label] ?? dimension.label,
    ...Object.fromEntries(sectors.map((sector) => [sector.shortTitle, sector.emphasis[index].value])),
  }))
}

/** English default, kept for tests and static consumers that do not run inside a language context. */
export const sectorRadarData = sectorRadarDataFor('en')
