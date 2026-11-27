import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Dna, Globe2, Mail, Microscope, ShieldCheck, UserRound } from 'lucide-react'
import { Logo } from '../components/Logo'
import { MolecularNetwork } from '../components/MolecularNetwork'
import { useAuth, roles } from '../context/AuthContext'
import type { Role } from '../types'

const highlights = [
  { icon: Microscope, title: 'AMR Gene Explorer', description: 'Search curated resistance genes and interpret their context.' },
  { icon: Dna, title: 'Molecular Mechanism Visualizer', description: 'Explore six high-level resistance mechanisms.' },
  { icon: Globe2, title: 'One Health Surveillance', description: 'Connect human, animal, and environmental perspectives.' },
]

export function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<Role>('Microbiology Student')
  const [emailError, setEmailError] = useState('')

  if (user) return <Navigate to="/dashboard" replace />

  const enterWorkspace = (selectedRole: Role, selectedEmail: string) => {
    login(selectedRole, selectedEmail)
    const destination = (location.state as { from?: string } | null)?.from ?? '/dashboard'
    navigate(destination, { replace: true })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim()) {
      setEmailError('Enter any demo email to continue.')
      return
    }
    setEmailError('')
    enterWorkspace(role, email)
  }

  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-[1.08fr_0.92fr]">
      <section className="relative hidden min-h-screen overflow-hidden bg-[#16324F] lg:flex lg:flex-col">
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="absolute -left-28 top-24 h-96 w-96 rounded-full bg-[#138A83]/10 blur-3xl" />
        <div className="relative z-10 flex h-full flex-col px-12 py-10 xl:px-16 xl:py-12">
          <Logo light />
          <div className="my-auto grid items-center gap-8 py-8 xl:grid-cols-[1fr_0.85fr]">
            <div className="max-w-lg">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-200"><span className="h-1.5 w-1.5 rounded-full bg-[#4FC3BA]" /> Educational research environment</div>
              <h1 className="text-[38px] font-semibold leading-[1.14] tracking-[-0.035em] text-white xl:text-[44px]">Explore resistance.<br />Understand connections.</h1>
              <p className="mt-5 text-sm leading-7 text-slate-300">One Health. Molecular Insight. Responsible Stewardship.</p>
              <div className="mt-9 space-y-5">
                {highlights.map(({ icon: Icon, title, description }, index) => (
                  <div key={title} className="flex gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-teal-200"><Icon size={19} strokeWidth={1.7} /></div>
                    <div><div className="text-sm font-semibold text-white"><span className="mr-2 font-mono text-[10px] text-teal-300/70">0{index + 1}</span>{title}</div><p className="mt-1 text-xs leading-5 text-slate-400">{description}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <MolecularNetwork className="mx-auto w-full max-w-[450px]" />
          </div>
          <div className="flex items-center gap-2 border-t border-white/10 pt-6 text-[10px] leading-5 text-slate-400"><ShieldCheck size={15} className="shrink-0 text-teal-300" /> Built for learning. No patient data, passwords, or external AI services.</div>
        </div>
      </section>

      <section className="flex min-h-screen flex-col bg-[#F8FAFC] lg:bg-white">
        <div className="border-b border-slate-200 px-5 py-5 lg:hidden"><Logo /></div>
        <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-8">
          <div className="w-full max-w-[430px]">
            <div className="mb-8">
              <div className="eyebrow mb-3">Local demo workspace</div>
              <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-[#16324F] sm:text-[32px]">Welcome to ResistomeView</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">Choose a learning role and enter an interactive environment for exploring antimicrobial resistance.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="institutional-email" className="field-label">Institutional email</label>
                <div className="relative">
                  <Mail size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="institutional-email"
                    type="email"
                    value={email}
                    onChange={(event) => { setEmail(event.target.value); if (emailError) setEmailError('') }}
                    placeholder="you@university.edu"
                    className={`h-12 w-full rounded-lg border bg-white pl-10 pr-3 text-sm text-[#16324F] transition placeholder:text-slate-400 ${emailError ? 'border-[#C94C4C]' : 'border-slate-300 hover:border-slate-400 focus:border-[#138A83]'}`}
                    aria-describedby="email-help"
                    aria-invalid={Boolean(emailError)}
                  />
                </div>
                <p id="email-help" className={`mt-2 text-[11px] leading-5 ${emailError ? 'text-[#C94C4C]' : 'text-slate-500'}`}>{emailError || 'Use any demo email. It stays in this browser session and is never transmitted.'}</p>
              </div>

              <div>
                <label htmlFor="role" className="field-label">Select your role</label>
                <div className="relative">
                  <UserRound size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select id="role" value={role} onChange={(event) => setRole(event.target.value as Role)} className="h-12 w-full appearance-none rounded-lg border border-slate-300 bg-white pl-10 pr-10 text-sm font-medium text-[#16324F] transition hover:border-slate-400 focus:border-[#138A83]">
                    {roles.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                  <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="m1 1 5 5 5-5" stroke="currentColor" strokeWidth="1.5" /></svg>
                </div>
              </div>

              <button type="submit" className="btn-primary h-12 w-full">Enter Workspace <ArrowRight size={17} /></button>
              <div className="flex items-center gap-3"><span className="h-px flex-1 bg-slate-200" /><span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">or</span><span className="h-px flex-1 bg-slate-200" /></div>
              <button type="button" className="btn-secondary h-12 w-full" onClick={() => enterWorkspace('Guest / Evaluator', 'guest@demo.local')}>Guest Demo Access <ArrowRight size={16} /></button>
            </form>

            <div className="mt-7 rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex gap-3"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#138A83]" /><div><div className="text-xs font-semibold text-[#16324F]">A safe, educational environment</div><p className="mt-1 text-[11px] leading-5 text-slate-500">All datasets are bundled locally. Examples are non-operational and do not provide patient-specific treatment guidance.</p></div></div>
            </div>
            <p className="mt-7 text-center text-[10px] leading-5 text-slate-400">ResistomeView · For education and scientific literacy only</p>
          </div>
        </div>
      </section>
    </div>
  )
}
