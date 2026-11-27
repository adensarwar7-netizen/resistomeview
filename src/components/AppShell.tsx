import { useState } from 'react'
import { NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Activity,
  BookOpen,
  Dna,
  Globe2,
  LayoutDashboard,
  Library,
  LogOut,
  Menu,
  Microscope,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  Sprout,
  X,
} from 'lucide-react'
import { Logo } from './Logo'
import { ErrorBoundary } from './ErrorBoundary'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { label: 'Overview', path: '/dashboard', icon: LayoutDashboard },
  { label: 'AMR Explorer', path: '/explorer', icon: Microscope },
  { label: 'Gene Library', path: '/genes', icon: Library },
  { label: 'Molecular Mechanisms', path: '/mechanisms', icon: Dna },
  { label: 'One Health Observatory', path: '/one-health', icon: Globe2 },
  { label: 'Stewardship Guide', path: '/stewardship', icon: ShieldCheck },
  { label: 'References & About', path: '/references', icon: BookOpen },
]

function getPageLabel(pathname: string) {
  if (pathname.startsWith('/explorer/case/')) return 'Case Analysis'
  return navItems.find((item) => pathname.startsWith(item.path))?.label ?? 'Research workspace'
}

export function AppShell() {
  const { user, signOut } = useAuth()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const handleSignOut = () => {
    signOut()
    navigate('/login', { replace: true })
  }

  const sidebar = (mobile = false) => (
    <div className="flex h-full flex-col bg-[#16324F] text-white">
      <div className={`flex h-[76px] items-center border-b border-white/10 ${collapsed && !mobile ? 'justify-center px-3' : 'px-5'}`}>
        <Logo light compact={collapsed && !mobile} />
        {mobile && <button className="ml-auto rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={20} /></button>}
      </div>
      <div className={`${collapsed && !mobile ? 'px-3' : 'px-4'} flex-1 overflow-y-auto py-6`}>
        {(!collapsed || mobile) && <div className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Research workspace</div>}
        <nav className="space-y-1" aria-label="Main navigation">
          {navItems.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => mobile && setMobileOpen(false)}
              title={collapsed && !mobile ? label : undefined}
              className={({ isActive }) => `group flex items-center rounded-lg text-[13px] font-medium transition-all duration-200 ${collapsed && !mobile ? 'justify-center px-3 py-3' : 'gap-3 px-3 py-3'} ${isActive ? 'bg-white/12 text-white shadow-[inset_3px_0_0_#4FC3BA]' : 'text-slate-300 hover:bg-white/[0.07] hover:text-white'}`}
            >
              <Icon size={18} strokeWidth={1.8} className="shrink-0" />
              {(!collapsed || mobile) && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className={`border-t border-white/10 ${collapsed && !mobile ? 'p-3' : 'p-5'}`}>
        <div className={`flex items-center gap-2 text-[10px] font-medium text-slate-400 ${collapsed && !mobile ? 'justify-center' : ''}`}>
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4FC3BA]" />
          {(!collapsed || mobile) && <span>Local educational dataset</span>}
        </div>
        <button
          onClick={() => setCollapsed((value) => !value)}
          className={`mt-4 hidden w-full items-center rounded-lg py-2 text-xs text-slate-400 transition hover:bg-white/[0.07] hover:text-white ${collapsed ? 'justify-center' : 'gap-2 px-2'} lg:flex`}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
          {!collapsed && <span>Collapse sidebar</span>}
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden transition-[width] duration-300 lg:block" style={{ width: collapsed ? 76 : 264 }}>{sidebar()}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <button className="absolute inset-0 bg-[#0B2239]/45 backdrop-blur-[2px]" onClick={() => setMobileOpen(false)} aria-label="Close navigation overlay" />
          <aside className="animate-drawer-in absolute inset-y-0 left-0 w-[286px] shadow-2xl">{sidebar(true)}</aside>
        </div>
      )}
      <div className={`transition-[padding] duration-300 ${collapsed ? 'lg:pl-[76px]' : 'lg:pl-[264px]'}`}>
        <header className="sticky top-0 z-30 flex h-[68px] items-center border-b border-slate-200/90 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:h-[76px] lg:px-8">
          <button className="icon-button mr-2 lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={21} /></button>
          <div className="lg:hidden"><Logo compact /></div>
          <div className="ml-3 min-w-0 border-l border-slate-200 pl-3 lg:ml-0 lg:border-0 lg:pl-0">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Activity size={13} className="hidden text-[#138A83] sm:block" />
              <span className="truncate">{getPageLabel(location.pathname)}</span>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <span className="hidden rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-teal-800 sm:inline-flex">Demo workspace</span>
            <div className="hidden items-center gap-2 border-l border-slate-200 pl-3 md:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EDF3F7] text-[#16324F]"><Sprout size={16} /></div>
              <div>
                <div className="text-xs font-semibold text-[#16324F]">{user?.role}</div>
                <div className="mt-0.5 text-[10px] text-slate-500">Local session</div>
              </div>
            </div>
            <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-[#16324F]" onClick={handleSignOut} aria-label="Sign out">
              <LogOut size={15} /><span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1560px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-9">
          <div key={location.pathname} className="animate-page-in"><ErrorBoundary><Outlet /></ErrorBoundary></div>
          <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-slate-200 py-5 text-[11px] leading-5 text-slate-500 sm:flex-row sm:items-center">
            <span>ResistomeView · Educational use only. Not a diagnostic or clinical decision tool.</span>
            <span className="flex items-center gap-1.5"><ShieldCheck size={13} className="text-[#138A83]" /> Bundled local data · No external API calls</span>
          </footer>
        </main>
      </div>
    </div>
  )
}

export function RequireAuth() {
  const { user } = useAuth()
  const location = useLocation()
  return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: `${location.pathname}${location.search}` }} />
}
