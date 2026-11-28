import { describe, expect, it } from 'vitest'
import {
  WORKSPACE_INDEX_KEY,
  clearWorkspace,
  createDefaultWorkspaceData,
  createLocalId,
  createWorkspace,
  getWorkspaceIdentity,
  isWorkspaceId,
  loadWorkspace,
  readWorkspaceIndex,
  writeWorkspace,
  type StorageLike,
} from '../lib/workspaceStorage'

const DATA_PREFIX = 'resistomeview.workspace.v1:'

class MemoryStorage implements StorageLike {
  private data = new Map<string, string>()
  getItem(key: string) {
    return this.data.has(key) ? this.data.get(key)! : null
  }
  setItem(key: string, value: string) {
    this.data.set(key, value)
  }
  removeItem(key: string) {
    this.data.delete(key)
  }
  keys() {
    return [...this.data.keys()]
  }
}

function createGuest(storage: StorageLike) {
  const result = createWorkspace({ role: 'Researcher', createdAt: '2026-11-27T10:00:00.000Z' }, storage)
  if (!result.ok) throw new Error(result.message)
  return result.workspaceId
}

describe('workspace identifiers', () => {
  it('generates prefixed identifiers that pass validation', () => {
    const first = createLocalId()
    const second = createLocalId()
    expect(first).not.toBe(second)
    expect(isWorkspaceId(first)).toBe(true)
    expect(isWorkspaceId(second)).toBe(true)
  })

  it('rejects malformed or foreign identifiers', () => {
    for (const value of ['', 'rvw-', 'rvw-short', 'guest-abcdefgh', 'rvw-has space!!']) {
      expect(isWorkspaceId(value), value).toBe(false)
    }
    expect(isWorkspaceId(null)).toBe(false)
  })
})

describe('default workspace', () => {
  it('creates an empty, versioned workspace record', () => {
    const data = createDefaultWorkspaceData('2026-11-27T10:00:00.000Z')
    expect(data.schemaVersion).toBe(1)
    expect(data.updatedAt).toBe('2026-11-27T10:00:00.000Z')
    expect(data.bookmarks).toEqual([])
    expect(data.notes).toEqual([])
    expect(data.analyses).toEqual([])
    expect(data.history).toEqual([])
    expect(data.preferences.language).toBe('en')
  })
})

describe('create and load', () => {
  it('creates a readable workspace and registers it in the index', () => {
    const storage = new MemoryStorage()
    const workspaceId = createGuest(storage)
    expect(isWorkspaceId(workspaceId)).toBe(true)
    const loaded = loadWorkspace(workspaceId, storage)
    expect(loaded.status).toBe('ready')
    if (loaded.status === 'ready') expect(loaded.data.bookmarks).toEqual([])
    expect(getWorkspaceIdentity(workspaceId, storage)?.role).toBe('Researcher')
  })

  it('round-trips a bookmark through write and load', () => {
    const storage = new MemoryStorage()
    const workspaceId = createGuest(storage)
    const data = createDefaultWorkspaceData()
    data.bookmarks.push({ type: 'gene', id: 'meca', savedAt: '2026-11-27T10:05:00.000Z' })
    expect(writeWorkspace(workspaceId, data, storage).ok).toBe(true)
    const loaded = loadWorkspace(workspaceId, storage)
    expect(loaded.status).toBe('ready')
    if (loaded.status === 'ready') {
      expect(loaded.data.bookmarks).toEqual([{ type: 'gene', id: 'meca', savedAt: '2026-11-27T10:05:00.000Z' }])
    }
  })

  it('reports a missing workspace instead of inventing data', () => {
    const loaded = loadWorkspace('rvw-doesnotexist', new MemoryStorage())
    expect(loaded.status).toBe('missing')
  })

  it('rejects an invalid identifier before touching storage', () => {
    expect(loadWorkspace('not-a-workspace', new MemoryStorage()).status).toBe('invalid')
    expect(writeWorkspace('not-a-workspace', createDefaultWorkspaceData(), new MemoryStorage()).ok).toBe(false)
  })
})

