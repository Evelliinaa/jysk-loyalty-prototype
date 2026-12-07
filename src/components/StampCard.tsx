import { STAMPS_PER_LEVEL, type Stamp } from '../data/membership'
import { GooseIcon } from './GooseIcon'

/** 8 small stamp slots in one row; each earned stamp shows the goose in JYSK blue. */
export function StampCard({ stamps }: { stamps: Stamp[] }) {
  const slots = Array.from({ length: STAMPS_PER_LEVEL }, (_, i) => stamps[i])
  return (
    <ol className="flex justify-between" aria-label={`${stamps.length} of ${STAMPS_PER_LEVEL} stamps collected`}>
      {slots.map((stamp, i) => (
        <li key={i} className="flex flex-col items-center">
          <div
            className={
              'flex h-8 w-8 items-center justify-center rounded-full text-xs ' +
              (stamp ? 'bg-brand text-white' : 'border border-line-control text-navy-soft')
            }
          >
            {stamp ? <GooseIcon className="h-[18px] w-auto" /> : <span aria-hidden="true">{i + 1}</span>}
          </div>
          <span className="sr-only">{stamp ? `Stamp ${i + 1}: ${stamp.label}` : `Stamp ${i + 1}: not yet earned`}</span>
        </li>
      ))}
    </ol>
  )
}
