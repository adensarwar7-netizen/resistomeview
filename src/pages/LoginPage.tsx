import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Dna, FolderOpen, Globe2, Mail, Microscope, ShieldCheck, UserRound } from 'lucide-react'
import { Logo } from '../components/Logo'
import { MolecularNetwork } from '../components/MolecularNetwork'
import { Nova } from '../components/Nova'
import { LanguagePicker } from '../components/LanguagePicker'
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
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-[1.08fr_0.92fr]">
      <section className="relative hidden min-h-screen overflow-hidden bg-[#16324F] lg:flex lg:flex-col">
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="absolute -start-28 top-24 h-96 w-96 rounded-full bg-[#138A83]/10 blur-3xl" />
        <div className="relative z-10 flex h-full flex-col px-12 py-10 xl:px-16 xl:py-12">
          <div className="flex items-start justify-between gap-6">
            <Logo light />
            <LanguagePicker tone="dark" compact />
          </div>
          <div className="my-auto grid items-center gap-8 py-8 xl:grid-cols-[1fr_0.85fr]">
            <div className="max-w-lg">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-200 rtl:normal-case rtl:tracking-normal"><span className="h-1.5 w-1.5 rounded-full bg-[#4FC3BA]" /> {copy.panel.badge}</div>
              <h1 className="text-[38px] font-semibold leading-[1.14] tracking-[-0.035em] text-white rtl:leading-[1.75] rtl:tracking-normal xl:text-[44px]">{copy.panel.headlineLead}<br />{copy.panel.headlineTail}</h1>
              <p className="mt-5 text-sm leading-7 text-slate-300">{copy.panel.tagline}</p>
              <div className="mt-9 space-y-5">
                {highlights.map(({ icon: Icon, key }, index) => {
                  const item = copy.highlights[key]
                  return (
                    <div key={key} className="flex gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-teal-200"><Icon size={19} strokeWidth={1.7} /></div>
                      <div><div className="text-sm font-semibold text-white"><span className="me-2 font-mono text-[10px] text-teal-300/70">0{index + 1}</span>{item.title}</div><p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p></div>
                    </div>
                  )
                })}
              </div>
            </div>
            <MolecularNetwork className="mx-auto w-full max-w-[450px]" />
          </div>
          <div className="flex items-center gap-2 border-t border-white/10 pt-6 text-[10px] leading-5 text-slate-400"><ShieldCheck size={15} className="shrink-0 text-teal-300" /> {copy.panel.security}</div>
        </div>
      </section>

      <section className="flex min-h-screen flex-col bg-[#F8FAFC] lg:bg-white">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-5 lg:hidden"><Logo /><LanguagePicker compact /></div>
        <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-8">
          <div className="w-full max-w-[430px]">
            <button type="button" onClick={() => replayWelcome()} className="mb-5 text-[11px] font-semibold text-slate-500 underline-offset-2 transition hover:text-[#138A83] hover:underline">{copy.backToWelcome}</button>
            <div className="mb-8">
              <div className="eyebrow mb-3">{copy.eyebrow}</div>
              <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-[#16324F] rtl:leading-[1.75] rtl:tracking-normal sm:text-[32px]">{copy.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{copy.intro}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="institutional-email" className="field-label">{copy.emailLabel}</label>
                <div className="relative">
                  <Mail size={17} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="institutional-email"
                    type="email"
                    value={email}
                    maxLength={254}
                    autoComplete="email"
                    onChange={(event) => { setEmail(event.target.value); if (emailError) setEmailError(''); if (formError) setFormError('') }}
                    placeholder={copy.emailPlaceholder}
                    className={`h-12 w-full rounded-lg border bg-white ps-10 pe-3 text-sm text-[#16324F] transition placeholder:text-slate-400 ${emailError ? 'border-[#C94C4C]' : 'border-slate-300 hover:border-slate-400 focus:border-[#138A83]'}`}
                    aria-describedby="email-help"
                    aria-invalid={Boolean(emailError)}
                  />
                </div>
                <p id="email-help" className={`mt-2 text-[11px] leading-5 ${emailError ? 'text-[#C94C4C]' : 'text-slate-500'}`}>{emailError || copy.emailHelp}</p>
              </div>

              <div>
                <label htmlFor="role" className="field-label">{copy.roleLabel}</label>
                <div className="relative">
                  <UserRound size={17} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select id="role" value={role} onChange={(event) => setRole(event.target.value as Role)} className="h-12 w-full appearance-none rounded-lg border border-slate-300 bg-white ps-10 pe-10 text-sm font-medium text-[#16324F] transition hover:border-slate-400 focus:border-[#138A83]">
                    {roles.map((item) => <option key={item} value={item}>{roleNames[item]}</option>)}
                  </select>
                  <svg className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-slate-400" width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="m1 1 5 5 5-5" stroke="currentColor" strokeWidth="1.5" /></svg>
                </div>
              </div>

              <button type="submit" className="btn-primary h-12 w-full">{copy.enterWorkspace} <ArrowRight size={17} className="rtl:-scale-x-100" /></button>
              <div className="flex items-center gap-3"><span className="h-px flex-1 bg-slate-200" /><span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400 rtl:normal-case rtl:tracking-normal">{copy.or}</span><span className="h-px flex-1 bg-slate-200" /></div>
              <button type="button" className="btn-secondary h-12 w-full" onClick={() => enterWorkspace('Guest / Evaluator', 'guest@demo.local')}>{copy.freshGuest} <ArrowRight size={16} className="rtl:-scale-x-100" /></button>
            </form>
            <p className="mt-3 text-[10px] leading-4 text-slate-500">{copy.noPasswordNote}</p>

            {formError && <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700">{formError}</p>}

            <div className="mt-5 rounded-lg border border-teal-200 bg-[#FAF9F5] p-4">
              <div className="flex gap-3">
                <Nova state="greeting" size={42} animate={false} className="mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] rtl:normal-case rtl:tracking-normal">{copy.demoEyebrow}</div>
                  <p className="mt-1.5 text-[11px] leading-5 text-slate-600">{copy.demoText}</p>
                  <button type="button" className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-4 text-xs font-semibold text-white transition hover:bg-[#0d6560]" onClick={enterDemo}>
                    {copy.startDemo} <ArrowRight size={15} className="rtl:-scale-x-100" />
                  </button>
                  <p className="mt-2 text-[10px] leading-4 text-slate-500">{copy.demoFootnote}</p>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-slate-200 bg-white p-4">
              <button type="button" onClick={() => { setReturnMode((value) => !value); setFormError('') }} className="flex w-full items-center gap-2 text-start text-xs font-semibold text-[#16324F]" aria-expanded={returnMode}><FolderOpen size={16} className="text-[#138A83]" /> {copy.returnTitle}</button>
              {returnMode && (
                <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                  <label htmlFor="workspace-id" className="field-label">{copy.workspaceIdLabel}</label>
                  <input id="workspace-id" value={workspaceId} maxLength={80} onChange={(event) => { setWorkspaceId(event.target.value); setFormError('') }} placeholder={copy.workspaceIdPlaceholder} className="science-mono h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-[#16324F] focus:border-[#138A83]" aria-describedby="workspace-return-help" />
                  <p id="workspace-return-help" className="text-[10px] leading-5 text-slate-500">{copy.workspaceIdHelp}</p>
                  <button type="button" className="btn-primary h-10 w-full" onClick={handleRestore} disabled={!isWorkspaceId(workspaceId.trim())}>{copy.restore} <ArrowRight size={15} className="rtl:-scale-x-100" /></button>
                </div>
              )}
            </div>

            <div className="mt-7 rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex gap-3"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#138A83]" /><div><div className="text-xs font-semibold text-[#16324F]">{copy.safeTitle}</div><p className="mt-1 text-[11px] leading-5 text-slate-500">{copy.safeBody}</p></div></div>
            </div>
            <p className="mt-7 text-center text-[10px] leading-5 text-slate-400">{copy.disclaimer}</p>
          </div>
        </div>
      </section>
    </div>
  )
}
