import { Link } from 'react-router-dom'
import { CheckIcon } from '../components/CheckIcon'
import { MugIllustration } from '../components/MugIllustration'
import { ATELIER } from '../data/home'
import { formatKr } from '../lib/loyalty'
import { useSession } from '../lib/session'

export function Atelier() {
  const { member, toggleReserveMug } = useSession()
  if (!member) return null

  return (
    <div className="pb-8">
      <div className="bg-sand px-5 pb-5 pt-4">
        <Link to="/" className="-ml-3 inline-flex min-h-11 items-center px-3 text-sm font-semibold text-navy">
          <span aria-hidden="true" className="mr-1">←</span> Home
        </Link>
        <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-navy">Members only · JYSK Atelier</p>
        <h1 className="mt-1 text-[26px] font-semibold leading-tight text-ink-deep">{ATELIER.collection}</h1>
        <p className="mt-1 text-sm font-semibold text-ink-deep">by {ATELIER.artist}, {ATELIER.studio}</p>
        <p className="mt-3 text-sm text-ink-deep">{ATELIER.intro}</p>
      </div>

      <ul className="grid grid-cols-2 gap-3 px-5 pt-5">
        {ATELIER.mugs.map((m) => {
          const reserved = member.reservedMugs.includes(m.id)
          return (
            <li key={m.id} className="flex flex-col rounded-card border border-hairline bg-white p-3">
              <div className="flex aspect-square items-center justify-center rounded-control bg-cream">
                <MugIllustration glaze={m.glaze} className="h-4/5 w-4/5" />
              </div>
              <h2 className="mt-2 text-sm font-semibold text-ink-deep">{m.name}</h2>
              <p className="text-sm text-ink-deep">{formatKr(m.price)}</p>
              <button
                onClick={() => toggleReserveMug(m.id)}
                aria-pressed={reserved}
                className={
                  'mt-3 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-control border text-sm font-semibold transition-colors duration-150 ' +
                  (reserved ? 'border-navy bg-navy text-white' : 'border-navy bg-white text-navy active:bg-navy/10')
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
