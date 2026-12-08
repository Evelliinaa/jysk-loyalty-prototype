import { getLevel } from '../lib/loyalty'
import { CloseIcon } from './Icons'
import { GooseIcon } from './GooseIcon'
import { useSession } from '../lib/session'

/** Shown once after the 8th stamp moves the member up a level. */
export function LevelUpBanner() {
  const { member, dismissLevelUp } = useSession()
  if (!member?.levelUp) return null
  return (
    <div role="status" className="flex items-center gap-3 rounded-card bg-brand-secondary py-2 pl-4 pr-1 text-brand">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-white"><GooseIcon className="h-[18px] w-auto" /></span>
      <p className="flex-1 text-sm font-semibold">Welcome to {getLevel(member.levelUp).name}! Your stamp card starts fresh.</p>
      <button onClick={dismissLevelUp} aria-label="Dismiss" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"><CloseIcon className="h-5 w-5" /></button>
    </div>
  )
}