describe('corruption and limits', () => {
  it('flags malformed JSON without overwriting it', () => {
    const storage = new MemoryStorage()
    const workspaceId = 'rvw-corrupted01'
    storage.setItem(`${DATA_PREFIX}${workspaceId}`, '{not-json')
    expect(loadWorkspace(workspaceId, storage).status).toBe('invalid')
    expect(storage.getItem(`${DATA_PREFIX}${workspaceId}`)).toBe('{not-json')
  })

  it('flags structurally invalid data', () => {
    const storage = new MemoryStorage()
    const workspaceId = 'rvw-wrongshape01'
    storage.setItem(`${DATA_PREFIX}${workspaceId}`, JSON.stringify({ schemaVersion: 1, updatedAt: 'x' }))
    expect(loadWorkspace(workspaceId, storage).status).toBe('invalid')
  })

  it('reads history rows written with and without the legacy label', () => {
    const storage = new MemoryStorage()
    const workspaceId = createGuest(storage)
    const data = createDefaultWorkspaceData()
    data.history.push(
      { id: 'history-legacy', path: '/develop', label: 'How resistance develops', visitedAt: '2026-11-27T10:00:00.000Z' },
      { id: 'history-current', path: '/glossary', visitedAt: '2026-11-27T10:01:00.000Z' },
    )
    expect(writeWorkspace(workspaceId, data, storage).ok).toBe(true)
    const loaded = loadWorkspace(workspaceId, storage)
    expect(loaded.status).toBe('ready')
    if (loaded.status === 'ready') {
      expect(loaded.data.history.map((entry) => entry.label)).toEqual(['How resistance develops', undefined])
    }
  })

  it('rejects oversized records', () => {
    const storage = new MemoryStorage()
    const workspaceId = 'rvw-oversize01'
    storage.setItem(`${DATA_PREFIX}${workspaceId}`, 'x'.repeat(1_000_001))
    expect(loadWorkspace(workspaceId, storage).status).toBe('invalid')
  })

  it('refuses to persist data that fails validation', () => {
    const storage = new MemoryStorage()
    const workspaceId = createGuest(storage)
    const badData = { ...createDefaultWorkspaceData(), updatedAt: 'x'.repeat(41) }
    expect(writeWorkspace(workspaceId, badData, storage).ok).toBe(false)
    expect(loadWorkspace(workspaceId, storage).status).toBe('ready')
  })

  it('drops index entries whose key and identifier disagree', () => {
    const storage = new MemoryStorage()
    storage.setItem(WORKSPACE_INDEX_KEY, JSON.stringify({
      'rvw-aaaaaaaa': { workspaceId: 'rvw-bbbbbbbb', role: 'Researcher', createdAt: '2026-11-27T10:00:00.000Z' },
    }))
    expect(readWorkspaceIndex(storage)).toEqual({})
  })

  it('reports an unreadable index rather than returning partial data', () => {
    const storage = new MemoryStorage()
    storage.setItem(WORKSPACE_INDEX_KEY, 'not json')
    expect(readWorkspaceIndex(storage)).toBeNull()
  })
})

describe('guest isolation', () => {
  it('keeps two workspaces data independent and clears only the requested one', () => {
    const storage = new MemoryStorage()
    const guestA = createGuest(storage)
    const guestB = createGuest(storage)
    expect(guestA).not.toBe(guestB)

    const dataA = createDefaultWorkspaceData()
    dataA.notes.push({ id: 'note-a', caseId: 'esbl', body: 'Guest A note', createdAt: '2026-11-27T10:10:00.000Z', updatedAt: '2026-11-27T10:10:00.000Z' })
    expect(writeWorkspace(guestA, dataA, storage).ok).toBe(true)

    const dataB = createDefaultWorkspaceData()
    dataB.bookmarks.push({ type: 'case', id: 'efflux', savedAt: '2026-11-27T10:11:00.000Z' })
    expect(writeWorkspace(guestB, dataB, storage).ok).toBe(true)

    expect(clearWorkspace(guestB, storage).ok).toBe(true)

    const loadedA = loadWorkspace(guestA, storage)
    const loadedB = loadWorkspace(guestB, storage)
    expect(loadedA.status).toBe('ready')
    expect(loadedB.status).toBe('ready')
    if (loadedA.status === 'ready') expect(loadedA.data.notes).toHaveLength(1)
    if (loadedB.status === 'ready') {
      expect(loadedB.data.notes).toHaveLength(0)
      expect(loadedB.data.bookmarks).toHaveLength(0)
    }
    expect(Object.keys(readWorkspaceIndex(storage) ?? {})).toEqual(expect.arrayContaining([guestA, guestB]))
  })
})

describe('storage failures', () => {
  it('returns an error when the backing store rejects writes', () => {
    const storage: StorageLike = {
      getItem: () => null,
      setItem: () => { throw new Error('quota') },
      removeItem: () => undefined,
    }
    const result = createWorkspace({ role: 'Guest / Evaluator', createdAt: '2026-11-27T10:00:00.000Z' }, storage)
    expect(result.ok).toBe(false)
  })

  it('reports unavailable storage instead of throwing', () => {
    const storage: StorageLike = {
      getItem: () => { throw new Error('denied') },
      setItem: () => { throw new Error('denied') },
      removeItem: () => undefined,
    }
    expect(loadWorkspace('rvw-anything01', storage).status).toBe('invalid')
    expect(readWorkspaceIndex(storage)).toBeNull()
  })
})