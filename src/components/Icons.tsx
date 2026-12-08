// Small outline icon set (24px grid, 2px stroke) used by Reels. Decorative: always next to a text label or aria-label.
type P = { className?: string }
const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }

export const BookmarkIcon = ({ className = 'h-6 w-6', filled = false }: P & { filled?: boolean }) => (
  <svg {...base} className={className} fill={filled ? 'currentColor' : 'none'}><path d="M6 3h12v18l-6-4-6 4z" /></svg>
)
export const BagIcon = ({ className = 'h-6 w-6' }: P) => (
  <svg {...base} className={className}><path d="M5 8h14l-1 13H6z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
)
export const PauseIcon = ({ className = 'h-6 w-6' }: P) => (
  <svg {...base} className={className}><path d="M8 5v14M16 5v14" /></svg>
)
export const PlayIcon = ({ className = 'h-6 w-6' }: P) => (
  <svg {...base} className={className}><path d="M7 4l13 8-13 8z" /></svg>
)
export const ChevronDownIcon = ({ className = 'h-6 w-6' }: P) => (
  <svg {...base} className={className}><path d="M6 9l6 6 6-6" /></svg>
)
export const CloseIcon = ({ className = 'h-6 w-6' }: P) => (
  <svg {...base} className={className}><path d="M6 6l12 12M18 6L6 18" /></svg>
)
export const ChevronRightIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg {...base} className={className}><path d="M9 6l6 6-6 6" /></svg>
)
export const ChevronLeftIcon = ({ className = 'h-6 w-6' }: P) => (
  <svg {...base} className={className}><path d="M15 6l-6 6 6 6" /></svg>
)
export const MinusIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg {...base} className={className}><path d="M5 12h14" /></svg>
)
export const PlusIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg {...base} className={className}><path d="M12 5v14M5 12h14" /></svg>
)
