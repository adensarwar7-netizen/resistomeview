import { useMemo, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bookmark, Check, Copy, FileText, FlaskConical, History, Plus, ShieldCheck, Trash2 } from 'lucide-react'
import { Drawer } from './UI'
import { Badge } from './Logo'
import { useWorkspace } from '../context/WorkspaceContext'
import { useAuth } from '../context/AuthContext'
import { caseStudies } from '../data/cases'
import { genes } from '../data/genes'

export function WorkspacePanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { user } = useAuth()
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
      ? caseStudies.find((item) => item.id === bookmark.id)
      : genes.find((item) => item.id === bookmark.id)
    if (!record) return []
    const path = bookmark.type === 'case' ? `/explorer/case/${bookmark.id}` : `/genes?search=${encodeURIComponent('name' in record ? record.name : bookmark.id)}`
    return [{ ...bookmark, label: 'title' in record ? record.title : record.name, path }]
  }), [data.bookmarks])

  const copyWorkspaceId = async () => {
    if (!user) return
    try {
      await navigator.clipboard.writeText(user.workspaceId)
      setCopied(true)
      setCopyError('')
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopyError('Clipboard access is unavailable. Select and copy the ID manually.')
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
      setAnalysisError('Add a title and research question. Workspace storage must also be ready.')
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
    <Drawer open={open} onClose={onClose} title="Local workspace" subtitle="Saved records, notes, analyses, preferences, and history">
      <div className="space-y-7">
        {storageError && <div role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">{storageError}</div>}

        <section className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="eyebrow mb-2">Active workspace identifier</div>
          <div className="flex items-center gap-2">
            <code className="min-w-0 flex-1 break-all rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-[#16324F]">{user?.workspaceId}</code>
            <button className="btn-secondary shrink-0 px-3 py-2" onClick={copyWorkspaceId} aria-label="Copy workspace ID">{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? 'Copied' : 'Copy'}</button>
          </div>
          {copyError && <p className="mt-2 text-[10px] text-amber-700">{copyError}</p>}
          <p className="mt-3 text-[10px] leading-5 text-slate-500">Keep this ID to return after signing out. It separates local records; it is not a secure account or protection from someone with unrestricted access to this browser profile.</p>
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2"><Bookmark size={16} className="text-[#138A83]" /><h3 className="text-sm font-semibold text-[#16324F]">Saved records</h3><Badge tone="neutral">{bookmarks.length}</Badge></div>
          {bookmarks.length === 0 ? <p className="rounded-lg border border-dashed border-slate-200 p-4 text-xs text-slate-500">Save a case or gene marker to keep it here.</p> : <div className="space-y-2">{bookmarks.map((bookmark) => (
            <div key={`${bookmark.type}-${bookmark.id}`} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-3">
              <button className="min-w-0 flex-1 text-left" onClick={() => goTo(bookmark.path)}><div className="truncate text-xs font-semibold text-[#16324F]">{bookmark.label}</div><div className="mt-1 text-[10px] uppercase tracking-[0.08em] text-slate-400">{bookmark.type} · saved {new Date(bookmark.savedAt).toLocaleDateString()}</div></button>
              <button className="icon-button h-8 w-8" onClick={() => toggleBookmark(bookmark.type, bookmark.id)} aria-label={`Remove ${bookmark.label} bookmark`}><Trash2 size={14} /></button>
            </div>
          ))}</div>}
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2"><FlaskConical size={16} className="text-[#6686A5]" /><h3 className="text-sm font-semibold text-[#16324F]">Custom research analysis</h3></div>
          <form onSubmit={submitAnalysis} className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <div><label htmlFor="analysis-title" className="field-label">Title</label><input id="analysis-title" value={analysisTitle} maxLength={120} onChange={(event) => setAnalysisTitle(event.target.value)} className="h-10 w-full rounded-lg border border-slate-300 px-3 text-xs focus:border-[#138A83]" placeholder="e.g., Compare evidence layers" /></div>
            <div><label htmlFor="analysis-question" className="field-label">Research question</label><textarea id="analysis-question" value={analysisQuestion} maxLength={1000} onChange={(event) => setAnalysisQuestion(event.target.value)} className="min-h-20 w-full rounded-lg border border-slate-300 p-3 text-xs leading-5 focus:border-[#138A83]" placeholder="What would you like to compare or investigate?" /></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <select value={analysisCaseId} onChange={(event) => setAnalysisCaseId(event.target.value)} className="h-10 w-full rounded-lg border border-slate-300 px-2 text-[11px]" aria-label="Link analysis to a case"><option value="">No linked case</option>{caseStudies.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select>
              <select value={analysisGeneId} onChange={(event) => setAnalysisGeneId(event.target.value)} className="h-10 w-full rounded-lg border border-slate-300 px-2 text-[11px]" aria-label="Link analysis to a gene"><option value="">No linked gene</option>{genes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
            </div>
            <div><label htmlFor="analysis-notes" className="field-label">Working notes</label><textarea id="analysis-notes" value={analysisNotes} maxLength={4000} onChange={(event) => setAnalysisNotes(event.target.value)} className="min-h-20 w-full rounded-lg border border-slate-300 p-3 text-xs leading-5 focus:border-[#138A83]" placeholder="Record observations, uncertainties, and next questions." /></div>
            {analysisError && <p role="alert" className="text-[11px] text-red-700">{analysisError}</p>}
            <button type="submit" className="btn-primary h-10 w-full" disabled={status !== 'ready'}><Plus size={14} /> Save analysis</button>
          </form>
          {data.analyses.length > 0 && <div className="mt-3 space-y-2">{data.analyses.map((analysis) => (
            <article key={analysis.id} className="rounded-lg border border-slate-200 bg-white p-4"><div className="flex items-start justify-between gap-3"><div><h4 className="text-xs font-semibold text-[#16324F]">{analysis.title}</h4><p className="mt-1 text-[10px] text-slate-400">Saved {new Date(analysis.createdAt).toLocaleDateString()}</p></div><button className="icon-button h-8 w-8" onClick={() => deleteAnalysis(analysis.id)} aria-label={`Delete analysis ${analysis.title}`}><Trash2 size={14} /></button></div><p className="mt-2 text-xs leading-5 text-slate-600">{analysis.question}</p>{analysis.notes && <p className="mt-2 whitespace-pre-wrap text-[11px] leading-5 text-slate-500">{analysis.notes}</p>}<div className="mt-2 flex flex-wrap gap-1.5">{analysis.caseId && <Badge tone="teal">Case linked</Badge>}{analysis.geneId && <Badge>Gene linked</Badge>}</div></article>
          ))}</div>}
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2"><FileText size={16} className="text-[#D69B36]" /><h3 className="text-sm font-semibold text-[#16324F]">Case notes</h3><Badge tone="neutral">{data.notes.length}</Badge></div>
          {data.notes.length === 0 ? <p className="rounded-lg border border-dashed border-slate-200 p-4 text-xs text-slate-500">Notes added on a case analysis page appear here.</p> : <div className="space-y-2">{data.notes.map((note) => (
            <article key={note.id} className="rounded-lg border border-slate-200 bg-white p-4"><div className="flex items-start justify-between gap-3"><div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6686A5]">{caseStudies.find((item) => item.id === note.caseId)?.title ?? 'Case note'}</div><button className="icon-button h-8 w-8" onClick={() => deleteNote(note.id)} aria-label="Delete note"><Trash2 size={14} /></button></div><p className="mt-2 whitespace-pre-wrap text-xs leading-6 text-slate-600">{note.body}</p></article>
          ))}</div>}
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2"><History size={16} className="text-[#6686A5]" /><h3 className="text-sm font-semibold text-[#16324F]">Recent local history</h3><Badge tone="neutral">{data.history.length}</Badge></div>
          {data.history.length === 0 ? <p className="text-xs text-slate-500">Visited pages will appear here.</p> : <div className="space-y-1">{data.history.map((entry) => <button key={entry.id} onClick={() => goTo(entry.path)} className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs text-slate-600 hover:bg-slate-50"><span>{entry.label}</span><span className="text-[10px] text-slate-400">{new Date(entry.visitedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span></button>)}</div>}
        </section>

        <section className="rounded-xl border border-red-200 bg-red-50/60 p-4">
          <div className="flex gap-2.5"><ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#C94C4C]" /><div><h3 className="text-xs font-semibold text-red-900">Clear this workspace only</h3><p className="mt-1 text-[11px] leading-5 text-red-900/75">This removes saved records, notes, analyses, preferences, and history from the active workspace. Other local workspaces are not deleted.</p></div></div>
          {confirmClear ? <div className="mt-3 rounded-lg border border-red-200 bg-white p-3"><p className="text-[11px] font-semibold text-red-900">Confirm clearing {user?.workspaceId}?</p><div className="mt-3 flex gap-2"><button className="btn-secondary h-9 flex-1" onClick={() => setConfirmClear(false)}>Cancel</button><button className="inline-flex h-9 flex-1 items-center justify-center rounded-lg bg-[#C94C4C] px-3 text-xs font-semibold text-white hover:bg-[#B63F3F]" onClick={() => { resetWorkspace(); setConfirmClear(false) }}>Clear workspace</button></div></div> : <button className="mt-3 text-xs font-semibold text-[#C94C4C] hover:underline" onClick={() => setConfirmClear(true)}>Clear workspace data…</button>}
        </section>
      </div>
    </Drawer>
  )
}
