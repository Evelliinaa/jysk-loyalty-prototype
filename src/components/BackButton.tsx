import { ChevronLeftIcon } from './Icons'

/** "<" back arrow, top left. 44px tap area; the icon lines up with the page's left edge. */
export function BackButton({ onClick, label = 'Back' }: { onClick: () => void; label?: string }) {
  return (
    <button onClick={onClick} aria-label={label} className="-ml-3 flex h-11 w-11 items-center justify-center rounded-full text-ink-deep active:bg-ink-deep/5">
      <ChevronLeftIcon className="h-6 w-6" />
    </button>
  )
}
