import { healthSectors } from '../data/oneHealth'

export const sectorRadarData = healthSectors[0].emphasis.map((dimension, index) => ({
  dimension: dimension.label,
  ...Object.fromEntries(healthSectors.map((sector) => [sector.shortTitle, sector.emphasis[index].value])),
}))