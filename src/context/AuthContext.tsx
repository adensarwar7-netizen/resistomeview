import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { DemoUser, Role } from '../types'
import {
  createWorkspace,
  getWorkspaceIdentity,
  isWorkspaceId,
  loadWorkspace,
  sessionUserWithWorkspace,
} from '../lib/workspaceStorage'

export const roles: Role[] = [
  'Microbiology Student',
  'Researcher',
  'One Health Analyst',
  'Guest / Evaluator',
]

export interface LoginResult {
  ok: boolean
  message?: string
}

interface AuthContextValue {
  user: DemoUser | null
  storageWarning: string | null
  login: (role: Role, email: string) => LoginResult
  restoreWorkspace: (workspaceId: string) => LoginResult
  signOut: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)
const SESSION_KEY = 'resistomeview-demo-session-v2'

function readSession(): DemoUser | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<DemoUser>
    if (!roles.includes(parsed.role as Role)
      || typeof parsed.email !== 'string'
      || parsed.email.length > 254
      || typeof parsed.enteredAt !== 'string'
      || !isWorkspaceId(parsed.workspaceId)) return null
    return parsed as DemoUser
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(readSession)
  const [storageWarning, setStorageWarning] = useState<string | null>(null)

  const saveSession = useCallback((nextUser: DemoUser) => {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextUser))
      setStorageWarning(null)
      return true
    } catch {
      setStorageWarning('The session could not be saved in this tab. Workspace data still uses its own local record.')
      return false
    }
  }, [])

  const login = useCallback((role: Role, email: string): LoginResult => {
    const normalizedEmail = email.trim().toLowerCase()
    if (!roles.includes(role)) return { ok: false, message: 'Choose a valid learning role.' }
    if (!normalizedEmail || normalizedEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return { ok: false, message: 'Enter a valid demo email address.' }
    }
    const enteredAt = new Date().toISOString()
    const created = createWorkspace({ role, createdAt: enteredAt })
    if (!created.ok) return { ok: false, message: created.message }
    const nextUser = sessionUserWithWorkspace({ role, email: normalizedEmail, enteredAt }, created.workspaceId)
    saveSession(nextUser)
    setUser(nextUser)
    return { ok: true }
  }, [saveSession])

  const restoreWorkspace = useCallback((workspaceId: string): LoginResult => {
    const normalizedId = workspaceId.trim()
    if (!isWorkspaceId(normalizedId)) return { ok: false, message: 'Enter a workspace ID copied from the workspace panel.' }
    const identity = getWorkspaceIdentity(normalizedId)
    const loaded = loadWorkspace(normalizedId)
    if (!identity) return { ok: false, message: 'No local workspace identity matches this ID.' }
    if (loaded.status !== 'ready') return { ok: false, message: loaded.message }
    const nextUser = sessionUserWithWorkspace({ role: identity.role, email: 'returned@demo.local', enteredAt: new Date().toISOString() }, normalizedId)
    saveSession(nextUser)
    setUser(nextUser)
    return { ok: true }
  }, [saveSession])

  const signOut = useCallback(() => {
    try {
      sessionStorage.removeItem(SESSION_KEY)
    } catch {
      setStorageWarning('The local session could not be removed from this tab. Close the tab if you need to end it immediately.')
    }
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, storageWarning, login, restoreWorkspace, signOut }), [user, storageWarning, login, restoreWorkspace, signOut])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
