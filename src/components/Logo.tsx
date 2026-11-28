import type { ReactNode } from 'react'
import { Dna } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

export function Logo({ compact = false, light = false }: { compact?: boolean; light?: boolean }) {
  const { s, isUrdu } = useLanguage()
  return (
    <div className="flex items-center gap-3">
      <div className={`relative flex ${compact ? 'h-9 w-9' : 'h-11 w-11'} shrink-0 items-center justify-center rounded-xl ${light ? 'bg-white/10 text-teal-200 ring-1 ring-white/15' : 'bg-[#16324F] text-teal-200'}`}>
        <Dna size={compact ? 20 : 25} strokeWidth={1.8} />
        <span className="absolute -end-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#138A83]" />
      </div>
      {!compact && (
        <div className="leading-none">
          {/* The brand name is a proper noun and keeps its Latin spelling in both languages. */}
          <div dir="ltr" className={`text-[17px] font-bold tracking-[-0.02em] ${light ? 'text-white' : 'text-[#16324F]'}`}>{s.meta.brand}</div>
          <div className={`mt-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] ${light ? 'text-slate-300' : 'text-slate-500'} ${isUrdu ? 'urdu !normal-case !tracking-normal text-[11px]' : ''}`}>{s.meta.tagline}</div>
        </div>
      )}
    </div>
  )
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string
  title: string
  description?: string
  actions?: ReactNode
}) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div className="max-w-3xl">
        <div className="eyebrow mb-2.5">{eyebrow}</div>
        <h1 className="text-2xl font-semibold ltr:tracking-[-0.025em] text-[#16324F] sm:text-[30px]">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  )
}

export function Badge({
  children,
  tone = 'neutral',
  className = '',
}: {
  children: ReactNode
  tone?: 'neutral' | 'teal' | 'amber' | 'crimson' | 'blue'
  className?: string
}) {
  const tones = {
    neutral: 'border-slate-200 bg-slate-50 text-slate-600',
    teal: 'border-teal-200 bg-teal-50 text-teal-800',
    amber: 'border-amber-200 bg-amber-50 text-amber-800',
    crimson: 'border-red-200 bg-red-50 text-red-700',
    blue: 'border-blue-200 bg-blue-50 text-blue-800',
  }
  return <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${tones[tone]} ${className}`}>{children}</span>
}

export function SectionHeading({
  title,
  description,
  action,
}: {
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-base font-semibold ltr:tracking-[-0.01em] text-[#16324F]">{title}</h2>
        {description && <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>}
      </div>
      {action}
    </div>
  )
}
