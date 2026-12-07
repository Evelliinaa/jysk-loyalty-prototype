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
    <div className="relative flex h-full flex-col bg-cream">
      <div className="glow pointer-events-none absolute inset-x-0 top-0 h-80 opacity-70" aria-hidden="true" />
      <header className="relative px-5 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <div className="flex h-11 items-center gap-2">
        {back ? (
          <button onClick={() => navigate(-1)} aria-label="Back" className="-ml-3 flex h-11 w-11 items-center justify-center rounded-control text-ink-deep transition-colors active:bg-ink-deep/10">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ) : null}
        <JyskPlusLogo className="h-5" />
        </div>

      {step && (
        <div className="mt-3 flex gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={totalSteps} aria-valuenow={step} aria-label={`Step ${step} of ${totalSteps}`}>
          {Array.from({ length: totalSteps }, (_, i) => (
            <span key={i} className={'h-px flex-1 ' + (i < step ? 'bg-ink-deep' : 'bg-hairline')} />
          ))}
        </div>
      )}
      </header>

      <main className="relative flex-1 overflow-y-auto px-5 pb-6 pt-6">
        <h1 className="text-3xl leading-[1.2] text-ink-deep">{title}</h1>
        {intro && <p className="mt-2 text-sm text-ink-muted">{intro}</p>}
        <div className="mt-6">{children}</div>
      </main>

      {footer && <div className="space-y-2 relative bg-cream px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">{footer}</div>}
    </div>
  )
}

export function PrimaryButton({ children, disabled, onClick, type = 'button' }: { children: ReactNode; disabled?: boolean; onClick?: () => void; type?: 'button' | 'submit' }) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className="min-h-12 w-full rounded-full bg-navy py-3.5 text-base font-semibold text-white transition-opacity duration-150 active:opacity-80 disabled:cursor-not-allowed disabled:bg-hairline disabled:text-ink-muted"
    >
      {children}
    </button>
  )
}

export function SecondaryButton({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="min-h-12 w-full rounded-full border border-ink-deep/20 bg-white py-3.5 text-base font-semibold text-ink-deep transition-colors duration-150 active:bg-sand">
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
        'inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm transition-colors duration-150 ' +
        (selected ? 'border-navy bg-navy text-white' : 'border-ink-deep/15 bg-white text-ink-deep')
      }
    >
      {selected && <CheckIcon />}
      {label}
    </button>
  )
}
