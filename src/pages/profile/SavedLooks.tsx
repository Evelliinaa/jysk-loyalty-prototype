import { Link } from 'react-router-dom'
import { BookmarkIcon } from '../../components/Icons'
import { REELS } from '../../data/reels'
import { formatKr } from '../../lib/loyalty'
import { useSession } from '../../lib/session'
import { SubPage } from './SubPage'

export function SavedLooks() {
  const { member, toggleSaveLook } = useSession()
  if (!member) return null
  const looks = REELS.filter((r) => member.savedLooks.includes(r.id))

  return (
    <SubPage title="Saved looks">
      {looks.length === 0 ? (
        <div className="mt-10 text-center">
          <p className="text-base font-semibold text-ink-deep">No saved looks yet</p>
          <p className="mt-1 text-sm text-ink-muted">Tap Save look on a reel to keep it here.</p>
          <Link to="/reels" className="mt-6 inline-flex min-h-12 items-center rounded-control bg-navy px-6 text-sm font-bold uppercase tracking-wide text-white">
            Watch reels
          </Link>
        </div>
      ) : (
        <ul className="mt-2 grid grid-cols-2 gap-3">
          {looks.map((r) => (
            <li key={r.id} className="relative">
              <Link to={`/reels?look=${r.id}`} className="block overflow-hidden rounded-card bg-white">
                <img src={r.poster} alt="" className="aspect-[3/4] w-full object-cover" />
                <span className="block px-3 pt-2 text-sm font-semibold leading-tight text-ink-deep">{r.title}</span>
                <span className="block px-3 pb-3 text-xs text-ink-muted">
                  {r.products.length} items · {formatKr(r.products.reduce((s, x) => s + x.price, 0))}
                </span>
              </Link>
              <button
                onClick={() => toggleSaveLook(r.id)}
                aria-label={`Remove ${r.title} from saved looks`}
                className="absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-full text-white drop-shadow"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40"><BookmarkIcon filled className="h-5 w-5" /></span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </SubPage>
  )
}
