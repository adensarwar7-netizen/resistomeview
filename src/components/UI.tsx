import { useEffect, useId, useRef, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const dialogStack: symbol[] = []
let scrollLocks = 0
let inertLocks = 0
let previousOverflow = ''
let rootWasInert = false

export function useDialogFocus({
  open,
  onClose,
  panelRef,
  initialFocusRef,
}: {
  open: boolean
  onClose: () => void
  panelRef: RefObject<HTMLElement>
  initialFocusRef: RefObject<HTMLElement>
}) {
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!open) return
    const token = Symbol('dialog')
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const root = document.getElementById('root')
    dialogStack.push(token)
    if (scrollLocks++ === 0) {
      previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
    }
    if (root) {
      if (inertLocks++ === 0) rootWasInert = root.inert
      root.inert = true
    }
    const frame = window.requestAnimationFrame(() => initialFocusRef.current?.focus())

    const onKeyDown = (event: KeyboardEvent) => {
      if (dialogStack[dialogStack.length - 1] !== token) return
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(
        'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',
      )).filter((element) => element.getClientRects().length > 0)
      if (focusable.length === 0) {
        event.preventDefault()
        panelRef.current.focus()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (!panelRef.current.contains(active)) {
        event.preventDefault()
        ;(event.shiftKey ? last : first).focus()
      } else if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('keydown', onKeyDown, true)
      const index = dialogStack.lastIndexOf(token)
      if (index >= 0) dialogStack.splice(index, 1)
      if (--scrollLocks === 0) document.body.style.overflow = previousOverflow
      if (root && --inertLocks === 0) {
        root.inert = rootWasInert
        if (trigger?.isConnected) trigger.focus()
      }
    }
  }, [open, panelRef, initialFocusRef])
}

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
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const { s } = useLanguage()
  useDialogFocus({ open, onClose, panelRef, initialFocusRef: closeRef })

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <button type="button" tabIndex={-1} aria-hidden="true" className="absolute inset-0 h-full w-full cursor-default bg-[#0B2239]/35 backdrop-blur-[2px]" onClick={onClose} />
      <div ref={panelRef} tabIndex={-1} className="animate-drawer-in absolute inset-y-0 end-0 flex w-full max-w-xl flex-col border-s border-slate-200 bg-[#F8FAFC] shadow-2xl outline-none">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5 sm:px-7">
          <div>
            <h2 id={titleId} className="text-xl font-semibold tracking-[-0.02em] text-[#16324F]">{title}</h2>
            {subtitle && <p className="mt-1.5 text-xs leading-5 text-slate-500">{subtitle}</p>}
          </div>
          <button ref={closeRef} type="button" className="icon-button -me-1 shrink-0" onClick={onClose} aria-label={s.common.close}><X size={20} className="rtl:-scale-x-100" /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">{children}</div>
        {footer && <div className="border-t border-slate-200 bg-white px-5 py-4 sm:px-7">{footer}</div>}
      </div>
    </div>,
    document.body,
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
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const { s } = useLanguage()
  useDialogFocus({ open, onClose, panelRef, initialFocusRef: closeRef })

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <button type="button" tabIndex={-1} aria-hidden="true" className="absolute inset-0 h-full w-full cursor-default bg-[#0B2239]/45 backdrop-blur-[3px]" onClick={onClose} />
      <div ref={panelRef} tabIndex={-1} className="animate-page-in relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/60 bg-white p-6 shadow-2xl outline-none sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-xl font-semibold tracking-[-0.02em] text-[#16324F]">{title}</h2>
          <button ref={closeRef} type="button" className="icon-button -me-2 -mt-2" onClick={onClose} aria-label={s.common.close}><X size={20} className="rtl:-scale-x-100" /></button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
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
