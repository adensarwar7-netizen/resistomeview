import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

export function NotFoundPage() {
  const { s, isUrdu } = useLanguage()
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-[#138A83]"><Compass size={28} /></div>
      <div className="eyebrow mb-2">{s.assist.notFound.eyebrow}</div>
      <h1 className={`text-2xl font-semibold tracking-[-0.02em] text-[#16324F] ${isUrdu ? '!tracking-normal' : ''}`}>{s.assist.notFound.title}</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">{s.assist.notFound.body}</p>
      <Link to="/dashboard" className="btn-primary mt-6"><ArrowLeft size={16} className="rtl:-scale-x-100" /> {s.assist.notFound.returnHome}</Link>
    </div>
  )
}
