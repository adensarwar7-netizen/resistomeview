import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell, RequireAuth } from './components/AppShell'
import { useAuth } from './context/AuthContext'
import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'
import { ExplorerPage } from './pages/ExplorerPage'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { GeneLibraryPage } from './pages/GeneLibraryPage'
import { MechanismsPage } from './pages/MechanismsPage'
import { OneHealthPage } from './pages/OneHealthPage'
import { StewardshipPage } from './pages/StewardshipPage'
import { ReferencesPage } from './pages/ReferencesPage'
import { NotFoundPage } from './pages/NotFoundPage'

function RootRedirect() {
  const { user } = useAuth()
  return <Navigate to={user ? '/dashboard' : '/login'} replace />
}

export default function App() {
  return (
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
  )
}
