import { Link } from 'react-router-dom'
import { ATELIER } from '../../data/home'
import { formatKr } from '../../lib/loyalty'
import { useSession } from '../../lib/session'
import { SubPage } from './SubPage'

/** JYSK Atelier pieces the member has reserved: pick up in store, pay then. */
export function Reserved() {
  const { member, toggleReserveMug } = useSession()
  if (!member) return null
  const items = ATELIER.products.filter((p) => member.reservedMugs.includes(p.id))

  return (
    <SubPage title="Reserved pieces">
      {items.length === 0 ? (
        <div className="mt-10 text-center">
          <p className="text-base font-semibold text-ink-deep">Nothing reserved yet</p>
          <p className="mt-1 text-sm text-ink-muted">Reserve a piece from the JYSK Atelier collection to see it here.</p>
          <Link to="/atelier" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-brand px-6 text-base font-semibold text-white">
            See the collection
          </Link>
        </div>
      ) : (
        <>
          <p className="text-sm text-ink-muted">Pick up in store before the public launch. You pay when you collect.</p>
          <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
            {items.map((p) => (
              <li key={p.id} className="flex items-center gap-4 py-3">
                {p.image
                  ? <img src={p.image} alt="" className="h-20 w-20 shrink-0 rounded-[14px] object-cover" />
                  : <div className="h-20 w-20 shrink-0 rounded-[14px] bg-sand" />}
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-ink-deep">{p.name}</p>
                  <p className="text-sm text-ink-muted">{formatKr(p.price)}</p>
                  <button onClick={() => toggleReserveMug(p.id)} className="-ml-1 min-h-11 px-1 text-sm font-semibold text-brand">Cancel reservation</button>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-ink-muted">{ATELIER.artist} · JYSK Atelier, members-only limited edition.</p>
        </>
      )}
    </SubPage>
  )
}
