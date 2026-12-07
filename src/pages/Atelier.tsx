import { Link } from 'react-router-dom'
import { CheckIcon } from '../components/CheckIcon'
import { ATELIER } from '../data/home'
import { formatKr } from '../lib/loyalty'
import { useSession } from '../lib/session'

export function Atelier() {
  const { member, toggleReserveMug } = useSession()
  if (!member) return null

  return (
    <div className="pb-4">
      <div className="relative mx-5 mt-2 overflow-hidden rounded-card">
        <img src={ATELIER.image} alt="Hand-thrown stoneware cups on a garden table" className="h-80 w-full object-cover" />
        <Link to="/" className="glass absolute left-3 top-3 inline-flex min-h-11 items-center gap-1 rounded-full px-4 text-sm text-ink-deep">
          <span aria-hidden="true">←</span> Home
        </Link>
      </div>

      <div className="px-5 pt-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">Members only · JYSK Atelier</p>
        <h1 className="mt-1 text-[34px] leading-tight text-ink-deep">{ATELIER.collection}</h1>
        <p className="mt-1 text-sm text-ink-deep">by {ATELIER.artist}, {ATELIER.studio}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">{ATELIER.intro}</p>
      </div>

      <ul className="mx-5 mt-6 divide-y divide-hairline border-y border-hairline">
        {ATELIER.mugs.map((m) => {
          const reserved = member.reservedMugs.includes(m.id)
          return (
            <li key={m.id} className="flex items-center gap-4 py-3">
              <span className="h-10 w-10 shrink-0 rounded-full border border-ink-deep/10" style={{ background: `radial-gradient(circle at 35% 30%, #ffffff66, transparent 60%), ${m.glaze}` }} aria-hidden="true" />
              <div className="flex-1">
                <h2 className="text-sm text-ink-deep">{m.name}</h2>
                <p className="text-sm text-ink-muted">{formatKr(m.price)}</p>
              </div>
              <button
                onClick={() => toggleReserveMug(m.id)}
                aria-pressed={reserved}
                aria-label={`${reserved ? 'Reserved' : 'Reserve'}: ${m.name}`}
                className={
                  'inline-flex min-h-11 min-w-28 items-center justify-center gap-1.5 rounded-full border px-4 text-sm transition-colors duration-150 ' +
                  (reserved ? 'border-navy bg-navy text-white' : 'border-ink-deep/20 bg-white text-ink-deep active:bg-sand')
                }
              >
                {reserved && <CheckIcon />}
                {reserved ? 'Reserved' : 'Reserve'}
              </button>
            </li>
          )
        })}
      </ul>
      <p className="px-5 pt-4 text-xs text-ink-muted">Members can reserve before the public launch. Pick up in store, no payment until then.</p>
    </div>
  )
}
