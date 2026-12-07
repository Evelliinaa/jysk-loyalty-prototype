import { STAMPS_PER_LEVEL, type Stamp } from '../data/membership'
import { GooseIcon } from './GooseIcon'

/** 8 stamp slots; each earned stamp shows the goose icon. */
export function StampCard({ stamps }: { stamps: Stamp[] }) {
  const slots = Array.from({ length: STAMPS_PER_LEVEL }, (_, i) => stamps[i])
  return (
    <ol className="grid grid-cols-4 gap-3" aria-label={`${stamps.length} of ${STAMPS_PER_LEVEL} stamps collected`}>
      {slots.map((stamp, i) => (
        <li key={i} className="flex flex-col items-center gap-1">
          <div
            className={
              'flex h-14 w-14 items-center justify-center rounded-full border-2 ' +
              (stamp
                ? 'border-white bg-white text-brand'
                : 'border-dashed border-white/60 text-white/75')
            }
          >
            {stamp ? <GooseIcon className="h-9 w-9" /> : <span className="text-sm font-semibold">{i + 1}</span>}
          </div>
          <span className="sr-only">{stamp ? `Stamp ${i + 1}: ${stamp.label}` : `Stamp ${i + 1}: not yet earned`}</span>
        </li>
      ))}
    </ol>
  )
}
