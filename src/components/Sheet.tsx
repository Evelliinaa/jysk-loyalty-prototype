import { useEffect, useRef, type ReactNode } from 'react'
import { CloseIcon } from './Icons'
import { Overlay } from './Overlay'

/** Bottom sheet dialog: focus moves in, Escape or the scrim closes it, focus returns to the opener. */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); opener?.focus() }
  }, [onClose])

  return (
    <Overlay>
    <div className="absolute inset-0 z-50 flex items-end overscroll-contain bg-black/50" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85%] w-full overflow-y-auto overscroll-contain rounded-t-[28px] bg-white px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-ink-deep">{title}</h2>
          <button ref={closeRef} onClick={onClose} aria-label="Close" className="-mr-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-control text-ink-deep active:bg-ink-deep/10">
            <CloseIcon />
          </button>
        </div>
        {children}
      </div>
    </div>
    </Overlay>
  )
}
