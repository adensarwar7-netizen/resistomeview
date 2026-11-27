import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-[#138A83]"><Compass size={28} /></div>
      <div className="eyebrow mb-2">404 · Page not found</div>
      <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[#16324F]">This research path does not exist</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">The address may be incomplete, or the selected educational resource is not available.</p>
      <Link to="/dashboard" className="btn-primary mt-6"><ArrowLeft size={16} /> Return to Overview</Link>
    </div>
  )
}
