import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpenText, ChevronDown, Lightbulb, Search } from 'lucide-react'
import { PageHeader, Badge } from '../components/Logo'
import { localizedGlossary } from '../data/localized'
import { useExperience } from '../context/useExperience'
import { useLanguage } from '../i18n/LanguageContext'

/**
 * The written glossary was already curated in both languages but had no surface. Every card
 * leads with the familiar wording, so a reader never meets a scientific term before its meaning.
 */
export function GlossaryPage() {
  const navigate = useNavigate()
  const { isSimple } = useExperience()
  const { s, t, language } = useLanguage()
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)
  const terms = useMemo(() => localizedGlossary(language), [language])

  const needle = query.trim().toLowerCase()
  const shown = useMemo(() => {
    if (!needle) return terms
    return terms.filter((item) =>
      [item.label, item.term, item.plain, item.scientific, item.example]
        .some((field) => field.toLowerCase().includes(needle)),
    )
  }, [terms, needle])

  return (
    <div>
      <PageHeader
        eyebrow={s.glossary.eyebrow}
        title={s.glossary.title}
        description={s.glossary.intro}
        actions={<Badge tone="teal"><BookOpenText size={12} /> {t(s.glossary.badge, { count: terms.length })}</Badge>}
      />

      <div className="mb-6 max-w-xl" data-rovi="glossary-search">
        <label htmlFor="glossary-search" className="field-label">{s.glossary.searchLabel}</label>
        <div className="relative">
          <Search size={17} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="glossary-search"
            type="search"
            value={query}
            maxLength={80}
            autoComplete="off"
            onChange={(event) => setQuery(event.target.value)}
            placeholder={s.glossary.searchPlaceholder}
            aria-label={s.glossary.searchAria}
            className="h-12 w-full rounded-lg border border-slate-300 bg-white ps-10 pe-3 text-sm text-[#16324F] transition hover:border-slate-400 focus:border-[#138A83]"
          />
        </div>
        <p className="mt-2 text-[11px] leading-5 text-slate-500">{t(s.glossary.resultCount, { shown: shown.length, total: terms.length })}</p>
      </div>

      {shown.length === 0 ? (
        <div className="card p-6 text-sm text-slate-600">{s.common.notFound} {s.common.tryDifferentWords}</div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3" data-rovi="glossary-list">
          {shown.map((item, index) => {
            const expanded = !isSimple || openId === item.id
            return (
              <article key={item.id} className="card flex flex-col p-5">
                <div className="flex items-start gap-3">
                  <span className="science-mono flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[10px] font-semibold text-slate-500">{String(index + 1).padStart(2, '0')}</span>
                  <div className="min-w-0">
                    <div dir="ltr" className="science-mono text-sm font-semibold text-[#16324F]">{item.term}</div>
                    <div className="mt-0.5 text-[11px] leading-5 text-slate-500">{item.label}</div>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase ltr:tracking-[0.1em] text-[#0F6F69] rtl:normal-case rtl:tracking-normal">
                    <Lightbulb size={11} /> {s.glossary.plainLabel}
                  </div>
                  <p className="text-sm leading-6 text-slate-700">{item.plain}</p>
                </div>

                {isSimple && (
                  <button
                    type="button"
                    onClick={() => setOpenId(expanded ? null : item.id)}
                    aria-expanded={expanded}
                    className="mt-4 flex w-full items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-start text-[11px] font-semibold text-[#16324F] transition hover:border-[#138A83]/40 hover:bg-teal-50/40"
                  >
                    <span className="min-w-0 flex-1">{s.learn.scientificTerm}</span>
                    <ChevronDown size={14} className={`shrink-0 text-slate-400 transition ${expanded ? 'rotate-180' : ''}`} />
                  </button>
                )}
                {expanded && (
                  <div className="mt-3 space-y-3 border-t border-slate-100 pt-3">
                    <p className="text-[11px] leading-5 text-slate-600">
                      <strong className="font-semibold text-[#16324F]">{s.learn.scientificTerm}: </strong>{item.scientific}
                    </p>
                    <p className="text-[11px] leading-5 text-slate-600">
                      <strong className="font-semibold text-[#16324F]">{s.learn.example}: </strong>
                      <span dir="ltr" className="science-mono">{item.example}</span>
                    </p>
                  </div>
                )}

                <p className="mt-auto pt-4 text-[11px] leading-5 text-slate-500">
                  <strong className="font-semibold text-[#16324F]">{s.glossary.deeperLabel}: </strong>{item.deeper}
                </p>
              </article>
            )
          })}
        </div>
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={() => navigate('/develop')} className="card flex items-center gap-3 p-4 text-start transition hover:border-slate-300 hover:shadow-md">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-[#138A83]"><Lightbulb size={17} /></span>
          <span className="min-w-0 flex-1 text-xs font-semibold text-[#16324F]">{s.nav.develop}</span>
          <ArrowRight size={14} className="shrink-0 text-slate-400 rtl:-scale-x-100" />
        </button>
        <button type="button" onClick={() => navigate('/stewardship?section=guide')} className="card flex items-center gap-3 p-4 text-start transition hover:border-slate-300 hover:shadow-md">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#6686A5]"><BookOpenText size={17} /></span>
          <span className="min-w-0 flex-1 text-xs font-semibold text-[#16324F]">{s.dashboard.understandTitle}</span>
          <ArrowRight size={14} className="shrink-0 text-slate-400 rtl:-scale-x-100" />
        </button>
      </div>

      <div className="mt-6 flex gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <BookOpenText size={18} className="mt-0.5 shrink-0 text-[#138A83]" />
        <p className="text-[11px] leading-5 text-slate-600">{s.glossary.latinNote} {isSimple && s.glossary.scientificNote}</p>
      </div>
    </div>
  )
}
