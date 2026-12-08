import type { ReactNode } from 'react'

/** Full screen on phones; a phone-sized frame on larger screens. */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full items-center justify-center sm:p-6">
      <div id="app-frame" className="relative flex h-full w-full flex-col overflow-hidden bg-surface sm:h-[min(844px,calc(100dvh-3rem))] sm:w-[390px] sm:rounded-[40px] sm:border-8 sm:border-ink sm:shadow-2xl">
        {children}
      </div>
    </div>
  )
}
