import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronRight, Dna, FolderOpen, Globe2, Mail, Microscope, ShieldCheck, UserRound } from 'lucide-react'
import { Logo } from '../components/Logo'
import { MolecularNetwork } from '../components/MolecularNetwork'
import { Nova } from '../components/Nova'
import { LanguagePicker } from '../components/LanguagePicker'
import { useCozyMotion } from '../components/CozyScene'
import { replayWelcome } from '../components/WelcomeScreen'
import { useAuth, roles } from '../context/AuthContext'
import { useLanguage } from '../i18n/LanguageContext'
import { isWorkspaceId } from '../lib/workspaceStorage'
import type { Role } from '../types'

/** The icon is fixed to the feature it illustrates; the wording comes from the active dictionary. */
const highlights = [
  { icon: Microscope, key: 'genes' },
  { icon: Dna, key: 'mechanisms' },
  { icon: Globe2, key: 'oneHealth' },
] as const

function safeDestination(value: unknown) {
  if (typeof value !== 'string' || value.includes('\\')) return '/dashboard'
  return /^\/(dashboard|develop|glossary|investigation|explorer|genes|mechanisms|one-health|stewardship|references)(?:[/?]|$)/.test(value) ? value : '/dashboard'
}

export function LoginPage() {
  const { user, login, restoreWorkspace } = useAuth()
  const { s } = useLanguage()
  const animate = useCozyMotion()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<Role>('Microbiology Student')
  const [emailError, setEmailError] = useState('')
  const [formError, setFormError] = useState('')
  const [returnMode, setReturnMode] = useState(false)
  const [workspaceId, setWorkspaceId] = useState('')
  const [demoRequested, setDemoRequested] = useState(false)

  /** Role values are storage keys and stay English; only their labels are translated. */
  const copy = s.login
  const roleNames = s.explore.dashboard.roles

  const destination = safeDestination((location.state as { from?: unknown } | null)?.from)

  // This redirect wins over an imperative navigate from the same click, because login()
  // re-renders this component with a user already set. The demo intent travels in state
  // so the query parameter survives that render instead of being replaced.
  if (user) return <Navigate to={demoRequested ? '/dashboard?demo=1' : destination} replace />

  const enterWorkspace = (selectedRole: Role, selectedEmail: string) => {
    setFormError('')
    const result = login(selectedRole, selectedEmail)
    if (!result.ok) {
      setFormError(result.message ?? copy.errorWorkspace)
      return
    }
    navigate(destination, { replace: true })
  }

  // Demo Mode opens the ordinary guest workspace and asks the shell to show the
  // chooser, so the tour always runs on the real screens and real local data.
  const enterDemo = () => {
    setFormError('')
    setDemoRequested(true)
    const result = login('Guest / Evaluator', 'guest@demo.local')
    if (!result.ok) {
      setDemoRequested(false)
      setFormError(result.message ?? copy.errorDemo)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim()) {
      setEmailError(copy.emailRequired)
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError(copy.emailInvalid)
      return
    }
    setEmailError('')
    enterWorkspace(role, email)
  }

  const handleRestore = () => {
    setFormError('')
    const result = restoreWorkspace(workspaceId)
    if (!result.ok) {
      setFormError(result.message ?? copy.errorRestore)
      return
    }
    navigate(destination, { replace: true })
  }

  return (
    <div className="login-page">
      <header className="mx-auto flex w-full max-w-[560px] items-center justify-between gap-4 px-5 py-5">
        <Logo />
        <LanguagePicker compact />
      </header>

      <main className="flex flex-1 items-start justify-center px-5 pb-12 sm:items-center sm:px-8">
        <div className="login-card">
          <button
            type="button"
            onClick={() => replayWelcome()}
            className="mb-4 inline-flex min-h-[36px] items-center gap-1.5 rounded-lg text-[11px] font-semibold text-slate-500 underline-offset-2 transition hover:text-[#138A83] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            <ArrowRight size={13} className="rotate-180 rtl:rotate-0" aria-hidden="true" />
            {copy.backToWelcome}
          </button>

          <div className="flex items-start gap-3.5">
            <Nova state="greeting" size={54} animate={animate} className="shrink-0" />
            <div className="min-w-0">
              <div className="eyebrow">{copy.eyebrow}</div>
              <h1 className="mt-1.5 text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#16324F] rtl:!leading-[1.7] rtl:tracking-normal sm:text-[30px]">{copy.title}</h1>
            </div>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-600">{copy.intro}</p>

          {/* The headline of the old split panel, kept as one quiet line above the form. */}
          <details className="mt-4 border-t border-slate-900/10 pt-4">
            <summary className="login-summary">
              <ChevronRight size={13} className="login-summary-chevron rtl:rotate-180" aria-hidden="true" />
              {copy.panel.badge}
            </summary>
            <p className="mt-3 text-[15px] font-semibold leading-6 text-[#16324F] rtl:leading-7">
              {copy.panel.headlineLead} {copy.panel.headlineTail}
            </p>
            <p className="mt-1 text-[11px] leading-5 text-slate-500">{copy.panel.tagline}</p>
            <ul className="mt-3 space-y-2.5">
              {highlights.map(({ icon: Icon, key }) => {
                const item = copy.highlights[key]
                return (
                  <li key={key} className="flex gap-2.5">
                    <Icon size={15} className="mt-0.5 shrink-0 text-[#138A83]" strokeWidth={1.8} aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#16324F]">{item.title}</div>
                      <p className="mt-0.5 text-[11px] leading-5 text-slate-500">{item.body}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
            <MolecularNetwork className="mx-auto mt-4 w-full max-w-[300px]" />
          </details>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label htmlFor="institutional-email" className="field-label">{copy.emailLabel}</label>
              <div className="relative">
                <Mail size={17} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  id="institutional-email"
                  type="email"
                  value={email}
                  maxLength={254}
                  autoComplete="email"
                  onChange={(event) => { setEmail(event.target.value); if (emailError) setEmailError(''); if (formError) setFormError('') }}
                  placeholder={copy.emailPlaceholder}
                  className={`login-field h-14 py-3 ps-11 pe-4 text-sm ${emailError ? 'login-field-error' : ''}`}
                  aria-describedby="email-help"
                  aria-invalid={Boolean(emailError)}
                />
              </div>
              <p id="email-help" className={`mt-2 text-[11px] leading-5 ${emailError ? 'text-[#C94C4C]' : 'text-slate-500'}`}>{emailError || copy.emailHelp}</p>
            </div>

            <div>
              <label htmlFor="role" className="field-label">{copy.roleLabel}</label>
              <div className="relative">
                <UserRound size={17} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <select id="role" value={role} onChange={(event) => setRole(event.target.value as Role)} className="login-field h-14 py-3 ps-11 pe-11 text-sm font-medium">
                  {roles.map((item) => <option key={item} value={item}>{roleNames[item]}</option>)}
                </select>
                <svg className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-slate-400" width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true"><path d="m1 1 5 5 5-5" stroke="currentColor" strokeWidth="1.5" /></svg>
              </div>
            </div>

            <button type="submit" className="btn-primary h-14 w-full text-[15px]">{copy.enterWorkspace} <ArrowRight size={17} className="rtl:-scale-x-100" aria-hidden="true" /></button>
            <div className="flex items-center gap-3"><span className="h-px flex-1 bg-slate-900/10" /><span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 rtl:normal-case rtl:tracking-normal">{copy.or}</span><span className="h-px flex-1 bg-slate-900/10" /></div>
            <button type="button" className="btn-secondary h-14 w-full border-slate-900/15 bg-white/70" onClick={() => enterWorkspace('Guest / Evaluator', 'guest@demo.local')}>{copy.freshGuest} <ArrowRight size={16} className="rtl:-scale-x-100" aria-hidden="true" /></button>
          </form>
          <p className="mt-3 text-[10px] leading-5 text-slate-500">{copy.noPasswordNote}</p>

          {formError && <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50/90 p-3 text-xs leading-5 text-red-700">{formError}</p>}

          <div className="login-panel mt-5">
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] rtl:normal-case rtl:tracking-normal">{copy.demoEyebrow}</div>
            <p className="mt-1.5 text-[11px] leading-5 text-slate-600">{copy.demoText}</p>
            <button type="button" className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 text-xs font-semibold text-white transition hover:bg-[#0d6560] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]" onClick={enterDemo}>
              {copy.startDemo} <ArrowRight size={15} className="rtl:-scale-x-100" aria-hidden="true" />
            </button>
            <p className="mt-2 text-[10px] leading-4 text-slate-500">{copy.demoFootnote}</p>
          </div>

          <div className="login-panel mt-4">
            <button
              type="button"
              onClick={() => { setReturnMode((value) => !value); setFormError('') }}
              className="flex min-h-[40px] w-full items-center gap-2 text-start text-xs font-semibold text-[#16324F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              aria-expanded={returnMode}
            >
              <FolderOpen size={16} className="shrink-0 text-[#138A83]" aria-hidden="true" /> {copy.returnTitle}
            </button>
            {returnMode && (
              <div className="mt-4 space-y-3 border-t border-slate-900/10 pt-4">
                <label htmlFor="workspace-id" className="field-label">{copy.workspaceIdLabel}</label>
                <input id="workspace-id" value={workspaceId} maxLength={80} onChange={(event) => { setWorkspaceId(event.target.value); setFormError('') }} placeholder={copy.workspaceIdPlaceholder} className="science-mono login-field h-12 px-4 text-xs" aria-describedby="workspace-return-help" />
                <p id="workspace-return-help" className="text-[10px] leading-5 text-slate-500">{copy.workspaceIdHelp}</p>
                <button type="button" className="btn-primary h-11 w-full" onClick={handleRestore} disabled={!isWorkspaceId(workspaceId.trim())}>{copy.restore} <ArrowRight size={15} className="rtl:-scale-x-100" aria-hidden="true" /></button>
              </div>
            )}
          </div>

          <div className="mt-4 flex gap-2.5 text-[11px] leading-5 text-slate-500">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-[#138A83]" aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#16324F]">{copy.safeTitle}</div>
              <p className="mt-1">{copy.safeBody}</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-[560px] px-5 pb-8">
        <p className="flex items-start gap-2 text-[10px] leading-5 text-slate-500">
          <ShieldCheck size={14} className="mt-0.5 shrink-0 text-[#138A83]" aria-hidden="true" />
          <span>{copy.panel.security}</span>
        </p>
        <p className="mt-3 text-center text-[10px] leading-5 text-slate-400">{copy.disclaimer}</p>
        <p className="mt-2 text-center text-[10px] leading-5 text-slate-400">{s.footer.credit}</p>
      </footer>
    </div>
  )
}
