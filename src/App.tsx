import { lazy, useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell, RequireAuth } from './components/AppShell'
import { useAuth } from './context/AuthContext'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { WelcomeScreen, welcomeSeen } from './components/WelcomeScreen'

export const WELCOME_REPLAY_EVENT = 'rvw:welcome-replay'

/** Replays the introductory welcome screen from anywhere in the application. */
export function replayWelcome() {
  window.dispatchEvent(new CustomEvent(WELCOME_REPLAY_EVENT))
}

const DashboardPage = lazy(() => import('./pages/DashboardPage').then((module) => ({ default: module.DashboardPage })))
const ExplorerPage = lazy(() => import('./pages/ExplorerPage').then((module) => ({ default: module.ExplorerPage })))
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage').then((module) => ({ default: module.CaseStudyPage })))
const GeneLibraryPage = lazy(() => import('./pages/GeneLibraryPage').then((module) => ({ default: module.GeneLibraryPage })))
const MechanismsPage = lazy(() => import('./pages/MechanismsPage').then((module) => ({ default: module.MechanismsPage })))
const OneHealthPage = lazy(() => import('./pages/OneHealthPage').then((module) => ({ default: module.OneHealthPage })))
const StewardshipPage = lazy(() => import('./pages/StewardshipPage').then((module) => ({ default: module.StewardshipPage })))
const ReferencesPage = lazy(() => import('./pages/ReferencesPage').then((module) => ({ default: module.ReferencesPage })))

function RootRedirect() {
  const { user } = useAuth()
  return <Navigate to={user ? '/dashboard' : '/login'} replace />
}

export default function App() {
  const [showWelcome, setShowWelcome] = useState(() => !welcomeSeen())

  useEffect(() => {
    const replay = () => setShowWelcome(true)
    window.addEventListener(WELCOME_REPLAY_EVENT, replay)
    return () => window.removeEventListener(WELCOME_REPLAY_EVENT, replay)
  }, [])

  return (
    <>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/login" element={<LoginPage />} />
        <Route element={<RequireAuth />}>
          <Route element={<AppShell />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/explorer" element={<ExplorerPage />} />
            <Route path="/explorer/case/:caseId" element={<CaseStudyPage />} />
            <Route path="/genes" element={<GeneLibraryPage />} />
            <Route path="/mechanisms" element={<MechanismsPage />} />
            <Route path="/one-health" element={<OneHealthPage />} />
            <Route path="/stewardship" element={<StewardshipPage />} />
            <Route path="/references" element={<ReferencesPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
      </Routes>
      {showWelcome && <WelcomeScreen onDone={() => setShowWelcome(false)} />}
    </>
  )
}
