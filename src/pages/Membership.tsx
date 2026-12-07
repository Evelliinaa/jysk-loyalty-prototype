import { useEffect, useRef, useState } from 'react'
import { LEVELS, STAMPS_PER_LEVEL } from '../data/membership'
import { useSession } from '../lib/session'
import { formatKr, getLevel, getNextLevel, krToNextLevel, krToNextStamp } from '../lib/loyalty'
import { StampCard } from '../components/StampCard'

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
    <div className="space-y-5 p-5">
      <header>
        <p className="text-sm text-ink-soft">Hi {member.name}</p>
        <h1 className="text-2xl font-semibold leading-tight text-ink">Your membership</h1>
      </header>

      {/* Stamp card */}
      <section className="rounded-card bg-brand p-5 text-white" aria-labelledby="stamps-heading">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 id="stamps-heading" className="text-lg font-semibold">{level.name}</h2>
          <span className="text-sm">{member.stamps.length} / {STAMPS_PER_LEVEL} stamps</span>
        </div>
        <StampCard stamps={member.stamps} />
        <div className="mt-5">
          <p className="text-sm">
            Spend <strong>{formatKr(toStamp)}</strong> more for your next stamp
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/25" role="progressbar" aria-valuenow={stampPct} aria-valuemin={0} aria-valuemax={100} aria-label="Progress to next stamp">
            <div className="h-full bg-white" style={{ width: `${stampPct}%` }} />
          </div>
          {next && (
            <p className="mt-3 text-xs text-white/80">
              About {formatKr(toLevel)} in purchases fills this level and unlocks {next.name}. Quizzes, reviews and challenges can earn stamps too.
            </p>
          )}
        </div>
      </section>

      {/* Overview */}
      <section className="grid grid-cols-2 gap-3" aria-label="Overview">
        <div className="rounded-card bg-brand-secondary p-4">
          <p className="text-xs text-ink-deep">Saved so far</p>
          <p className="text-xl font-bold text-brand">{formatKr(member.totalSavedKr)}</p>
        </div>
        <div className="rounded-card bg-brand-secondary p-4">
          <p className="text-xs text-ink-deep">1 stamp at this level</p>
          <p className="text-xl font-bold text-brand">{formatKr(level.krPerStamp)}</p>
        </div>
      </section>

      {/* Card + wallet */}
      <section className="space-y-2">
        <button ref={openerRef} onClick={() => setShowCard(true)} className="min-h-12 w-full rounded-control transition-opacity duration-150 active:opacity-80 bg-brand py-3 text-sm font-bold uppercase tracking-wide text-white">
          Show membership card
        </button>
        <button
          onClick={() => { setToast('Added to your wallet (demo)'); setTimeout(() => setToast(null), 2500) }}
          className="min-h-12 w-full rounded-control border border-brand transition-colors duration-150 active:bg-brand/10 py-3 text-sm font-bold uppercase tracking-wide text-brand"
        >
          Add to Wallet
        </button>
      </section>

      {/* Levels */}
      <section aria-labelledby="levels-heading">
        <h2 id="levels-heading" className="mb-3 text-lg font-semibold">Levels and benefits</h2>
        <ul className="space-y-3">
          {LEVELS.map((l) => (
            <li key={l.id} className={'rounded-card border p-4 ' + (l.id === level.id ? 'border-brand bg-brand-secondary' : 'border-line')}>
              <div className="flex items-baseline justify-between">
                <h3 className="font-semibold">{l.name}{l.id === level.id && <span className="ml-2 text-xs text-brand">You are here</span>}</h3>
                <span className="text-xs text-ink-deep">{formatKr(l.krPerStamp)} per stamp</span>
              </div>
              <ul className="mt-2 list-disc pl-5 text-sm text-ink-deep">
                {l.benefits.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-ink-soft">Collect {STAMPS_PER_LEVEL} stamps to move up a level. Benefits are applied automatically at checkout.</p>
      </section>

      {showCard && (
        <div role="dialog" aria-modal="true" aria-label="Membership card" className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 p-6" onClick={() => setShowCard(false)}>
          <div className="w-full rounded-card bg-surface p-6 text-center" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm font-semibold text-brand">JYSK Member · {level.name}</p>
            <p className="mt-1 text-lg font-bold">{member.name}</p>
            <div className="mx-auto mt-4 flex h-20 items-stretch justify-center gap-[2px]" aria-hidden="true">
              {member.memberNumber.replace(/\s/g, '').split('').flatMap((d, i) => [
                <span key={i + 'a'} className="bg-ink" style={{ width: (Number(d) % 3) + 1 }} />,
                <span key={i + 'b'} style={{ width: ((Number(d) + 1) % 2) + 1 }} />,
              ])}
            </div>
            <p className="mt-2 font-mono tracking-widest">{member.memberNumber}</p>
            <button ref={closeRef} onClick={() => setShowCard(false)} className="mt-5 min-h-12 w-full rounded-control bg-brand py-3 text-sm font-bold uppercase tracking-wide text-white">Close</button>
          </div>
        </div>
      )}

      {toast && (
        <div role="status" className="absolute inset-x-6 bottom-24 z-20 rounded-control bg-ink px-4 py-3 text-center text-sm text-white">{toast}</div>
      )}
    </div>
  )
}
