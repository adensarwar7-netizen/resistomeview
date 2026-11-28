import { describe, expect, it } from 'vitest'
import html from '../../index.html?raw'
import favicon from '../../public/favicon.svg?raw'

describe('favicon', () => {
  it('declares the bundled local SVG at the matching public path', () => {
    expect(html).toMatch(/<link\s+rel="icon"\s+type="image\/svg\+xml"\s+href="\/favicon\.svg"\s*\/>/)
    expect(favicon).toContain('<svg xmlns="http://www.w3.org/2000/svg"')
  })
})
