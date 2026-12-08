import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CloseIcon, MinusIcon, PlusIcon } from '../components/Icons'
import { PRODUCTS } from '../data/reels'
import { receiptTotal, type Receipt } from '../data/receipts'
import { formatKr, getLevel, krToNextStamp } from '../lib/loyalty'
import { applySpend, useSession } from '../lib/session'

/*
  Basket: everything added from Inspiration. Change amounts, remove items and check out (mock: no payment).
  Checking out turns the basket into a receipt under Profile > Receipts and counts the spend towards stamps.
*/
export function Basket() {
  const { member, setBasketQty, checkout } = useSession()
  const [done, setDone] = useState<{ receipt: Receipt; stampsEarned: number; levelUp: 2 | 3 | null } | null>(null)
  if (!member) return null

  if (done) {
    return (
      <div className="px-5 pb-4 pt-6">
        <p className="text-xs font-semibold uppercase text-ink-muted">Order placed</p>
        <h1 className="mt-1 text-3xl text-ink-deep">Thank you, {member.name || 'friend'}</h1>
        <p className="mt-2 text-base text-ink-muted">
          You paid {formatKr(receiptTotal(done.receipt))}{' '}
          {done.stampsEarned > 0
            ? `You earned ${done.stampsEarned} ${done.stampsEarned === 1 ? 'stamp' : 'stamps'}.`
            : `You're ${formatKr(krToNextStamp(getLevel(member.levelId), member.krTowardsNextStamp))} from your next stamp.`}
        </p>
        {done.levelUp && (
          <p className="mt-4 rounded-card bg-brand-secondary px-4 py-3 text-base font-semibold text-brand">Welcome to {getLevel(done.levelUp).name}! Your stamp card starts fresh at the new level.</p>
        )}
        <p className="mt-1 text-xs text-ink-muted">Prototype: no payment was taken.</p>
        <div className="mt-8 space-y-2">
          <Link to="/membership" className="flex min-h-12 w-full items-center justify-center rounded-full bg-brand py-3 text-base font-semibold text-white">See my stamps</Link>
          <Link to="/profile/receipts" className="flex min-h-12 w-full items-center justify-center rounded-full border border-line-control py-3 text-base font-semibold text-ink-deep">View receipt</Link>
        </div>
      </div>
    )
  }

  const ids = [...new Set(member.basket)].filter((id) => PRODUCTS[id])
  const qty = (id: string) => member.basket.filter((x) => x === id).length
  const total = ids.reduce((s, id) => s + PRODUCTS[id].price * qty(id), 0)
  const level = getLevel(member.levelId)
  const preview = applySpend(member, total)
  const stampsFromOrder = preview.stampsEarned

  return (
    <div className="px-5 pb-4 pt-6">
      <h1 className="text-3xl text-ink-deep">Basket</h1>

      {ids.length === 0 ? (
        <div className="mt-6">
          <p className="text-base text-ink-muted">Your basket is empty. Find something you like in Inspiration.</p>
          <Link to="/reels" className="mt-6 flex min-h-12 w-full items-center justify-center rounded-full bg-brand py-3 text-base font-semibold text-white">Go to Inspiration</Link>
        </div>
      ) : (
        <>
          <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
            {ids.map((id) => {
              const p = PRODUCTS[id]
              const n = qty(id)
              return (
                <li key={id} className="flex gap-3 py-4">
                  <img src={p.image} alt="" className="h-20 w-20 shrink-0 rounded-control object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start gap-2">
                      <p className="flex-1 text-sm text-ink-deep">{p.name}</p>
                      <button onClick={() => setBasketQty(id, 0)} aria-label={`Remove ${p.name}`} className="-mr-3 -mt-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-control text-ink-muted active:bg-ink-deep/5">
                        <CloseIcon className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="mt-1 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-line-control" role="group" aria-label={`Quantity of ${p.name}`}>
                        <button onClick={() => setBasketQty(id, n - 1)} aria-label="One less" className="flex h-11 w-11 items-center justify-center text-ink-deep"><MinusIcon /></button>
                        <span className="w-6 text-center text-sm font-semibold text-ink-deep" aria-live="polite">{n}</span>
                        <button onClick={() => setBasketQty(id, n + 1)} aria-label="One more" className="flex h-11 w-11 items-center justify-center text-ink-deep"><PlusIcon /></button>
                      </div>
                      <p className="text-base font-semibold text-ink-deep">{formatKr(p.price * n)}</p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="mt-4 flex items-baseline justify-between">
            <p className="text-base text-ink-deep">Total</p>
            <p className="text-2xl font-semibold text-ink-deep">{formatKr(total)}</p>
          </div>
          <p className="mt-1 text-xs text-ink-muted">
            {stampsFromOrder > 0
              ? `This order earns you ${stampsFromOrder} ${stampsFromOrder === 1 ? 'stamp' : 'stamps'}${preview.member.levelId !== member.levelId ? ` and moves you up to ${getLevel(preview.member.levelId).name}` : ''}.`
              : `Spend ${formatKr(level.krPerStamp - member.krTowardsNextStamp - total)} more for your next stamp.`}
          </p>
          <button
            onClick={() => setDone(checkout())}
            className="mt-6 min-h-12 w-full rounded-full bg-brand py-3 text-base font-semibold text-white transition-opacity duration-150 active:opacity-80"
          >
            Check out
          </button>
          <p className="mt-2 text-center text-xs text-ink-muted">Prototype: no payment is taken. Products and prices are placeholders.</p>
        </>
      )}
    </div>
  )
}
