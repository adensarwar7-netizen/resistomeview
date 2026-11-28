import { useMemo, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bookmark, Check, Copy, FileText, FlaskConical, History, Plus, ShieldCheck, Trash2 } from 'lucide-react'
import { Drawer } from './UI'
import { Badge } from './Logo'
import { useWorkspace } from '../context/WorkspaceContext'
import { useAuth } from '../context/AuthContext'
import { useExperience } from '../context/useExperience'
import { historyLabel, useNavGroups } from '../lib/navigation'
import { useLanguage } from '../i18n/LanguageContext'
import { isolate } from '../i18n/core'
import { localizedCase, localizedCases, localizedGene, localizedGenes } from '../data/localized'

export function WorkspacePanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { user } = useAuth()
  const { s, t, isUrdu, language } = useLanguage()
  const { isSimple } = useExperience()
  const navGroups = useNavGroups()
  const { data, status, storageError, toggleBookmark, deleteNote, addAnalysis, deleteAnalysis, resetWorkspace } = useWorkspace()
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState('')
  const [confirmClear, setConfirmClear] = useState(false)
  const [analysisTitle, setAnalysisTitle] = useState('')
  const [analysisQuestion, setAnalysisQuestion] = useState('')
  const [analysisNotes, setAnalysisNotes] = useState('')
  const [analysisCaseId, setAnalysisCaseId] = useState('')
  const [analysisGeneId, setAnalysisGeneId] = useState('')
  const [analysisError, setAnalysisError] = useState('')

  const bookmarks = useMemo(() => data.bookmarks.flatMap((bookmark) => {
    const record = bookmark.type === 'case'
      ? localizedCase(bookmark.id, language)
      : localizedGene(bookmark.id, language)
    if (!record) return []
    const path = bookmark.type === 'case' ? `/explorer/case/${bookmark.id}` : `/genes?search=${encodeURIComponent('name' in record ? record.name : bookmark.id)}`
    return [{ ...bookmark, label: 'title' in record ? record.title : record.name, path }]
  }), [data.bookmarks, language])

  const caseOptions = useMemo(() => localizedCases(language), [language])
  const geneOptions = useMemo(() => localizedGenes(language), [language])

  const copyWorkspaceId = async () => {
    if (!user) return
    try {
      await navigator.clipboard.writeText(user.workspaceId)
      setCopied(true)
      setCopyError('')
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopyError(s.assist.panel.copyBlocked)
    }
  }

  const submitAnalysis = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const id = addAnalysis({
      title: analysisTitle,
      question: analysisQuestion,
      notes: analysisNotes,
      caseId: analysisCaseId || undefined,
      geneId: analysisGeneId || undefined,
    })
    if (!id) {
      setAnalysisError(s.assist.panel.analysisRequired)
      return
    }
    setAnalysisTitle('')
    setAnalysisQuestion('')
    setAnalysisNotes('')
    setAnalysisCaseId('')
    setAnalysisGeneId('')
    setAnalysisError('')
  }

  const goTo = (path: string) => {
    onClose()
    navigate(path)
  }

  return (
    <Drawer open={open} onClose={onClose} title={s.workspace.title} subtitle={s.workspace.subtitle}>
      <div className="space-y-7">
        {storageError && <div role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">{storageError}</div>}

        <section className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="eyebrow mb-2">{s.assist.panel.activeId}</div>
          <div className="flex items-center gap-2">
            <code dir="ltr" className="min-w-0 flex-1 break-all rounded-lg bg-slate-50 px-3 py-2 text-start text-[11px] text-[#16324F]">{user?.workspaceId}</code>
            <button className="btn-secondary shrink-0 px-3 py-2" onClick={copyWorkspaceId} aria-label={s.workspace.copyId}>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? s.common.copied : s.common.copy}</button>
          </div>
          {copyError && <p className="mt-2 text-[10px] text-amber-700">{copyError}</p>}
          <p className="mt-3 text-[10px] leading-5 text-slate-500">{s.assist.panel.idHelp}</p>
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2"><Bookmark size={16} className="text-[#138A83]" /><h3 className="text-sm font-semibold text-[#16324F]">{s.assist.panel.savedHeading}</h3><Badge tone="neutral">{bookmarks.length}</Badge></div>
          {bookmarks.length === 0 ? <p className="rounded-lg border border-dashed border-slate-200 p-4 text-xs text-slate-500">{s.assist.panel.noSaved}</p> : <div className="space-y-2">{bookmarks.map((bookmark) => (
            <div key={`${bookmark.type}-${bookmark.id}`} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-3">
              <button className="min-w-0 flex-1 text-start" onClick={() => goTo(bookmark.path)}><div className="truncate text-xs font-semibold text-[#16324F]">{bookmark.label}</div><div className={`mt-1 text-[10px] uppercase tracking-[0.08em] text-slate-400 ${isUrdu ? '!normal-case !tracking-normal' : ''}`}>{t(s.assist.panel.savedMeta, { type: bookmark.type === 'case' ? s.assist.panel.typeCase : s.assist.panel.typeGene, date: isolate(new Date(bookmark.savedAt).toLocaleDateString()) })}</div></button>
              <button className="icon-button h-8 w-8" onClick={() => toggleBookmark(bookmark.type, bookmark.id)} aria-label={t(s.assist.panel.removeBookmark, { label: bookmark.label })}><Trash2 size={14} /></button>
            </div>
          ))}</div>}
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2"><FlaskConical size={16} className="text-[#6686A5]" /><h3 className="text-sm font-semibold text-[#16324F]">{s.assist.panel.analysisHeading}</h3></div>
          <form onSubmit={submitAnalysis} className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <div><label htmlFor="analysis-title" className="field-label">{s.assist.panel.analysisTitleLabel}</label><input id="analysis-title" value={analysisTitle} maxLength={120} onChange={(event) => setAnalysisTitle(event.target.value)} className="h-10 w-full rounded-lg border border-slate-300 px-3 text-xs focus:border-[#138A83]" placeholder={s.assist.panel.analysisTitlePlaceholder} /></div>
            <div><label htmlFor="analysis-question" className="field-label">{s.assist.panel.questionLabel}</label><textarea id="analysis-question" value={analysisQuestion} maxLength={1000} onChange={(event) => setAnalysisQuestion(event.target.value)} className="min-h-20 w-full rounded-lg border border-slate-300 p-3 text-xs leading-5 focus:border-[#138A83]" placeholder={s.assist.panel.questionPlaceholder} /></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <select value={analysisCaseId} onChange={(event) => setAnalysisCaseId(event.target.value)} className="h-10 w-full rounded-lg border border-slate-300 px-2 text-[11px]" aria-label={s.assist.panel.linkCaseLabel}><option value="">{s.assist.panel.noLinkedCase}</option>{caseOptions.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select>
              <select value={analysisGeneId} onChange={(event) => setAnalysisGeneId(event.target.value)} className="h-10 w-full rounded-lg border border-slate-300 px-2 text-[11px]" aria-label={s.assist.panel.linkGeneLabel}><option value="">{s.assist.panel.noLinkedGene}</option>{geneOptions.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
            </div>
            <div><label htmlFor="analysis-notes" className="field-label">{s.assist.panel.workingNotesLabel}</label><textarea id="analysis-notes" value={analysisNotes} maxLength={4000} onChange={(event) => setAnalysisNotes(event.target.value)} className="min-h-20 w-full rounded-lg border border-slate-300 p-3 text-xs leading-5 focus:border-[#138A83]" placeholder={s.assist.panel.workingNotesPlaceholder} /></div>
            {analysisError && <p role="alert" className="text-[11px] text-red-700">{analysisError}</p>}
            <button type="submit" className="btn-primary h-10 w-full" disabled={status !== 'ready'}><Plus size={14} /> {s.assist.panel.saveAnalysis}</button>
          </form>
          {data.analyses.length > 0 && <div className="mt-3 space-y-2">{data.analyses.map((analysis) => (
            <article key={analysis.id} className="rounded-lg border border-slate-200 bg-white p-4"><div className="flex items-start justify-between gap-3"><div><h4 className="text-xs font-semibold text-[#16324F]">{analysis.title}</h4><p className="mt-1 text-[10px] text-slate-400">{t(s.assist.panel.savedOn, { date: isolate(new Date(analysis.createdAt).toLocaleDateString()) })}</p></div><button className="icon-button h-8 w-8" onClick={() => deleteAnalysis(analysis.id)} aria-label={t(s.assist.panel.deleteAnalysis, { label: analysis.title })}><Trash2 size={14} /></button></div><p className="mt-2 text-xs leading-5 text-slate-600">{analysis.question}</p>{analysis.notes && <p className="mt-2 whitespace-pre-wrap text-[11px] leading-5 text-slate-500">{analysis.notes}</p>}<div className="mt-2 flex flex-wrap gap-1.5">{analysis.caseId && <Badge tone="teal">{s.assist.panel.caseLinked}</Badge>}{analysis.geneId && <Badge>{s.assist.panel.geneLinked}</Badge>}</div></article>
          ))}</div>}
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2"><FileText size={16} className="text-[#D69B36]" /><h3 className="text-sm font-semibold text-[#16324F]">{s.assist.panel.caseNotesHeading}</h3><Badge tone="neutral">{data.notes.length}</Badge></div>
          {data.notes.length === 0 ? <p className="rounded-lg border border-dashed border-slate-200 p-4 text-xs text-slate-500">{s.assist.panel.noCaseNotes}</p> : <div className="space-y-2">{data.notes.map((note) => (
            <article key={note.id} className="rounded-lg border border-slate-200 bg-white p-4"><div className="flex items-start justify-between gap-3"><div className={`text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6686A5] ${isUrdu ? '!normal-case !tracking-normal' : ''}`}>{localizedCase(note.caseId, language)?.title ?? s.assist.panel.caseNoteFallback}</div><button className="icon-button h-8 w-8" onClick={() => deleteNote(note.id)} aria-label={s.assist.panel.deleteNote}><Trash2 size={14} /></button></div><p className="mt-2 whitespace-pre-wrap text-xs leading-6 text-slate-600">{note.body}</p></article>
          ))}</div>}
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2"><History size={16} className="text-[#6686A5]" /><h3 className="text-sm font-semibold text-[#16324F]">{s.assist.panel.historyHeading}</h3><Badge tone="neutral">{data.history.length}</Badge></div>
          {data.history.length === 0 ? <p className="text-xs text-slate-500">{s.assist.panel.noHistoryEntries}</p> : <div className="space-y-1">{data.history.map((entry) => <button key={entry.id} onClick={() => goTo(entry.path)} className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-start text-xs text-slate-600 hover:bg-slate-50"><span>{historyLabel(entry, isSimple, navGroups, s)}</span><span dir="ltr" className="text-[10px] text-slate-400">{new Date(entry.visitedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span></button>)}</div>}
        </section>

        <section className="rounded-xl border border-red-200 bg-red-50/60 p-4">
          <div className="flex gap-2.5"><ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#C94C4C]" /><div><h3 className="text-xs font-semibold text-red-900">{s.workspace.resetTitle}</h3><p className="mt-1 text-[11px] leading-5 text-red-900/75">{s.workspace.resetBody}</p></div></div>
          {confirmClear ? <div className="mt-3 rounded-lg border border-red-200 bg-white p-3"><p className="text-[11px] font-semibold text-red-900">{t(s.assist.panel.confirmClear, { id: isolate(user?.workspaceId ?? '') })}</p><div className="mt-3 flex gap-2"><button className="btn-secondary h-9 flex-1" onClick={() => setConfirmClear(false)}>{s.common.cancel}</button><button className="inline-flex h-9 flex-1 items-center justify-center rounded-lg bg-[#C94C4C] px-3 text-xs font-semibold text-white hover:bg-[#B63F3F]" onClick={() => { resetWorkspace(); setConfirmClear(false) }}>{s.workspace.resetConfirm}</button></div></div> : <button className="mt-3 text-xs font-semibold text-[#C94C4C] hover:underline" onClick={() => setConfirmClear(true)}>{s.assist.panel.clearDataCta}</button>}
        </section>
      </div>
    </Drawer>
  )
}
