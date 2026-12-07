import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeftIcon } from '../../components/Icons'

/** Familiar sub-page pattern: back chevron left, centred title, content below. */
export function SubPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="px-5 pb-8">
      <div className="relative flex min-h-14 items-center justify-center">
        <Link to="/profile" aria-label="Back to Profile" className="absolute left-0 -ml-3 flex h-11 w-11 items-center justify-center rounded-control text-ink-deep active:bg-ink-deep/10">
          <ChevronLeftIcon />
        </Link>
        <h1 className="text-xl font-semibold text-ink-deep">{title}</h1>
      </div>
      {children}
    </div>
  )
}
