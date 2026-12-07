import { STAMPS_PER_LEVEL, type Stamp } from '../data/membership'
import { GooseIcon } from './GooseIcon'

/** 8 stamp slots on a light surface; each earned stamp shows the goose in JYSK blue. */
export function StampCard({ stamps }: { stamps: Stamp[] }) {
  const slots = Array.from({ length: STAMPS_PER_LEVEL }, (_, i) => stamps[i])
  return (
    <ol className="grid grid-cols-4 gap-4" aria-label={`${stamps.length} of ${STAMPS_PER_LEVEL} stamps collected`}>
      {slots.map((stamp, i) => (
        <li key={i} className="flex flex-col items-center">
          <div
            className={
              'flex h-14 w-14 items-center justify-center rounded-full ' +
              (stamp ? 'bg-brand text-white' : 'border border-line-strong/50 text-navy-soft')
            }
          >
            {stamp ? <GooseIcon className="h-8 w-8" /> : <span className="text-sm font-semibold">{i + 1}</span>}
          </div>
          <span className="sr-only">{stamp ? `Stamp ${i + 1}: ${stamp.label}` : `Stamp ${i + 1}: not yet earned`}</span>
        </li>
      ))}
    </ol>
  )
}
