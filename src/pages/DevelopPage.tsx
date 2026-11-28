import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpenText, Dna, Gamepad2, Info, Languages, Lightbulb } from 'lucide-react'
import { PageHeader, Badge } from '../components/Logo'
import { DiscoverPlayPlayer } from '../components/DiscoverPlayPlayer'
import { RESISTOME_QUEST_PATH, resistomeQuestEntryCopy } from '../features/resistome-quest/entry-copy'
import { ResistanceSequence } from '../components/ResistanceSequence'
import { TermHint } from '../components/Experience'
import { termToExplanation } from '../data/glossary'
import type { GlossaryTerm } from '../types'
import { localizedGlossaryTerm } from '../data/localized'
import { useLanguage } from '../i18n/LanguageContext'

/** Explained inline wherever the page relies on them, so no term has to be looked up first. */
const PAGE_TERMS = ['resistance-gene', 'gene-transfer', 'plasmid', 'susceptibility-testing'] as const

export function DevelopPage() {
  const navigate = useNavigate()
  const { s, language } = useLanguage()
  const quest = resistomeQuestEntryCopy(language)
  const hints = useMemo(
    () => PAGE_TERMS.map((id) => localizedGlossaryTerm(id, language)).filter((item): item is GlossaryTerm => item !== undefined),
    [language],
  )

  const hintFor = (id: string) => hints.find((term) => term.id === id)
  const renderHint = (id: string) => {
    const term = hintFor(id)
    if (!term) return null
    return <TermHint term={term.label} explanation={termToExplanation(term)} compact />
  }

  const chips = <div className="flex flex-wrap gap-2">{renderHint('resistance-gene')}</div>

  return (
    <div>
      <PageHeader
        eyebrow={s.develop.eyebrow}
        title={s.develop.title}
        description={s.develop.intro}
        actions={<Badge tone="amber"><Info size={12} /> {s.develop.badge}</Badge>}
      />

      <div className="mb-6">
        <DiscoverPlayPlayer videoId="understanding-amr" showNova roviTarget="discover-develop" />
      </div>

      <div className="mb-6">
        <ResistanceSequence terms={chips} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section data-rovi="develop-boundary" className="card p-5">
          <div className="mb-3 flex items-center gap-2">
            <Info size={16} className="text-[#D69B36]" />
            <h2 className="text-sm font-semibold text-[#16324F]">{s.develop.notUniversal}</h2>
          </div>
          <p className="text-xs leading-6 text-slate-600">{s.develop.notUniversalBody}</p>
        </section>

        <section data-rovi="develop-transfer" className="card p-5">
          <div className="mb-3 flex items-center gap-2">
            <Dna size={16} className="text-[#138A83]" />
            <h2 className="text-sm font-semibold text-[#16324F]">{s.develop.transferHeading}</h2>
          </div>
          <p className="text-xs leading-6 text-slate-600">{s.develop.transferBody}</p>
          <div className="mt-4">{renderHint('gene-transfer')}</div>
        </section>
      </div>

      <div className="mt-4">
        <DiscoverPlayPlayer videoId="horizontal-gene-transfer" />
      </div>

      <section data-rovi="develop-quest" className="card mt-4 p-5">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-[#D69B36]"><Gamepad2 size={18} /></span>
          <div className="min-w-0 flex-1">
            <p className="eyebrow">{quest.kicker}</p>
            <h2 className="mt-1 text-sm font-semibold text-[#16324F]">{quest.title}</h2>
            <p className="mt-1 text-xs leading-6 text-slate-600">{quest.body}</p>
            <p className="mt-2 text-[11px] text-slate-500">{quest.note}</p>
            <button type="button" onClick={() => navigate(RESISTOME_QUEST_PATH)} className="btn-primary mt-3">
              {quest.cta}
              <ArrowRight size={14} className="rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      </section>

      <section data-rovi="develop-terms" className="card mt-4 p-5">
        <div className="mb-4 flex items-center gap-2">
          <Lightbulb size={16} className="text-[#138A83]" />
          <h2 className="text-sm font-semibold text-[#16324F]">{s.develop.termsHeading}</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {hints.map((term) => <TermHint key={term.id} term={term.label} explanation={termToExplanation(term)} compact />)}
        </div>
      </section>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <button type="button" onClick={() => navigate('/mechanisms')} className="card flex items-center gap-3 p-4 text-start transition hover:border-slate-300 hover:shadow-md">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-[#138A83]"><Dna size={17} /></span>
          <span className="min-w-0 flex-1 text-xs font-semibold text-[#16324F]">{s.develop.openMechanisms}</span>
          <ArrowRight size={14} className="shrink-0 text-slate-400 rtl:-scale-x-100" />
        </button>
        <button type="button" onClick={() => navigate('/glossary')} className="card flex items-center gap-3 p-4 text-start transition hover:border-slate-300 hover:shadow-md">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#16324F]"><BookOpenText size={17} /></span>
          <span className="min-w-0 flex-1 text-xs font-semibold text-[#16324F]">{s.develop.openGlossary}</span>
          <ArrowRight size={14} className="shrink-0 text-slate-400 rtl:-scale-x-100" />
        </button>
        <button type="button" onClick={() => navigate('/stewardship?section=guide')} className="card flex items-center gap-3 p-4 text-start transition hover:border-slate-300 hover:shadow-md">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#6686A5]"><Languages size={17} /></span>
          <span className="min-w-0 flex-1 text-xs font-semibold text-[#16324F]">{s.develop.openPrimer}</span>
          <ArrowRight size={14} className="shrink-0 text-slate-400 rtl:-scale-x-100" />
        </button>
      </div>
    </div>
  )
}
