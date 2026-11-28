import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { WorkspaceAnalysis, WorkspaceBookmark, WorkspaceData, WorkspaceHistoryEntry, WorkspaceNote, WorkspacePreferences } from '../types'
import { useAuth } from './AuthContext'
import { clearWorkspace, createDefaultWorkspaceData, createLocalId, loadWorkspace, workspaceKey, writeWorkspace } from '../lib/workspaceStorage'
import { useLanguage } from '../i18n/LanguageContext'

type AnalysisInput = Omit<WorkspaceAnalysis, 'id' | 'createdAt' | 'updatedAt'>

interface WorkspaceContextValue {
  data: WorkspaceData
  status: 'idle' | 'loading' | 'ready' | 'error'
  storageError: string | null
  setPreference: <K extends keyof WorkspacePreferences>(key: K, value: WorkspacePreferences[K]) => void
  toggleBookmark: (type: WorkspaceBookmark['type'], id: string) => void
  isBookmarked: (type: WorkspaceBookmark['type'], id: string) => boolean
  addNote: (caseId: string, body: string) => string | null
  deleteNote: (id: string) => void
  addAnalysis: (input: AnalysisInput) => string | null
  updateAnalysis: (id: string, patch: Partial<Pick<WorkspaceAnalysis, 'question' | 'notes' | 'report' | 'draft'>>) => void
  deleteAnalysis: (id: string) => void
  recordHistory: (path: string) => void
  setProgress: (activityId: string, step: number) => void
  resetWorkspace: () => void
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null)

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [data, setData] = useState<WorkspaceData>(() => createDefaultWorkspaceData())
  const [status, setStatus] = useState<WorkspaceContextValue['status']>('idle')
  const [storageError, setStorageError] = useState<string | null>(null)
  const dataRef = useRef(data)

  useEffect(() => {
    if (!user) {
      dataRef.current = createDefaultWorkspaceData()
      setData(dataRef.current)
      setStatus('idle')
      setStorageError(null)
      return
    }
    setStatus('loading')
    const result = loadWorkspace(user.workspaceId)
    if (result.status === 'ready') {
      dataRef.current = result.data
      setData(result.data)
      setStatus('ready')
      setStorageError(null)
    } else {
      setStatus('error')
      setStorageError(result.message)
    }
  }, [user])

  // Another tab can save while this one still holds the snapshot it loaded at startup.
  // Without re-reading, this tab's next commit writes that stale snapshot back and
  // silently destroys the other tab's notes, bookmarks, and analyses.
  useEffect(() => {
    if (!user || status !== 'ready') return
    const key = workspaceKey(user.workspaceId)
    const onStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== key) return
      const result = loadWorkspace(user.workspaceId)
      if (result.status !== 'ready') return
      dataRef.current = result.data
      setData(result.data)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [user, status])

  const commit = useCallback((update: (current: WorkspaceData) => WorkspaceData) => {
    if (!user || status !== 'ready') return
    const next = { ...update(dataRef.current), updatedAt: new Date().toISOString() }
    dataRef.current = next
    setData(next)
    const saved = writeWorkspace(user.workspaceId, next)
    setStorageError(saved.ok ? null : saved.message ?? 'Workspace changes could not be saved.')
  }, [user, status])

  const setPreference = useCallback(<K extends keyof WorkspacePreferences>(key: K, value: WorkspacePreferences[K]) => {
    commit((current) => ({ ...current, preferences: { ...current.preferences, [key]: value } }))
  }, [commit])

  // The chosen language lives in its own global key so it survives sign-out. The workspace
  // preference is kept as a mirror so a workspace snapshot still records what it was last read in.
  const { language } = useLanguage()
  useEffect(() => {
    if (status === 'ready' && dataRef.current.preferences.language !== language) {
      setPreference('language', language)
    }
  }, [language, status, setPreference])

  const toggleBookmark = useCallback((type: WorkspaceBookmark['type'], id: string) => {
    commit((current) => {
      const exists = current.bookmarks.some((bookmark) => bookmark.type === type && bookmark.id === id)
      return {
        ...current,
        bookmarks: exists
          ? current.bookmarks.filter((bookmark) => !(bookmark.type === type && bookmark.id === id))
          : [{ type, id, savedAt: new Date().toISOString() }, ...current.bookmarks].slice(0, 100),
      }
    })
  }, [commit])

  const addNote = useCallback((caseId: string, body: string) => {
    const cleanBody = body.trim().slice(0, 4000)
    if (!cleanBody || status !== 'ready') return null
    const now = new Date().toISOString()
    const note: WorkspaceNote = { id: createLocalId('note'), caseId, body: cleanBody, createdAt: now, updatedAt: now }
    commit((current) => ({ ...current, notes: [note, ...current.notes].slice(0, 100) }))
    return note.id
  }, [commit, status])

  const deleteNote = useCallback((id: string) => {
    commit((current) => ({ ...current, notes: current.notes.filter((note) => note.id !== id) }))
  }, [commit])

  const addAnalysis = useCallback((input: AnalysisInput) => {
    if (!input.title.trim() || !input.question.trim() || status !== 'ready') return null
    const now = new Date().toISOString()
    const analysis: WorkspaceAnalysis = {
      id: createLocalId('analysis'),
      title: input.title.trim().slice(0, 120),
      question: input.question.trim().slice(0, 1000),
      notes: input.notes.trim().slice(0, 4000),
      caseId: input.caseId,
      geneId: input.geneId,
      report: input.report,
      draft: input.draft,
      createdAt: now,
      updatedAt: now,
    }
    commit((current) => ({ ...current, analyses: [analysis, ...current.analyses].slice(0, 50) }))
    return analysis.id
  }, [commit, status])

  const updateAnalysis = useCallback((id: string, patch: Partial<Pick<WorkspaceAnalysis, 'question' | 'notes' | 'report' | 'draft'>>) => {
    commit((current) => ({
      ...current,
      analyses: current.analyses.map((analysis) => analysis.id === id
        ? { ...analysis, ...patch, updatedAt: new Date().toISOString() }
        : analysis),
    }))
  }, [commit])

  const deleteAnalysis = useCallback((id: string) => {
    commit((current) => ({ ...current, analyses: current.analyses.filter((analysis) => analysis.id !== id) }))
  }, [commit])

  /** Only the route is stored; readers resolve a title from it so history follows the active language. */
  const recordHistory = useCallback((path: string) => {
    if (!path.startsWith('/') || path.includes('\\') || status !== 'ready') return
    const last = dataRef.current.history[0]
    if (last?.path === path && Date.now() - Date.parse(last.visitedAt) < 5000) return
    const entry: WorkspaceHistoryEntry = { id: createLocalId('history'), path: path.slice(0, 300), visitedAt: new Date().toISOString() }
    commit((current) => ({ ...current, history: [entry, ...current.history].slice(0, 30) }))
  }, [commit, status])

  const setProgress = useCallback((activityId: string, step: number) => {
    const key = activityId.trim().slice(0, 64)
    if (!key || !Number.isInteger(step) || step < 0 || step > 50) return
    commit((current) => {
      const next = { ...current.progress, [key]: step }
      const entries = Object.entries(next)
      const capped = entries.length > 40 ? Object.fromEntries(entries.slice(entries.length - 40)) : next
      return { ...current, progress: capped }
    })
  }, [commit])

  const resetWorkspace = useCallback(() => {
    if (!user) return
    const reset = createDefaultWorkspaceData()
    dataRef.current = reset
    setData(reset)
    const saved = clearWorkspace(user.workspaceId)
    setStorageError(saved.ok ? null : saved.message ?? 'Workspace data could not be cleared from local storage.')
  }, [user])

  const value = useMemo<WorkspaceContextValue>(() => ({
    data,
    status,
    storageError,
    setPreference,
    toggleBookmark,
    isBookmarked: (type, id) => data.bookmarks.some((bookmark) => bookmark.type === type && bookmark.id === id),
    addNote,
    deleteNote,
    addAnalysis,
    updateAnalysis,
    deleteAnalysis,
    recordHistory,
    setProgress,
    resetWorkspace,
  }), [data, status, storageError, setPreference, toggleBookmark, addNote, deleteNote, addAnalysis, updateAnalysis, deleteAnalysis, recordHistory, setProgress, resetWorkspace])

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext)
  if (!context) throw new Error('useWorkspace must be used inside WorkspaceProvider')
  return context
}
