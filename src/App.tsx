import { lazy, Suspense, useEffect, useState } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { AppShell, RequireAuth } from './components/AppShell'
import { CozyScene } from './components/CozyScene'
import { DemoLauncher } from './components/DemoMode'
import { GuidanceProvider } from './components/RoviGuide'
import { useAuth } from './context/AuthContext'
import { RESISTOME_QUEST_PATH, resistomeQuestEntryCopy } from './features/resistome-quest/entry-copy'
import { useLanguage } from './i18n/LanguageContext'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { WelcomeScreen, WELCOME_REPLAY_EVENT, welcomeSeen } from './components/WelcomeScreen'

const DashboardPage = lazy(() => import('./pages/DashboardPage').then((module) => ({ default: module.DashboardPage })))
const DevelopPage = lazy(() => import('./pages/DevelopPage').then((module) => ({ default: module.DevelopPage })))
const GlossaryPage = lazy(() => import('./pages/GlossaryPage').then((module) => ({ default: module.GlossaryPage })))
const ExplorerPage = lazy(() => import('./pages/ExplorerPage').then((module) => ({ default: module.ExplorerPage })))
const InvestigationPage = lazy(() => import('./pages/InvestigationPage').then((module) => ({ default: module.InvestigationPage })))
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage').then((module) => ({ default: module.CaseStudyPage })))
const GeneLibraryPage = lazy(() => import('./pages/GeneLibraryPage').then((module) => ({ default: module.GeneLibraryPage })))
const MechanismsPage = lazy(() => import('./pages/MechanismsPage').then((module) => ({ default: module.MechanismsPage })))
const OneHealthPage = lazy(() => import('./pages/OneHealthPage').then((module) => ({ default: module.OneHealthPage })))
const StewardshipPage = lazy(() => import('./pages/StewardshipPage').then((module) => ({ default: module.StewardshipPage })))
const ReferencesPage = lazy(() => import('./pages/ReferencesPage').then((module) => ({ default: module.ReferencesPage })))
const ResistomeQuestPage = lazy(() => import('./features/resistome-quest'))

function RootRedirect() {
  const { user } = useAuth()
  return <Navigate to={user ? '/dashboard' : '/login'} replace />
}

/** The quest owns its full-screen chrome, so its route sits outside AppShell and needs its own fallback. */
function QuestLoading() {
  const { language } = useLanguage()
  return (
    <div role="status" className="flex min-h-[100dvh] items-center justify-center bg-[#FFF7EB] text-xs font-semibold text-[#6E657A]">
      {resistomeQuestEntryCopy(language).loading}
    </div>
  )
}

/**
 * The tour is mounted above the shell rather than inside it so a step can walk into the full-screen
 * quest and come back with its place kept. Inside AppShell it would unmount the moment the game opens.
 */
function TourHost() {
  return (
    <GuidanceProvider>
      <DemoLauncher />
      <Outlet />
    </GuidanceProvider>
  )
}

export default function App() {
  const [showWelcome, setShowWelcome] = useState(() => !welcomeSeen())
  const location = useLocation()
  // The backdrop is mounted once for both intro screens instead of once each, so its drift keeps
  // its phase across the handoff rather than restarting.
  const cozyPhase = showWelcome ? 'welcome' : location.pathname === '/login' ? 'login' : null

  useEffect(() => {
    const replay = () => setShowWelcome(true)
    window.addEventListener(WELCOME_REPLAY_EVENT, replay)
    return () => window.removeEventListener(WELCOME_REPLAY_EVENT, replay)
  }, [])

  return (
    <>
      {cozyPhase && <CozyScene phase={cozyPhase} />}
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/login" element={<LoginPage />} />
        <Route element={<RequireAuth />}>
          <Route element={<TourHost />}>
            <Route element={<AppShell />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/develop" element={<DevelopPage />} />
              <Route path="/glossary" element={<GlossaryPage />} />
              <Route path="/investigation" element={<InvestigationPage />} />
              <Route path="/explorer" element={<ExplorerPage />} />
              <Route path="/explorer/case/:caseId" element={<CaseStudyPage />} />
              <Route path="/genes" element={<GeneLibraryPage />} />
              <Route path="/mechanisms" element={<MechanismsPage />} />
              <Route path="/one-health" element={<OneHealthPage />} />
              <Route path="/stewardship" element={<StewardshipPage />} />
              <Route path="/references" element={<ReferencesPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
            <Route
              path={RESISTOME_QUEST_PATH}
              element={(
                <Suspense fallback={<QuestLoading />}>
                  <ResistomeQuestPage />
                </Suspense>
              )}
            />
          </Route>
        </Route>
      </Routes>
      {showWelcome && <WelcomeScreen onDone={() => setShowWelcome(false)} />}
    </>
  )
}
