import { Link } from 'react-router-dom'
import { STAMPS_PER_LEVEL } from '../data/membership'
import type { Member } from '../lib/session'
import { Barcode } from './Barcode'
import { GooseIcon } from './GooseIcon'

const pad = (n: number) => String(n).padStart(2, '0')

/** Digital member card on glass: stamps at a glance and a scannable barcode for the till. */
export function MemberCard({ member }: { member: Member }) {
  const count = member.stamps.length
  return (
    <section aria-labelledby="card-heading" className="glass rounded-card p-5">
      <div className="flex items-center justify-between">
        <h2 id="card-heading" className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">Member card</h2>
        <Link to="/membership" className="-my-3 -mr-2 flex min-h-11 items-center gap-1 px-2 text-sm text-ink-deep">
          Benefits <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="mt-3 flex items-end gap-3">
        <p className="text-5xl font-light leading-none tracking-tight text-ink-deep" aria-hidden="true">{pad(count)}</p>
        <p className="text-5xl font-light leading-none tracking-tight text-ink-muted/50" aria-hidden="true">/{pad(STAMPS_PER_LEVEL)}</p>
        <p className="pb-1 text-xs leading-tight text-ink-muted">Stamps<br />Level {member.levelId}</p>
      </div>

      <ol className="mt-5 flex justify-between" aria-label={`${count} of ${STAMPS_PER_LEVEL} stamps collected, level ${member.levelId}`}>
        {Array.from({ length: STAMPS_PER_LEVEL }, (_, i) => (
          <li
            key={i}
            className={
              'flex h-8 w-8 items-center justify-center rounded-full text-[11px] ' +
              (i < count ? 'bg-brand text-white' : 'border border-line-strong/50 text-navy-soft')
            }
          >
            {i < count ? <GooseIcon className="h-[18px] w-auto" /> : <span aria-hidden="true">{i + 1}</span>}
            <span className="sr-only">{i < count ? `Stamp ${i + 1} earned` : `Stamp ${i + 1} not yet earned`}</span>
          </li>
        ))}
      </ol>

      <div className="mt-5 border-t border-ink-deep/10 pt-4">
        <Barcode value={member.memberNumber} className="h-12 w-full" />
        <p className="mt-1 text-center text-[10px] uppercase tracking-[0.2em] text-ink-muted">Scan in store</p>
      </div>
    </section>
  )
}
