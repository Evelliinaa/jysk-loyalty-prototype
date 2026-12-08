import { getLevel } from '../lib/loyalty'
import type { Level } from '../data/membership'

/** Level name with its colour dot (Basic silver, Plus blue, Gold gold). */
export function LevelBadge({ id, className = 'text-xs text-ink-muted' }: { id: Level['id']; className?: string }) {
  const l = getLevel(id)
  return (
    <span className={'inline-flex items-center gap-1.5 ' + className}>
      <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: l.color }} aria-hidden="true" />
      {l.name}
    </span>
  )
}
