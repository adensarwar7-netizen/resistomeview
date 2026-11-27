import { useState } from 'react'
import { BookOpen, Check, ChevronDown, Languages } from 'lucide-react'
import { guideSections } from '../data/education'
import { Badge } from './Logo'
import { useWorkspace } from '../context/WorkspaceContext'

export function BilingualGuide() {
  const { data, setPreference } = useWorkspace()
  const language = data.preferences.language
  const [openId, setOpenId] = useState(guideSections[0].id)

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-[#138A83]"><Languages size={19} /></div><div><div className="eyebrow mb-1">English & Urdu</div><h2 className="text-lg font-semibold text-[#16324F]">Foundational learning guide</h2></div></div>
        <div className="inline-flex w-fit rounded-lg border border-slate-200 bg-white p-1" role="group" aria-label="Guide language">
          <button onClick={() => setPreference('language', 'en')} className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition ${language === 'en' ? 'bg-[#16324F] text-white' : 'text-slate-600 hover:bg-slate-50'}`}>{language === 'en' && <Check size={13} />} English</button>
          <button onClick={() => setPreference('language', 'ur')} className={`rounded-md px-4 py-2 text-xs font-semibold transition ${language === 'ur' ? 'bg-[#16324F] text-white' : 'text-slate-600 hover:bg-slate-50'}`} lang="ur">اردو {language === 'ur' && <Check size={13} className="ml-1 inline" />}</button>
        </div>
      </div>

      <div className="mb-5 rounded-xl border border-slate-200 bg-white p-4 text-xs leading-6 text-slate-600"><BookOpen size={16} className="mr-2 inline text-[#138A83]" /> {language === 'en' ? 'Open each topic to read a concise explanation and its key learning points.' : ' ہر موضوع کو کھولیں تاکہ مختصر وضاحت اور اہم باتیں پڑھ سکیں۔'} <Badge tone="neutral" className="ml-2">5 topics</Badge></div>

      <div className="space-y-3" lang={language} dir={language === 'ur' ? 'rtl' : 'ltr'}>
        {guideSections.map((section, index) => {
          const content = section[language]
          const isOpen = openId === section.id
          return (
            <section key={section.id} className={`card overflow-hidden transition ${isOpen ? 'border-[#138A83]/30' : ''}`}>
              <button onClick={() => setOpenId(isOpen ? '' : section.id)} className={`flex w-full items-center gap-4 p-5 text-left ${language === 'ur' ? 'text-right' : ''}`} aria-expanded={isOpen}>
                <span className={`science-mono flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-semibold ${isOpen ? 'bg-[#138A83] text-white' : 'bg-slate-100 text-slate-500'}`}>{String(index + 1).padStart(2, '0')}</span>
                <span className={`flex-1 font-semibold text-[#16324F] ${language === 'ur' ? 'urdu text-lg' : 'text-sm'}`}>{content.title}</span>
                <ChevronDown size={17} className={`shrink-0 text-slate-400 transition ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && <div className={`animate-page-in border-t border-slate-100 px-5 py-5 sm:pl-[68px] ${language === 'ur' ? 'sm:pr-[68px]' : ''}`}><p className={`${language === 'ur' ? 'urdu text-base' : 'text-sm leading-7'} text-slate-600`}>{content.intro}</p><ul className={`mt-4 space-y-3 ${language === 'ur' ? 'urdu text-base' : 'text-sm'}`}>{content.points.map((point) => <li key={point} className="flex gap-3 text-slate-600"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#138A83]" />{point}</li>)}</ul></div>}
            </section>
          )
        })}
      </div>

      <div className={`mt-6 rounded-xl border border-blue-100 bg-blue-50/60 p-5 text-xs leading-6 text-slate-600 ${language === 'ur' ? 'urdu text-base' : ''}`} dir={language === 'ur' ? 'rtl' : 'ltr'}>
        {language === 'en' ? 'This guide is for general education. It does not diagnose infection or recommend treatment. Seek qualified healthcare or veterinary advice for individual decisions.' : 'یہ رہنما عمومی تعلیم کے لیے ہے۔ یہ انفیکشن کی تشخیص یا علاج کی سفارش نہیں کرتا۔ فردی فیصلوں کے لیے اہل طبی یا ویٹرنری مشورے حاصل کریں۔'}
      </div>
    </div>
  )
}
