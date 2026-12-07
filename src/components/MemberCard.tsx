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
        <h2 id="card-heading" className="text-xs font-semibold uppercase text-ink-muted">Member card</h2>
        <p className="text-xs text-ink-muted">Level {member.levelId}</p>
      </div>

      <div className="mt-5 flex items-end gap-3">
        <p className="text-3xl font-semibold leading-[1.2] text-ink-deep" aria-hidden="true">{pad(count)}</p>
        <p className="text-3xl font-semibold leading-[1.2] text-ink-muted/50" aria-hidden="true">/{pad(STAMPS_PER_LEVEL)}</p>
        <p className="pb-1 text-xs leading-[1.2] text-ink-muted">Stamps<br />Level {member.levelId}</p>
      </div>

      <ol className="mt-5 flex justify-between" aria-label={`${count} of ${STAMPS_PER_LEVEL} stamps collected, level ${member.levelId}`}>
        {Array.from({ length: STAMPS_PER_LEVEL }, (_, i) => (
          <li
            key={i}
            className={
              'flex h-8 w-8 items-center justify-center rounded-full text-xs ' +
              (i < count ? 'bg-brand text-white' : 'border border-line-control text-navy-soft')
            }
          >
            {i < count ? <GooseIcon className="h-[18px] w-auto" /> : <span aria-hidden="true">{i + 1}</span>}
            <span className="sr-only">{i < count ? `Stamp ${i + 1} earned` : `Stamp ${i + 1} not yet earned`}</span>
          </li>
        ))}
      </ol>

      <div className="mt-5 border-t border-hairline pt-4">
        <Barcode value={member.memberNumber} className="h-12 w-full" showDigits={false} />
        <p className="mt-1 text-center text-[10px] font-semibold uppercase text-ink-muted">Scan in store</p>
      </div>
    </section>
  )
}
