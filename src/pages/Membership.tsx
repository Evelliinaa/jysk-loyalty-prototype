import { LevelBadge } from '../components/LevelBadge'
import { CheckIcon } from '../components/CheckIcon'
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
          <h2 id="stamps-heading"><LevelBadge id={level.id} className="text-xs font-semibold uppercase text-ink-muted" /></h2>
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
        {/* One card per level: colour dot + name, price per stamp, then benefits with ticks. Your level is tinted. */}
        <ul className="mt-4 space-y-3">
          {LEVELS.map((l) => {
            const current = l.id === level.id
            return (
              <li key={l.id} className={'rounded-card border p-4 ' + (current ? 'border-brand/30 bg-tint' : 'border-hairline bg-white')}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="flex items-center gap-2 text-lg font-semibold text-ink-deep">
                    <span className="h-3.5 w-3.5 shrink-0 rounded-full" style={{ background: l.color }} aria-hidden="true" />
                    {l.name}
                  </h3>
                  {current && <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-brand">You are here</span>}
                </div>
                <p className="mt-1 text-sm text-ink-muted">{formatKr(l.krPerStamp)} per stamp</p>
                <ul className="mt-3 space-y-2">
                  {l.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-ink-deep">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      {b}
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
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
