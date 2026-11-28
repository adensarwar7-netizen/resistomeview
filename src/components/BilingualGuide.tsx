import { useState } from 'react'
import { BookOpen, Check, ChevronDown, Languages } from 'lucide-react'
import { guideSections } from '../data/education'
import { Badge } from './Logo'
import { useLanguage } from '../i18n/LanguageContext'

/**
 * The layered learning guide on the stewardship screen. Language is read from and written to the
 * global language store, so this panel can never disagree with the rest of the application.
 */
export function BilingualGuide() {
  const { s, t, language, isUrdu, setLanguage } = useLanguage()
  const [openId, setOpenId] = useState(guideSections[0].id)
  const dir = isUrdu ? 'rtl' : 'ltr'

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-[#138A83]"><Languages size={19} /></div><div><div className="eyebrow mb-1">{s.assist.guide.eyebrow}</div><h2 className="text-lg font-semibold text-[#16324F]">{s.assist.guide.title}</h2></div></div>
        <div className="inline-flex w-fit rounded-lg border border-slate-200 bg-white p-1" role="group" aria-label={s.assist.guide.languageGroup}>
          <button onClick={() => setLanguage('en')} aria-pressed={language === 'en'} className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition ${language === 'en' ? 'bg-[#16324F] text-white' : 'text-slate-600 hover:bg-slate-50'}`}>{language === 'en' && <Check size={13} />} {s.language.english}</button>
          <button onClick={() => setLanguage('ur')} aria-pressed={language === 'ur'} className={`rounded-md px-4 py-2 text-xs font-semibold transition ${language === 'ur' ? 'bg-[#16324F] text-white' : 'text-slate-600 hover:bg-slate-50'}`} lang="ur">{s.language.urdu} {language === 'ur' && <Check size={13} className="ms-1 inline" />}</button>
        </div>
      </div>

      <div className="mb-5 rounded-xl border border-slate-200 bg-white p-4 text-xs leading-6 text-slate-600" dir={dir}><BookOpen size={16} className="me-2 inline text-[#138A83]" /> {s.assist.guide.intro} <Badge tone="neutral" className="ms-2">{t(s.assist.guide.topicCount, { count: guideSections.length })}</Badge></div>

      <div className="space-y-3" lang={language} dir={dir}>
        {guideSections.map((section, index) => {
          const content = section[language]
          const isOpen = openId === section.id
          return (
            <section key={section.id} className={`card overflow-hidden transition ${isOpen ? 'border-[#138A83]/30' : ''}`}>
              <button onClick={() => setOpenId(isOpen ? '' : section.id)} className="flex w-full items-center gap-4 p-5 text-start" aria-expanded={isOpen}>
                <span className={`science-mono flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-semibold ${isOpen ? 'bg-[#138A83] text-white' : 'bg-slate-100 text-slate-500'}`}>{String(index + 1).padStart(2, '0')}</span>
                <span className={`flex-1 font-semibold text-[#16324F] ${isUrdu ? 'urdu text-lg' : 'text-sm'}`}>{content.title}</span>
                <ChevronDown size={17} className={`shrink-0 text-slate-400 transition ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && <div className="animate-page-in border-t border-slate-100 px-5 py-5 sm:ps-[68px]"><p className={`${isUrdu ? 'urdu text-base' : 'text-sm leading-7'} text-slate-600`}>{content.intro}</p><ul className={`mt-4 space-y-3 ${isUrdu ? 'urdu text-base' : 'text-sm'}`}>{content.points.map((point) => <li key={point} className="flex gap-3 text-slate-600"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#138A83]" />{point}</li>)}</ul></div>}
            </section>
          )
        })}
      </div>

      <div className={`mt-6 rounded-xl border border-blue-100 bg-blue-50/60 p-5 text-xs leading-6 text-slate-600 ${isUrdu ? 'urdu text-base' : ''}`} dir={dir}>
        {s.assist.guide.disclaimer}
      </div>
    </div>
  )
}
