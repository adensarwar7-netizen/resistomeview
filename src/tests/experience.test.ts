import { describe, expect, it } from 'vitest'
import { LayoutDashboard } from 'lucide-react'
import { createDefaultWorkspaceData, loadWorkspace, writeWorkspace, type StorageLike } from '../lib/workspaceStorage'
import { guidanceTours, tourById, tourForPathname, validateTours } from '../lib/guidance'
import { historyLabel } from '../lib/navigation'
import { resolveTree } from '../i18n/core'
import { en } from '../i18n/en'
import { ur } from '../i18n/ur'
import { glossary, glossaryById } from '../data/glossary'
import { caseStudies } from '../data/cases'

const DATA_PREFIX = 'resistomeview.workspace.v1:'
const WORKSPACE_ID = 'rvw-experience-test-01'

class MemoryStorage implements StorageLike {
  private store = new Map<string, string>()
  getItem(key: string) {
    return this.store.has(key) ? (this.store.get(key) as string) : null
  }
  setItem(key: string, value: string) {
    this.store.set(key, String(value))
  }
  removeItem(key: string) {
    this.store.delete(key)
  }
  raw(key: string) {
    return this.store.get(key)
  }
  write(key: string, value: string) {
    this.store.set(key, value)
  }
}

function seeded(storage: MemoryStorage) {
  storage.write(`${DATA_PREFIX}${WORKSPACE_ID}`, JSON.stringify(createDefaultWorkspaceData('2026-11-27T09:00:00.000Z')))
  return storage
}

describe('Phase 3A experience preferences', () => {
  it('defaults to Simple View with guidance and motion on', () => {
    const data = createDefaultWorkspaceData()
    expect(data.preferences.viewMode).toBe('simple')
    expect(data.preferences.guidanceEnabled).toBe(true)
    expect(data.preferences.motionEnabled).toBe(true)
    expect(data.progress).toEqual({})
  })

  it('loads a pre-Phase-3A record without the new fields and fills defaults', () => {
    const legacy = {
      schemaVersion: 1,
      preferences: {
        language: 'en',
        sidebarCollapsed: false,
        mechanismId: 'efflux',
        activeStep: 1,
        sectorId: 'animal',
        micResultId: 'watch',
      },
      bookmarks: [],
      notes: [],
      analyses: [],
      history: [],
      updatedAt: '2026-11-20T08:00:00.000Z',
    }
    const storage = new MemoryStorage()
    storage.write(`${DATA_PREFIX}${WORKSPACE_ID}`, JSON.stringify(legacy))
    const result = loadWorkspace(WORKSPACE_ID, storage)
    expect(result.status).toBe('ready')
    if (result.status !== 'ready') return
    expect(result.data.preferences.viewMode).toBe('simple')
    expect(result.data.preferences.guidanceEnabled).toBe(true)
    expect(result.data.preferences.motionEnabled).toBe(true)
    expect(result.data.preferences.activeStep).toBe(1)
    expect(result.data.progress).toEqual({})
  })

  it('persists a changed view mode and progress round-trip', () => {
    const storage = seeded(new MemoryStorage())
    const current = loadWorkspace(WORKSPACE_ID, storage)
    expect(current.status).toBe('ready')
    if (current.status !== 'ready') return
    const next = {
      ...current.data,
      preferences: { ...current.data.preferences, viewMode: 'scientific' as const, guidanceEnabled: false, motionEnabled: false },
      progress: { 'case:esbl': 4 },
      updatedAt: new Date().toISOString(),
    }
    expect(writeWorkspace(WORKSPACE_ID, next, storage).ok).toBe(true)
    const reloaded = loadWorkspace(WORKSPACE_ID, storage)
    expect(reloaded.status).toBe('ready')
    if (reloaded.status !== 'ready') return
    expect(reloaded.data.preferences.viewMode).toBe('scientific')
    expect(reloaded.data.preferences.guidanceEnabled).toBe(false)
    expect(reloaded.data.preferences.motionEnabled).toBe(false)
    expect(reloaded.data.progress['case:esbl']).toBe(4)
  })

  it('rejects an invalid view mode instead of storing it', () => {
    const storage = seeded(new MemoryStorage())
    const current = loadWorkspace(WORKSPACE_ID, storage)
    if (current.status !== 'ready') throw new Error('expected ready workspace')
    const bad = { ...current.data, preferences: { ...current.data.preferences, viewMode: 'expert' as never } }
    const written = writeWorkspace(WORKSPACE_ID, bad, storage)
    expect(written.ok).toBe(false)
    const stored = JSON.parse(storage.raw(`${DATA_PREFIX}${WORKSPACE_ID}`) as string)
    expect(stored.preferences.viewMode).toBe('simple')
  })

  it('rejects malformed progress records', () => {
    const storage = seeded(new MemoryStorage())
    const current = loadWorkspace(WORKSPACE_ID, storage)
    if (current.status !== 'ready') throw new Error('expected ready workspace')
    expect(writeWorkspace(WORKSPACE_ID, { ...current.data, progress: { a: -1 } }, storage).ok).toBe(false)
    expect(writeWorkspace(WORKSPACE_ID, { ...current.data, progress: { a: 1.5 } }, storage).ok).toBe(false)
    expect(writeWorkspace(WORKSPACE_ID, { ...current.data, progress: [] as never }, storage).ok).toBe(false)
    expect(writeWorkspace(WORKSPACE_ID, { ...current.data, progress: { ['k'.repeat(65)]: 1 } }, storage).ok).toBe(false)
  })
})

