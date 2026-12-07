import { useEffect, useRef, useState } from 'react'
import { LEVELS, STAMPS_PER_LEVEL } from '../data/membership'
import { useSession } from '../lib/session'
import { formatKr, getLevel, getNextLevel, krToNextLevel, krToNextStamp } from '../lib/loyalty'
import { StampCard } from '../components/StampCard'
import { Barcode } from '../components/Barcode'

export function Membership() {
  const member = useSession().member!
  const level = getLevel(member.levelId)
  const next = getNextLevel(member.levelId)
  const [showCard, setShowCard] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLButtonElement>(null)

  // Dialog: focus the close button on open, close on Escape, return focus to the opener.
  useEffect(() => {
    if (!showCard) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setShowCard(false)
    window.addEventListener('keydown', onKey)
    const opener = openerRef.current
    return () => { window.removeEventListener('keydown', onKey); opener?.focus() }
  }, [showCard])

  const toStamp = krToNextStamp(level, member.krTowardsNextStamp)
  const toLevel = krToNextLevel(level, member.stamps.length, member.krTowardsNextStamp)
  const stampPct = Math.round((member.krTowardsNextStamp / level.krPerStamp) * 100)

  return (
    <div className="relative">
      <div className="glow pointer-events-none absolute inset-x-0 -top-24 h-[26rem]" aria-hidden="true" />
      <div className="relative space-y-6 px-5 pb-4 pt-4">
      <header>
        <p className="text-sm text-ink-muted">Hi {member.name}</p>
        <h1 className="text-[34px] leading-tight text-ink-deep">Your membership</h1>
      </header>

      {/* Stamp card */}
      <section className="glass rounded-card p-5" aria-labelledby="stamps-heading">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 id="stamps-heading" className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">{level.name}</h2>
          <span className="text-sm text-ink-deep">{member.stamps.length} / {STAMPS_PER_LEVEL} stamps</span>
        </div>
        <StampCard stamps={member.stamps} />
        <div className="mt-6 border-t border-ink-deep/10 pt-4">
          <p className="text-sm text-ink-deep">
            Spend <span className="font-medium">{formatKr(toStamp)}</span> more for your next stamp
          </p>
          <div className="mt-3 h-0.5 overflow-hidden rounded-full bg-ink-deep/10" role="progressbar" aria-valuenow={stampPct} aria-valuemin={0} aria-valuemax={100} aria-label="Progress to next stamp">
            <div className="h-full bg-brand" style={{ width: `${stampPct}%` }} />
          </div>
          {next && (
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              About {formatKr(toLevel)} in purchases fills this level and unlocks {next.name}. Quizzes, reviews and challenges can earn stamps too.
            </p>
          )}
        </div>
      </section>

      {/* Overview */}
      <section className="grid grid-cols-2 divide-x divide-hairline border-y border-hairline" aria-label="Overview">
        <div className="py-4 pr-4">
          <p className="text-xs text-ink-muted">Saved so far</p>
          <p className="mt-1 text-3xl font-light tracking-tight text-ink-deep">{formatKr(member.totalSavedKr)}</p>
        </div>
        <div className="py-4 pl-4">
          <p className="text-xs text-ink-muted">1 stamp at this level</p>
          <p className="mt-1 text-3xl font-light tracking-tight text-ink-deep">{formatKr(level.krPerStamp)}</p>
        </div>
      </section>

      {/* Card + wallet */}
      <section className="space-y-2">
        <button ref={openerRef} onClick={() => setShowCard(true)} className="min-h-12 w-full rounded-full bg-navy py-3 text-sm font-medium text-white transition-opacity duration-150 active:opacity-80">
          Show membership card
        </button>
        <button
          onClick={() => { setToast('Added to your wallet (demo)'); setTimeout(() => setToast(null), 2500) }}
          className="min-h-12 w-full rounded-full border border-ink-deep/20 py-3 text-sm font-medium text-ink-deep transition-colors duration-150 active:bg-sand"
        >
          Add to Wallet
        </button>
      </section>

      {/* Levels */}
      <section aria-labelledby="levels-heading">
        <h2 id="levels-heading" className="font-display text-2xl text-ink-deep">Levels and benefits</h2>
        <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
          {LEVELS.map((l) => (
            <li key={l.id} className="py-4">
              <div className="flex items-baseline justify-between">
                <h3 className="text-base font-medium text-ink-deep">
                  {l.name}
                  {l.id === level.id && <span className="ml-2 rounded-full bg-brand-secondary px-2 py-0.5 text-xs font-medium text-brand">You are here</span>}
                </h3>
                <span className="text-xs text-ink-muted">{formatKr(l.krPerStamp)} per stamp</span>
              </div>
              <ul className="mt-2 space-y-1 text-sm text-ink-muted">
                {l.benefits.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-ink-muted">Collect {STAMPS_PER_LEVEL} stamps to move up a level. Benefits are applied automatically at checkout.</p>
      </section>
      </div>

      {showCard && (
        <div role="dialog" aria-modal="true" aria-label="Membership card" className="absolute inset-0 z-30 flex items-center justify-center bg-black/40 p-6 backdrop-blur-sm" onClick={() => setShowCard(false)}>
          <div className="w-full rounded-card bg-surface p-6 text-center" onClick={(e) => e.stopPropagation()}>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">JYSK+ · {level.name}</p>
            <p className="mt-1 font-display text-2xl text-ink-deep">{member.name}</p>
            <div className="mt-4"><Barcode value={member.memberNumber} className="h-20 w-full" /></div>
            <button ref={closeRef} onClick={() => setShowCard(false)} className="mt-5 min-h-12 w-full rounded-full bg-navy py-3 text-sm font-medium text-white">Close</button>
          </div>
        </div>
      )}

      {toast && (
        <div role="status" className="absolute inset-x-6 bottom-28 z-30 rounded-full bg-ink px-4 py-3 text-center text-sm text-white">{toast}</div>
      )}
    </div>
  )
}
