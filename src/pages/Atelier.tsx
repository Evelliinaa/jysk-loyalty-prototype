import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckIcon } from '../components/CheckIcon'
import { ChevronRightIcon } from '../components/Icons'
import { Sheet } from '../components/Sheet'
import { ATELIER, type AtelierProduct } from '../data/home'
import { formatKr } from '../lib/loyalty'
import { useSession } from '../lib/session'

function ProductImage({ p, className }: { p: AtelierProduct; className: string }) {
  return p.image ? (
    <img src={p.image} alt="" className={className + ' object-cover'} />
  ) : (
    <div className={className + ' flex items-center justify-center bg-sand text-center text-[11px] leading-tight text-ink-muted'}>Photo<br />coming</div>
  )
}

export function Atelier() {
  const { member, toggleReserveMug } = useSession()
  const [open, setOpen] = useState<AtelierProduct | null>(null)
  if (!member) return null
  const isReserved = (id: string) => member.reservedMugs.includes(id)

  return (
    <div className="pb-4">
      <div className="relative mx-5 mt-2 overflow-hidden rounded-card">
        <img src={ATELIER.image} alt="Porcelain bowls with soft blue glaze by Ninna Gøtzsche" className="h-72 w-full object-cover" />
        <Link to="/" className="glass absolute left-3 top-3 inline-flex min-h-11 items-center gap-1 rounded-full px-4 text-sm text-ink-deep">
          <span aria-hidden="true">←</span> Home
        </Link>
      </div>

      <div className="px-5 pt-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">Members only · JYSK Atelier</p>
        <h1 className="mt-1 text-[34px] leading-tight text-ink-deep">{ATELIER.artist}</h1>
        <p className="mt-2 text-base leading-relaxed text-ink-deep">{ATELIER.tagline}</p>
      </div>

      {/* The collection: one row per piece, tap for details and Reserve */}
      <section aria-labelledby="collection-heading" className="px-5 pt-8">
        <h2 id="collection-heading" className="font-display text-2xl text-ink-deep">The collection</h2>
        <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
          {ATELIER.products.map((p) => (
            <li key={p.id}>
              <button onClick={() => setOpen(p)} className="flex w-full items-center gap-4 py-3 text-left transition-colors duration-150 active:bg-sand">
                <ProductImage p={p} className="h-20 w-20 shrink-0 rounded-[14px]" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-ink-deep">{p.name}</span>
                  <span className="mt-0.5 block text-sm text-ink-muted">{formatKr(p.price)}</span>
                  {isReserved(p.id) && (
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-brand"><CheckIcon /> Reserved</span>
                  )}
                </span>
                <ChevronRightIcon className="h-5 w-5 shrink-0 text-ink-muted" />
              </button>
            </li>
          ))}
        </ul>
        <p className="pt-3 text-xs text-ink-muted">Limited edition. Members can reserve before the public launch and pick up in store, with no payment until then.</p>
      </section>

      {/* Meet the artist */}
      <section aria-labelledby="artist-heading" className="px-5 pt-10">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">Meet the artist</p>
        <h2 id="artist-heading" className="mt-1 font-display text-2xl text-ink-deep">{ATELIER.artist}</h2>
        <img src={ATELIER.portrait} alt={`${ATELIER.artist} in her ceramics workshop`} className="mt-4 aspect-[4/3] w-full rounded-card object-cover" />
        <p className="mt-2 text-xs text-ink-muted">{ATELIER.studio}</p>
        <p className="mt-4 text-sm leading-relaxed text-ink-deep">{ATELIER.story}</p>
      </section>

      {open && (
        <Sheet title={open.name} onClose={() => setOpen(null)}>
          <ProductImage p={open} className="mt-2 aspect-square w-full rounded-card" />
          <p className="mt-4 text-3xl font-light tracking-tight text-ink-deep">{formatKr(open.price)}</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{open.description}</p>
          <button
            onClick={() => toggleReserveMug(open.id)}
            aria-pressed={isReserved(open.id)}
            className={
              'mt-5 inline-flex min-h-12 w-full items-center justify-center gap-1.5 rounded-full text-sm font-medium transition-opacity duration-150 active:opacity-80 ' +
              (isReserved(open.id) ? 'border border-ink-deep/20 bg-white text-ink-deep' : 'bg-navy text-white')
            }
          >
            {isReserved(open.id) && <CheckIcon />}
            {isReserved(open.id) ? 'Reserved' : 'Reserve'}
          </button>
        </Sheet>
      )}
    </div>
  )
}
