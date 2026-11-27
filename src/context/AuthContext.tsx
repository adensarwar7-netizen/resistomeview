import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { DemoUser, Role } from '../types'

export const roles: Role[] = [
  'Microbiology Student',
  'Researcher',
  'One Health Analyst',
  'Guest / Evaluator',
]

interface AuthContextValue {
  user: DemoUser | null
  login: (role: Role, email: string) => void
  signOut: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)
const SESSION_KEY = 'resistomeview-demo-session'

function readSession(): DemoUser | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as DemoUser
    if (!roles.includes(parsed.role) || typeof parsed.email !== 'string') return null
    return parsed
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(readSession)

  const login = useCallback((role: Role, email: string) => {
    const nextUser = { role, email: email.trim(), enteredAt: new Date().toISOString() }
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
  }, [])

  const signOut = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY)
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, login, signOut }), [user, login, signOut])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
