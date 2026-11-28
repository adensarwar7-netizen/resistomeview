import type { DemoUser, Role, ViewMode, WorkspaceData, WorkspacePreferences, WorkspaceProgress } from '../types'
import { readStoredLanguage } from '../i18n/core'

export interface WorkspaceIdentity {
  workspaceId: string
  role: Role
  createdAt: string
}

export interface StorageLike {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
}

export type WorkspaceLoadResult =
  | { status: 'ready'; data: WorkspaceData }
  | { status: 'missing' | 'invalid' | 'unavailable'; message: string }

export const WORKSPACE_INDEX_KEY = 'resistomeview.workspace-index.v1'
const WORKSPACE_PREFIX = 'resistomeview.workspace.v1:'
const MAX_STORAGE_BYTES = 1_000_000
const roleValues: Role[] = ['Microbiology Student', 'Researcher', 'One Health Analyst', 'Guest / Evaluator']

function resolveStorage(storage?: StorageLike): StorageLike | null {
  if (storage) return storage
  try {
    return window.localStorage
  } catch {
    return null
  }
}

export function createLocalId(prefix = 'rvw') {
  const randomUUID = typeof crypto !== 'undefined' ? crypto.randomUUID : undefined
  const suffix = randomUUID ? randomUUID.call(crypto) : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`
  return `${prefix}-${suffix}`
}

export function isWorkspaceId(value: unknown): value is string {
  return typeof value === 'string' && /^rvw-[A-Za-z0-9_-]{8,80}$/.test(value)
}

export function workspaceKey(workspaceId: string) {
  return `${WORKSPACE_PREFIX}${workspaceId}`
}

export function createDefaultWorkspaceData(now = new Date().toISOString()): WorkspaceData {
  return {
    schemaVersion: 1,
    preferences: {
      language: readStoredLanguage() ?? 'en',
      sidebarCollapsed: false,
      mechanismId: 'enzymatic-inactivation',
      activeStep: 0,
      sectorId: 'human',
      micResultId: 'access',
      viewMode: 'simple',
      guidanceEnabled: true,
      motionEnabled: true,
    },
    bookmarks: [],
    notes: [],
    analyses: [],
    history: [],
    progress: {},
    updatedAt: now,
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isString(value: unknown, maxLength = 5000): value is string {
  return typeof value === 'string' && value.length <= maxLength
}

/**
 * Fields introduced after schema version 1 are default-filled rather than rejected,
 * so workspaces saved by earlier releases still load.
 */
function normalizePreferences(raw: Record<string, unknown>): WorkspacePreferences | null {
  if ((raw.language !== 'en' && raw.language !== 'ur')
    || typeof raw.sidebarCollapsed !== 'boolean'
    || !isString(raw.mechanismId, 120)
    || !Number.isInteger(raw.activeStep)
    || Number(raw.activeStep) < 0
    || Number(raw.activeStep) > 2
    || !isString(raw.sectorId, 80)
    || !isString(raw.micResultId, 80)) return null

  if (raw.viewMode !== undefined && raw.viewMode !== 'simple' && raw.viewMode !== 'scientific') return null
  if (raw.guidanceEnabled !== undefined && typeof raw.guidanceEnabled !== 'boolean') return null
  if (raw.motionEnabled !== undefined && typeof raw.motionEnabled !== 'boolean') return null

  return {
    language: raw.language,
    sidebarCollapsed: raw.sidebarCollapsed,
    mechanismId: raw.mechanismId,
    activeStep: Number(raw.activeStep),
    sectorId: raw.sectorId,
    micResultId: raw.micResultId,
    viewMode: (raw.viewMode ?? 'simple') as ViewMode,
    guidanceEnabled: raw.guidanceEnabled ?? true,
    motionEnabled: raw.motionEnabled ?? true,
  }
}

function normalizeProgress(raw: unknown): WorkspaceProgress | null {
  if (raw === undefined) return {}
  if (!isRecord(raw)) return null
  const entries = Object.entries(raw)
  if (entries.length > 40) return null
  const progress: WorkspaceProgress = {}
  for (const [key, value] of entries) {
    if (key.length > 64 || !Number.isInteger(value) || Number(value) < 0 || Number(value) > 50) return null
    progress[key] = Number(value)
  }
  return progress
}

/**
 * A report and a draft are the only nested objects a visitor can store, and both are rendered
 * back as text, so every leaf is length-capped here instead of relying on the builder.
 */
function isStringList(value: unknown, maxCount: number, maxLength: number): boolean {
  return Array.isArray(value) && value.length <= maxCount && value.every((item) => isString(item, maxLength))
}

function isStoredReport(value: unknown): boolean {
  if (!isRecord(value) || value.version !== 1) return false
  if (!isString(value.topicId, 120) || !isString(value.question, 1000) || !isString(value.preparedAt, 40)) return false
  if (value.language !== 'en' && value.language !== 'ur') return false
  if (!isStringList(value.provenance, 60, 300) || !isStringList(value.limitations, 24, 1200)) return false
  if (!Array.isArray(value.blocks) || value.blocks.length > 16) return false
  return value.blocks.every((block) => isRecord(block)
    && isString(block.heading, 120)
    && (block.origin === 'user' || block.origin === 'curated' || block.origin === 'illustrative')
    && isStringList(block.items, 24, 1200))
}

const compareKinds = ['genes', 'mechanisms', 'cases', 'sectors']

function isStoredDraft(value: unknown): boolean {
  if (!isRecord(value)) return false
  if (!isString(value.topicId, 120) || !isString(value.question, 1000) || !isString(value.notes, 4000)) return false
  if (!isString(value.updatedAt, 40) || !Number.isInteger(value.step) || Number(value.step) < 0 || Number(value.step) > 6) return false
  if (!compareKinds.includes(String(value.compareKind))) return false
  return isStringList(value.inspectedConnections, 40, 120) && isStringList(value.compareIds, 6, 120)
}

function normalizeWorkspaceData(value: unknown): WorkspaceData | null {
  if (!isRecord(value) || value.schemaVersion !== 1 || !isString(value.updatedAt, 40)) return null
  if (!isRecord(value.preferences)) return null

  const preferences = normalizePreferences(value.preferences)
  if (!preferences) return null
  const progress = normalizeProgress(value.progress)
  if (!progress) return null

  if (!Array.isArray(value.bookmarks) || value.bookmarks.length > 100) return null
  const bookmarksValid = value.bookmarks.every((bookmark) => isRecord(bookmark)
    && (bookmark.type === 'case' || bookmark.type === 'gene')
    && isString(bookmark.id, 120)
    && isString(bookmark.savedAt, 40))
  if (!bookmarksValid) return null

  if (!Array.isArray(value.notes) || value.notes.length > 100) return null
  const notesValid = value.notes.every((note) => isRecord(note)
    && isString(note.id, 120)
    && isString(note.caseId, 120)
    && isString(note.body, 4000)
    && isString(note.createdAt, 40)
    && isString(note.updatedAt, 40))
  if (!notesValid) return null

  if (!Array.isArray(value.analyses) || value.analyses.length > 50) return null
  const analysesValid = value.analyses.every((analysis) => isRecord(analysis)
    && isString(analysis.id, 120)
    && isString(analysis.title, 120)
    && isString(analysis.question, 1000)
    && isString(analysis.notes, 4000)
    && (analysis.caseId === undefined || isString(analysis.caseId, 120))
    && (analysis.geneId === undefined || isString(analysis.geneId, 120))
    && isString(analysis.createdAt, 40)
    && isString(analysis.updatedAt, 40)
    && (analysis.report === undefined || isStoredReport(analysis.report))
    && (analysis.draft === undefined || isStoredDraft(analysis.draft)))
  if (!analysesValid) return null

  if (!Array.isArray(value.history) || value.history.length > 30) return null
  const historyValid = value.history.every((entry) => isRecord(entry)
    && isString(entry.id, 120)
    && isString(entry.path, 300)
    && entry.path.startsWith('/')
    && !entry.path.includes('\\')
    && (entry.label === undefined || isString(entry.label, 120))
    && isString(entry.visitedAt, 40))
  if (!historyValid) return null

  return {
    schemaVersion: 1,
    preferences,
    bookmarks: value.bookmarks as WorkspaceData['bookmarks'],
    notes: value.notes as WorkspaceData['notes'],
    analyses: value.analyses as WorkspaceData['analyses'],
    history: value.history as WorkspaceData['history'],
    progress,
    updatedAt: value.updatedAt,
  }
}

function normalizeIdentity(value: unknown): WorkspaceIdentity | null {
  if (!isRecord(value) || !isWorkspaceId(value.workspaceId) || !roleValues.includes(value.role as Role) || !isString(value.createdAt, 40)) return null
  return { workspaceId: value.workspaceId, role: value.role as Role, createdAt: value.createdAt }
}

export function loadWorkspace(workspaceId: string, storage?: StorageLike): WorkspaceLoadResult {
  if (!isWorkspaceId(workspaceId)) return { status: 'invalid', message: 'The workspace identifier is not valid.' }
  const store = resolveStorage(storage)
  if (!store) return { status: 'unavailable', message: 'Local workspace storage is unavailable.' }

  try {
    const raw = store.getItem(workspaceKey(workspaceId))
    if (!raw) return { status: 'missing', message: 'No saved workspace was found for this identifier.' }
    if (raw.length > MAX_STORAGE_BYTES) return { status: 'invalid', message: 'The saved workspace is too large to load safely.' }
    const data = normalizeWorkspaceData(JSON.parse(raw))
    if (!data) return { status: 'invalid', message: 'The saved workspace data is malformed and was not changed.' }
    return { status: 'ready', data }
  } catch {
    return { status: 'invalid', message: 'The saved workspace could not be read and was not changed.' }
  }
}

export function readWorkspaceIndex(storage?: StorageLike): Record<string, WorkspaceIdentity> | null {
  const store = resolveStorage(storage)
  if (!store) return null
  try {
    const raw = store.getItem(WORKSPACE_INDEX_KEY)
    if (!raw) return {}
    if (raw.length > MAX_STORAGE_BYTES) return null
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) return null
    const index: Record<string, WorkspaceIdentity> = {}
    for (const [key, value] of Object.entries(parsed)) {
      const identity = normalizeIdentity(value)
      if (identity && identity.workspaceId === key) index[key] = identity
    }
    return index
  } catch {
    return null
  }
}

export function getWorkspaceIdentity(workspaceId: string, storage?: StorageLike): WorkspaceIdentity | null {
  if (!isWorkspaceId(workspaceId)) return null
  return readWorkspaceIndex(storage)?.[workspaceId] ?? null
}

export function writeWorkspace(workspaceId: string, data: WorkspaceData, storage?: StorageLike): { ok: boolean; message?: string } {
  if (!isWorkspaceId(workspaceId)) return { ok: false, message: 'Invalid workspace identifier.' }
  const normalized = normalizeWorkspaceData(data)
  if (!normalized) return { ok: false, message: 'Workspace data failed validation and was not saved.' }
  const store = resolveStorage(storage)
  if (!store) return { ok: false, message: 'Local workspace storage is unavailable.' }
  try {
    store.setItem(workspaceKey(workspaceId), JSON.stringify(normalized))
    return { ok: true }
  } catch {
    return { ok: false, message: 'Workspace changes remain in memory but could not be saved locally.' }
  }
}

export function createWorkspace(identity: Omit<WorkspaceIdentity, 'workspaceId'>, storage?: StorageLike): { ok: true; workspaceId: string } | { ok: false; message: string } {
  const store = resolveStorage(storage)
  if (!store) return { ok: false, message: 'Local workspace storage is unavailable.' }
  const index = readWorkspaceIndex(store)
  if (!index) return { ok: false, message: 'The local workspace index could not be read.' }

  const workspaceId = createLocalId()
  if (index[workspaceId]) return { ok: false, message: 'A new workspace could not be created. Please try again.' }
  const nextIndex = { ...index, [workspaceId]: { workspaceId, ...identity } }
  const data = createDefaultWorkspaceData()

  try {
    store.setItem(WORKSPACE_INDEX_KEY, JSON.stringify(nextIndex))
    store.setItem(workspaceKey(workspaceId), JSON.stringify(data))
    return { ok: true, workspaceId }
  } catch {
    try {
      store.removeItem(workspaceKey(workspaceId))
      store.setItem(WORKSPACE_INDEX_KEY, JSON.stringify(index))
    } catch {
      return { ok: false, message: 'Local workspace storage is unavailable.' }
    }
    return { ok: false, message: 'The workspace could not be saved locally.' }
  }
}

export function clearWorkspace(workspaceId: string, storage?: StorageLike): { ok: boolean; message?: string } {
  return writeWorkspace(workspaceId, createDefaultWorkspaceData(), storage)
}

export function sessionUserWithWorkspace(user: Omit<DemoUser, 'workspaceId'>, workspaceId: string): DemoUser {
  return { ...user, workspaceId }
}
