import { describe, expect, it } from 'vitest'
import { genes, familyDistribution } from '../data/genes'
import { mechanisms, markerDistribution } from '../data/mechanisms'
import { healthSectors } from '../data/oneHealth'
import { sectorRadarData } from '../lib/chartData'

describe('family bar chart', () => {
  it('accounts for every gene exactly once', () => {
    const total = familyDistribution.reduce((sum, entry) => sum + entry.count, 0)
    expect(total).toBe(genes.length)
    for (const entry of familyDistribution) {
      expect(entry.count).toBe(genes.filter((gene) => gene.family === entry.family).length)
      expect(entry.count).toBeGreaterThan(0)
    }
  })

  it('uses short labels without empty text', () => {
    for (const entry of familyDistribution) {
      expect(entry.name.trim().length).toBeGreaterThan(0)
      expect(entry.name).not.toContain(' / PBP2a')
    }
  })
})

describe('mechanism distribution chart', () => {
  it('mirrors the mechanism markers dataset', () => {
    expect(markerDistribution.map((entry) => entry.id)).toEqual(mechanisms.map((mechanism) => mechanism.id))
    expect(markerDistribution.reduce((sum, entry) => sum + entry.value, 0))
      .toBe(mechanisms.reduce((sum, mechanism) => sum + mechanism.markers.length, 0))
    for (const entry of markerDistribution) {
      expect(entry.color).toMatch(/^#[0-9A-Fa-f]{6}$/)
    }
  })
})

describe('sector radar chart', () => {
  it('produces one row per dimension with one numeric series per sector', () => {
    const dimensions = healthSectors[0].emphasis
    expect(sectorRadarData).toHaveLength(dimensions.length)
    sectorRadarData.forEach((row, index) => {
      expect(row.dimension).toBe(dimensions[index].label)
      for (const sector of healthSectors) {
        const value = (row as Record<string, string | number>)[sector.shortTitle]
        expect(typeof value).toBe('number')
        expect(value).toBeGreaterThanOrEqual(0)
        expect(value).toBeLessThanOrEqual(100)
      }
    })
  })

  it('keeps sector series names unique so tooltips do not collide', () => {
    const names = healthSectors.map((sector) => sector.shortTitle)
    expect(new Set(names).size).toBe(names.length)
  })
})