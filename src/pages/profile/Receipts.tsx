import { useState } from 'react'
import { ChevronDownIcon } from '../../components/Icons'
import { GooseIcon } from '../../components/GooseIcon'
import { receiptTotal } from '../../data/receipts'
import { formatKr } from '../../lib/loyalty'
import { useSession } from '../../lib/session'
import { SubPage } from './SubPage'

const date = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

/** Receipt history as an accordion: one line per purchase, tap to see the items. */
export function Receipts() {
  const { member } = useSession()
  const [open, setOpen] = useState<string | null>(null)
  if (!member) return null

  return (
    <SubPage title="Receipts">
      {member.receipts.length === 0 ? (
        <div className="mt-10 text-center">
          <p className="text-base font-semibold text-ink-deep">No receipts yet</p>
          <p className="mx-auto mt-1 max-w-64 text-sm text-ink-muted">Show your member card when you pay, in store or online, and your receipts appear here.</p>
        </div>
      ) : (
        <ul className="mt-2 divide-y divide-hairline border-y border-hairline">
          {member.receipts.map((r) => {
            const isOpen = open === r.id
            return (
              <li key={r.id}>
                <h2>
                  <button
                    aria-expanded={isOpen}
                    aria-controls={`rc-${r.id}`}
                    onClick={() => setOpen(isOpen ? null : r.id)}
                    className="flex min-h-16 w-full items-center gap-3 py-2 text-left text-ink-deep"
                  >
                    <span className="flex-1">
                      <span className="block text-base">{date(r.date)}</span>
                      <span className="block text-sm text-ink-muted">{r.store}</span>
                    </span>
                    <span className="text-base font-semibold">{formatKr(receiptTotal(r))}</span>
                    <ChevronDownIcon className={'h-5 w-5 text-ink-muted transition-transform duration-200 motion-reduce:transition-none ' + (isOpen ? 'rotate-180' : '')} />
                  </button>
                </h2>
                <div id={`rc-${r.id}`} hidden={!isOpen} className="pb-4">
                  <ul className="space-y-1 text-sm text-ink-deep">
                    {r.items.map((x) => (
                      <li key={x.name} className="flex justify-between gap-4">
                        <span>{x.qty > 1 ? `${x.qty} × ` : ''}{x.name}</span>
                        <span>{formatKr(x.qty * x.price)}</span>
                      </li>
                    ))}
                  </ul>
                  {r.stampsEarned > 0 && (
                    <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-navy">
                      <GooseIcon className="h-5 w-5" /> {r.stampsEarned} stamp earned
                    </p>
                  )}
                  <p className="mt-2 text-xs text-ink-muted">Receipt {r.id.toUpperCase()}</p>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </SubPage>
  )
}
