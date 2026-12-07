import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { JyskPlusLogo } from '../components/JyskPlusLogo'
import { CheckIcon } from '../components/CheckIcon'

type Props = {
  title: string
  intro?: string
  /** 1-based step for new members, shown as a progress bar. */
  step?: number
  totalSteps?: number
  back?: boolean
  children: ReactNode
  footer?: ReactNode
}

export function OnboardingLayout({ title, intro, step, totalSteps = 4, back = true, children, footer }: Props) {
  const navigate = useNavigate()
  return (
    <div className="flex h-full flex-col bg-cream">
      <header className="px-5 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <div className="flex h-11 items-center gap-2">
        {back ? (
          <button onClick={() => navigate(-1)} aria-label="Back" className="-ml-3 flex h-11 w-11 items-center justify-center rounded-control text-ink-deep transition-colors active:bg-ink-deep/10">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ) : null}
        <JyskPlusLogo className="h-5" />
        </div>

      {step && (
        <div className="mt-3 flex gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={totalSteps} aria-valuenow={step} aria-label={`Step ${step} of ${totalSteps}`}>
          {Array.from({ length: totalSteps }, (_, i) => (
            <span key={i} className={'h-1 flex-1 rounded-full ' + (i < step ? 'bg-navy' : 'bg-hairline')} />
          ))}
        </div>
      )}
      </header>

      <main className="flex-1 overflow-y-auto px-5 pb-6 pt-6">
        <h1 className="text-[26px] font-semibold leading-tight text-ink-deep">{title}</h1>
        {intro && <p className="mt-2 text-sm text-ink-muted">{intro}</p>}
        <div className="mt-6">{children}</div>
      </main>

      {footer && <div className="space-y-2 border-t border-hairline bg-cream px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">{footer}</div>}
    </div>
  )
}

export function PrimaryButton({ children, disabled, onClick, type = 'button' }: { children: ReactNode; disabled?: boolean; onClick?: () => void; type?: 'button' | 'submit' }) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className="min-h-12 w-full rounded-control bg-navy py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-opacity duration-150 active:opacity-80 disabled:cursor-not-allowed disabled:bg-line-strong disabled:text-white/80"
    >
      {children}
    </button>
  )
}

export function SecondaryButton({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="min-h-12 w-full rounded-control border border-navy bg-white py-3.5 text-sm font-bold uppercase tracking-wide text-navy transition-colors duration-150 active:bg-navy/10">
      {children}
    </button>
  )
}

/** Pill that toggles on/off, used for interests. */
export function Chip({ label, selected, onToggle }: { label: string; selected: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={
        'inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors duration-150 ' +
        (selected ? 'border-navy bg-navy text-white' : 'border-hairline bg-white text-ink-deep')
      }
    >
      {selected && <CheckIcon />}
      {label}
    </button>
  )
}