describe('deterministic guidance engine', () => {
  it('has structurally valid tours', () => {
    expect(validateTours(guidanceTours)).toEqual([])
  })

  it('offers exactly one tour per supported route, longest prefix wins', () => {
    expect(tourForPathname('/dashboard')?.id).toBe('home')
    expect(tourForPathname('/explorer')?.id).toBe('explorer')
    expect(tourForPathname('/explorer/case/esbl')?.id).toBe('case')
    expect(tourForPathname('/genes?family=Class+A')?.id).toBe('genes')
    expect(tourForPathname('/login')).toBeNull()
    expect(tourById('mechanisms')?.steps.length).toBeGreaterThan(2)
  })

  it('uses unique step identifiers and known navigation targets', () => {
    const ids = new Set<string>()
    for (const tour of guidanceTours) {
      for (const step of tour.steps) {
        expect(ids.has(`${tour.id}:${step.id}`)).toBe(false)
        ids.add(`${tour.id}:${step.id}`)
        if (step.action?.type === 'navigate' && step.action.to) {
          const caseId = step.action.to.replace('/explorer/case/', '')
          expect(caseStudies.some((item) => item.id === caseId)).toBe(true)
        }
      }
    }
  })

  it('keeps every instruction short enough to read beside a component', () => {
    for (const tour of guidanceTours) {
      for (const step of tour.steps) {
        expect(step.instruction.length).toBeLessThanOrEqual(160)
      }
    }
  })
})

describe('plain-language glossary', () => {
  it('gives every term a familiar explanation, a scientific term, and an example', () => {
    expect(glossary.length).toBeGreaterThanOrEqual(12)
    for (const term of glossary) {
      expect(term.plain.length).toBeGreaterThan(20)
      expect(term.scientific.length).toBeGreaterThan(20)
      expect(term.example.length).toBeGreaterThan(10)
      expect(term.label).not.toBe(term.term)
    }
  })

  it('indexes terms by id without duplicates', () => {
    expect(Object.keys(glossaryById).length).toBe(glossary.length)
    expect(glossaryById['efflux-pump'].term).toBe('Efflux pump')
    expect(glossaryById['evidence-layers'].plain).toMatch(/three different findings/i)
  })
})

describe('titles for stored routes', () => {
  const entry = { id: 'history-1', path: '/develop', label: 'How resistance develops', visitedAt: '2026-11-27T10:00:00.000Z' }
  const groupsFor = (dictionary: typeof en) => [{
    id: 'explore',
    simple: dictionary.nav.exploreGroup,
    scientific: dictionary.nav.exploreGroupScientific,
    items: [{ path: '/develop', simple: dictionary.nav.develop, scientific: dictionary.nav.developScientific, icon: LayoutDashboard }],
  }]

  it('reads the title off the route so a switch of language restates history', () => {
    expect(historyLabel(entry, true, groupsFor(en), en)).toBe('How resistance develops')
    const urdu = resolveTree(en, ur, 'ur')
    expect(urdu.nav.develop).not.toBe(en.nav.develop)
    expect(historyLabel(entry, true, groupsFor(urdu), urdu)).toBe(urdu.nav.develop)
  })

  it('keeps the recorded snapshot only for routes the navigation no longer lists', () => {
    expect(historyLabel({ ...entry, path: '/legacy-page' }, true, groupsFor(en), en)).toBe('How resistance develops')
    expect(historyLabel({ ...entry, path: '/explorer/case/klebsiella' }, true, groupsFor(en), en)).toBe(en.nav.caseStudy)
  })
})
