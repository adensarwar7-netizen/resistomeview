import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

export function Drawer({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: {
  open: boolean
  onClose: () => void
  title: string
  subtitle?: string
  children: ReactNode
  footer?: ReactNode
}) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label={title}>
      <button className="absolute inset-0 h-full w-full cursor-default bg-[#0B2239]/35 backdrop-blur-[2px]" onClick={onClose} aria-label="Close panel" />
      <div className="animate-drawer-in absolute inset-y-0 right-0 flex w-full max-w-xl flex-col border-l border-slate-200 bg-[#F8FAFC] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5 sm:px-7">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#16324F]">{title}</h2>
            {subtitle && <p className="mt-1.5 text-xs leading-5 text-slate-500">{subtitle}</p>}
          </div>
          <button ref={closeRef} className="icon-button -mr-1 shrink-0" onClick={onClose} aria-label="Close panel"><X size={20} /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">{children}</div>
        {footer && <div className="border-t border-slate-200 bg-white px-5 py-4 sm:px-7">{footer}</div>}
      </div>
    </div>
  )
}

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={title}>
      <button className="absolute inset-0 h-full w-full cursor-default bg-[#0B2239]/45 backdrop-blur-[3px]" onClick={onClose} aria-label="Close explanation" />
      <div className="animate-page-in relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/60 bg-white p-6 shadow-2xl sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#16324F]">{title}</h2>
          <button ref={closeRef} className="icon-button -mr-2 -mt-2" onClick={onClose} aria-label="Close explanation"><X size={20} /></button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="flex min-h-56 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-10 text-center">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#6686A5] shadow-sm"><DnaMark /></div>
      <h3 className="text-sm font-semibold text-[#16324F]">{title}</h3>
      <p className="mt-2 max-w-sm text-xs leading-5 text-slate-500">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

function DnaMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M7 3c0 6 10 12 10 18M17 3c0 6-10 12-10 18M8.5 6h7M9 10h6M9 14h6M8.5 18h7" />
    </svg>
  )
}
