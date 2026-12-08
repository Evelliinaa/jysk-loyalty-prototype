import { useEffect, useRef, type ReactNode } from 'react'
import { Overlay } from './Overlay'

/** Centered confirm dialog: focus starts on Cancel (the safe choice), Escape or the scrim cancels. */
export function ConfirmDialog({ title, children, confirmLabel, danger, onConfirm, onCancel }: {
  title: string
  children?: ReactNode
  confirmLabel: string
  danger?: boolean
  onConfirm: () => void
  onCancel: () => void
}) {
  const cancelRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    cancelRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCancel()
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); opener?.focus() }
  }, [onCancel])

  return (
    <Overlay>
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 p-6" onClick={onCancel}>
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby={children ? 'confirm-body' : undefined}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xs rounded-card bg-white p-6 text-center"
      >
        <h2 id="confirm-title" className="text-xl font-semibold text-ink-deep">{title}</h2>
        {children && <div id="confirm-body" className="mt-2 text-sm text-ink-muted">{children}</div>}
        <div className="mt-6 space-y-2">
          <button
            onClick={onConfirm}
            className={'min-h-12 w-full rounded-control text-sm font-semibold text-white transition-opacity duration-150 active:opacity-80 ' + (danger ? 'bg-[#b3261e]' : 'bg-navy')}
          >
            {confirmLabel}
          </button>
          <button ref={cancelRef} onClick={onCancel} className="min-h-12 w-full rounded-full border border-navy text-base font-semibold text-navy transition-colors duration-150 active:bg-navy/10">
            Cancel
          </button>
        </div>
      </div>
    </div>
    </Overlay>
  )
}
