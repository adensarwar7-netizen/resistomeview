import { describe, expect, it } from 'vitest'
import { fitSvgText } from '../lib/svgText'

describe('SVG label fitting', () => {
  it('keeps the authored size and position when the measured text fits', () => {
    expect(fitSvgText({ fontSize: 13, width: 197.75, height: 31.33, maxWidth: 380, maxHeight: 34 })).toBe(13)
  })

  it('scales down to the tighter measured constraint', () => {
    expect(fitSvgText({ fontSize: 13, width: 260, height: 31.33, maxWidth: 195, maxHeight: 34 })).toBeCloseTo(9.75)
    expect(fitSvgText({ fontSize: 13, width: 197.75, height: 39, maxWidth: 380, maxHeight: 26 })).toBeCloseTo(26 / 3)
  })

  it('never enlarges text to fill its box', () => {
    expect(fitSvgText({ fontSize: 10, width: 40, height: 12, maxWidth: 300, maxHeight: 80 })).toBe(10)
  })
})
