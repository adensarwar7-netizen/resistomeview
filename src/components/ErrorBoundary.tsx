import { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'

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

    return (
      <div className="flex min-h-[52vh] flex-col items-center justify-center rounded-xl border border-red-200 bg-white p-8 text-center">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#C94C4C]"><AlertTriangle size={24} /></div>
        <div className="eyebrow mb-2">Section unavailable</div>
        <h1 className="text-xl font-semibold text-[#16324F]">This educational section could not be loaded</h1>
        <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600">Try reloading the workspace. If the problem persists, return to the overview and select the section again.</p>
        <details className="mt-5 max-w-lg text-left"><summary className="cursor-pointer text-xs font-semibold text-slate-500">Technical details</summary><p className="mt-2 break-words rounded-lg bg-slate-50 p-3 font-mono text-[11px] leading-5 text-slate-600">{this.state.error.message}</p></details>
        <button className="btn-primary mt-6" onClick={() => window.location.reload()}><RefreshCw size={15} /> Reload section</button>
      </div>
    )
  }
}
