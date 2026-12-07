import { Link } from 'react-router-dom'
import { STAMPS_PER_LEVEL } from '../data/membership'
import type { Member } from '../lib/session'
import { Barcode } from './Barcode'
import { GooseIcon } from './GooseIcon'

/** Digital member card: stamps at a glance and a scannable barcode for the till. */
export function MemberCard({ member }: { member: Member }) {
  const count = member.stamps.length
  return (
    <section aria-labelledby="card-heading" className="rounded-card bg-navy p-4 text-white">
      <div className="flex items-baseline justify-between">
        <h2 id="card-heading" className="text-xs font-semibold uppercase tracking-widest text-white/85">Your member card</h2>
        <Link to="/membership" className="-my-3 -mr-2 flex min-h-11 items-center px-2 text-sm font-semibold underline underline-offset-2">
          Benefits
        </Link>
      </div>
      <p className="mt-1 text-sm">{count} of {STAMPS_PER_LEVEL} stamps · Level {member.levelId}</p>
      <ol className="mt-3 flex justify-between" aria-label={`${count} of ${STAMPS_PER_LEVEL} stamps collected`}>
        {Array.from({ length: STAMPS_PER_LEVEL }, (_, i) => (
          <li
            key={i}
            className={
              'flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ' +
              (i < count ? 'bg-white text-navy' : 'bg-navy-soft text-white')
            }
          >
            {i < count ? <GooseIcon className="h-5 w-auto" /> : <span aria-hidden="true">{i + 1}</span>}
            <span className="sr-only">{i < count ? `Stamp ${i + 1} earned` : `Stamp ${i + 1} not yet earned`}</span>
          </li>
        ))}
      </ol>
      <div className="mt-4 rounded-control bg-white px-4 pb-2 pt-3 text-ink">
        <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-navy">Scan in store</p>
        <Barcode value={member.memberNumber} className="mt-1 h-14 w-full" />
      </div>
    </section>
  )
}
