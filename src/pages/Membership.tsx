import { LevelUpBanner } from '../components/LevelUpBanner'
import { useEffect, useRef, useState } from 'react'
import { LEVELS, STAMPS_PER_LEVEL } from '../data/membership'
import { useSession } from '../lib/session'
import { formatKr, getLevel, getNextLevel, krToNextLevel, krToNextStamp } from '../lib/loyalty'
import { StampCard } from '../components/StampCard'
import { Barcode } from '../components/Barcode'
import { Overlay } from '../components/Overlay'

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
      <div className="relative space-y-6 px-5 pb-4 pt-6">
      <header>
        <h1 className="text-3xl leading-[1.2] text-ink-deep">Your membership</h1>
      </header>
      <LevelUpBanner />

      {/* Stamp card */}
      <section className="rounded-card border border-white/90 bg-tint p-5 shadow-[0_10px_40px_-12px_rgb(20_20_23/0.14)]" aria-labelledby="stamps-heading">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 id="stamps-heading" className="text-xs font-semibold uppercase text-ink-muted">{level.name}</h2>
          <span className="text-base text-ink-deep">{member.stamps.length} / {STAMPS_PER_LEVEL} stamps</span>
        </div>
        <StampCard stamps={member.stamps} />
        <div className="mt-6 border-t border-hairline pt-4">
          <p className="text-base text-ink-deep">
            Spend <span className="font-semibold">{formatKr(toStamp)}</span> more for your next stamp
          </p>
          <div className="mt-3 h-0.5 overflow-hidden rounded-full bg-ink-deep" role="progressbar" aria-valuenow={stampPct} aria-valuemin={0} aria-valuemax={100} aria-label="Progress to next stamp">
            <div className="h-full bg-brand" style={{ width: `${stampPct}%` }} />
          </div>
          {next && (
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              About {formatKr(toLevel)} in purchases fills this level and unlocks {next.name}.
            </p>
          )}
        </div>
      </section>

      {/* Overview */}
      <section className="grid grid-cols-2 divide-x divide-hairline border-y border-hairline" aria-label="Overview">
        <div className="py-4 pr-4">
          <p className="text-xs text-ink-muted">Saved so far</p>
          <p className="mt-1 text-3xl font-semibold text-ink-deep">{formatKr(member.totalSavedKr)}</p>
        </div>
        <div className="py-4 pl-4">
          <p className="text-xs text-ink-muted">1 stamp at this level</p>
          <p className="mt-1 text-3xl font-semibold text-ink-deep">{formatKr(level.krPerStamp)}</p>
        </div>
      </section>

      {/* Card + wallet */}
      <section className="space-y-2">
        <button ref={openerRef} onClick={() => setShowCard(true)} className="min-h-12 w-full rounded-full bg-brand py-3 text-base font-semibold text-white transition-opacity duration-150 active:opacity-80">
          Show membership card
        </button>
        <button
          onClick={() => { setToast('Added to your wallet (demo)'); setTimeout(() => setToast(null), 2500) }}
          className="min-h-12 w-full rounded-full border border-ink-deep/20 py-3 text-base font-semibold text-ink-deep transition-colors duration-150 active:bg-sand"
        >
          Add to Wallet
        </button>
      </section>

      {/* Levels */}
      <section aria-labelledby="levels-heading">
        <h2 id="levels-heading" className="font-semibold text-xl text-ink-deep">Levels and benefits</h2>
        <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
          {LEVELS.map((l) => (
            <li key={l.id} className="py-4">
              <div className="flex items-baseline justify-between">
                <h3 className="text-base font-semibold text-ink-deep">
                  {l.name}
                  {l.id === level.id && <span className="ml-2 rounded-full bg-brand-secondary px-2 py-0.5 text-xs font-semibold text-brand">You are here</span>}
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
        <Overlay>
        <div role="dialog" aria-modal="true" aria-label="Membership card" className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 p-6 backdrop-blur-sm" onClick={() => setShowCard(false)}>
          <div className="w-full rounded-card bg-surface p-6 text-center" onClick={(e) => e.stopPropagation()}>
            <p className="text-xs font-semibold uppercase text-ink-muted">JYSK+ · {level.name}</p>
            <p className="mt-1 font-semibold text-xl text-ink-deep">{member.name}</p>
            <div className="mt-4"><Barcode value={member.memberNumber} className="h-20 w-full" /></div>
            <button ref={closeRef} onClick={() => setShowCard(false)} className="mt-5 min-h-12 w-full rounded-full bg-brand py-3 text-base font-semibold text-white">Close</button>
          </div>
        </div>
        </Overlay>
      )}

      {toast && (
        <div role="status" className="absolute inset-x-6 bottom-28 z-30 rounded-full bg-ink px-4 py-3 text-center text-sm text-white">{toast}</div>
      )}
    </div>
  )
}
