import { describe, expect, it } from 'vitest'
import {
  canAutoAdvanceGuidanceStep,
  guidanceKeyboardAction,
  guidanceTransition,
  isInteractiveGuidanceTarget,
  type GuidanceStep,
} from '../lib/guidance'

const steps: GuidanceStep[] = [
  { id: 'first', target: 'first-target', instruction: 'First', rovi: 'idle' },
  {
    id: 'action',
    target: 'action-target',
    instruction: 'Open the case',
    rovi: 'walking',
    action: { type: 'navigate', to: '/explorer/case/esbl' },
  },
  { id: 'last', target: 'last-target', instruction: 'Last', rovi: 'celebrating' },
]

describe('guidance transitions', () => {
  it('moves forward and backward without inventing an action', () => {
    expect(guidanceTransition(steps, 0, 'next')).toEqual({ index: 1 })
    expect(guidanceTransition(steps, 1, 'previous')).toEqual({ index: 0 })
    expect(guidanceTransition(steps, 0, 'previous')).toEqual({ index: 0 })
  })

  it('performs an action only for Next and still advances or finishes', () => {
    expect(guidanceTransition(steps, 1, 'next')).toEqual({ index: 2, action: steps[1].action })
    expect(guidanceTransition(steps, 2, 'next')).toEqual({ index: null })
    expect(guidanceTransition(steps, 2, 'skip')).toEqual({ index: null })
  })

  it('skips an action step without performing its action', () => {
    expect(guidanceTransition(steps, 1, 'skip')).toEqual({ index: 2 })
    expect(guidanceTransition(steps, 1, 'previous')).toEqual({ index: 0 })
  })

  it('never auto-advances past an incomplete action step', () => {
    expect(canAutoAdvanceGuidanceStep(steps[0])).toBe(true)
    expect(canAutoAdvanceGuidanceStep(steps[1])).toBe(false)
    expect(canAutoAdvanceGuidanceStep(undefined)).toBe(false)
  })
})

describe('guidance keyboard controls', () => {
  it('maps arrows and Enter to the visible English controls', () => {
    expect(guidanceKeyboardAction('ArrowRight', false)).toBe('next')
    expect(guidanceKeyboardAction('ArrowLeft', false)).toBe('previous')
    expect(guidanceKeyboardAction('Enter', false)).toBe('next')
  })

  it('mirrors arrow direction in Urdu while Enter still moves forward', () => {
    expect(guidanceKeyboardAction('ArrowLeft', true)).toBe('next')
    expect(guidanceKeyboardAction('ArrowRight', true)).toBe('previous')
    expect(guidanceKeyboardAction('Enter', true)).toBe('next')
  })

  it('closes with Escape but does not advance a paused tour', () => {
    expect(guidanceKeyboardAction('Escape', false)).toBe('close')
    expect(guidanceKeyboardAction('ArrowRight', false, true)).toBeNull()
    expect(guidanceKeyboardAction('Enter', false, true)).toBeNull()
    expect(guidanceKeyboardAction('Escape', false, true)).toBe('close')
  })

  it('ignores unrelated keys', () => {
    expect(guidanceKeyboardAction('Tab', false)).toBeNull()
    expect(guidanceKeyboardAction(' ', false)).toBeNull()
  })
})

describe('guidance keyboard targets', () => {
  const target = (tagName: string, options: { contentEditable?: boolean; role?: string } = {}) => ({
    tagName,
    isContentEditable: options.contentEditable ?? false,
    getAttribute: (name: string) => name === 'role' ? options.role ?? null : null,
  }) as HTMLElement

  it('leaves typing and native control activation alone', () => {
    expect(isInteractiveGuidanceTarget(target('INPUT'))).toBe(true)
    expect(isInteractiveGuidanceTarget(target('TEXTAREA'))).toBe(true)
    expect(isInteractiveGuidanceTarget(target('SELECT'))).toBe(true)
    expect(isInteractiveGuidanceTarget(target('BUTTON'))).toBe(true)
    expect(isInteractiveGuidanceTarget(target('A'))).toBe(true)
    expect(isInteractiveGuidanceTarget(target('DIV', { contentEditable: true }))).toBe(true)
    expect(isInteractiveGuidanceTarget(target('DIV', { role: 'button' }))).toBe(true)
  })

  it('handles shortcuts from ordinary page content', () => {
    expect(isInteractiveGuidanceTarget(target('DIV'))).toBe(false)
    expect(isInteractiveGuidanceTarget(null)).toBe(false)
  })
})
