import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import welcome from '../components/WelcomeScreen.tsx?raw'

// Vitest stubs CSS imports, so the stylesheet is read from disk instead.
const css = readFileSync(new URL('../index.css', import.meta.url), 'utf8')

/**
 * The staggered intro entrance is carried by one class, and a JSX attribute written after a spread
 * wins outright. So the class has to live in each element's own className and the spread may only
 * carry the delay: an element that relied on the spread for its class would lose the animation
 * silently, with no type error, no failing build and nothing in the console.
 */
describe('welcome entrance motion', () => {
  const lines = welcome.split('\n')
  const staggered = lines.filter((line) => line.includes('{...rise('))

  it('is applied by every staggered element', () => {
    expect(staggered.length).toBeGreaterThanOrEqual(7)
  })

  it('carries the class in each element own className, not in the spread', () => {
    const missing = staggered
      .filter((line) => !line.includes('${riseClass}'))
      .map((line) => line.trim().slice(0, 80))
    expect(missing).toEqual([])
  })

  it('has a helper that never emits a className for an attribute to overwrite', () => {
    const helper = lines.find((line) => line.trim().startsWith('const rise =')) ?? ''
    const toggle = lines.find((line) => line.trim().startsWith('const riseClass =')) ?? ''
    expect(helper).not.toContain('className')
    expect(helper).toContain('animationDelay')
    expect(toggle).toContain('welcome-rise')
    expect(toggle).toContain('animate ?')
  })

  it('animates only opacity and transform on the agreed easing', () => {
    const keyframes = css.match(/@keyframes welcome-rise \{[\s\S]*?\n\}/)?.[0] ?? ''
    expect(keyframes).toContain('opacity')
    expect(keyframes).toContain('transform')
    expect(keyframes).not.toMatch(/\b(width|height|margin|top|left|filter)\b/)
    expect(css).toMatch(/\.welcome-rise \{ animation: welcome-rise \.6s cubic-bezier\(\.22, 1, \.36, 1\) both; \}/)
  })

  it('is switched off with the rest of the ambient motion', () => {
    const block = css.slice(css.indexOf('[data-motion="off"] .rovi-bob'))
    expect(block).toContain('[data-motion="off"] .welcome-rise')
  })
})
