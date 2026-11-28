import { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

/**
 * The boundary itself is a class component because that is the only way to catch a render error,
 * so the localized card lives in its own function component and reads the dictionary normally.
 */
function ErrorPanel({ onReload }: { onReload: () => void }) {
  const { s } = useLanguage()
  return (
    <div className="flex min-h-[52vh] flex-col items-center justify-center rounded-xl border border-red-200 bg-white p-8 text-center">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#C94C4C]"><AlertTriangle size={24} /></div>
      <div className="eyebrow mb-2">{s.assist.boundary.eyebrow}</div>
      <h1 className="text-xl font-semibold text-[#16324F]">{s.assist.boundary.title}</h1>
      <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600">{s.assist.boundary.body}</p>
      <button className="btn-primary mt-6" onClick={onReload}><RefreshCw size={15} /> {s.assist.boundary.reload}</button>
    </div>
  )
}

export class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ResistomeView section error', error, info.componentStack)
  }

  render() {
    if (!this.state.error) return this.props.children

    return <ErrorPanel onReload={() => window.location.reload()} />
  }
}
