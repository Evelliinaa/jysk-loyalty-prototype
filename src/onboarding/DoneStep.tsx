import { useNavigate } from 'react-router-dom'
import { GooseIcon } from '../components/GooseIcon'
import { STAMPS_PER_LEVEL } from '../data/membership'
import { useSession } from '../lib/session'
import { OnboardingLayout, PrimaryButton } from './OnboardingLayout'

export function DoneStep() {
  const { member, finishOnboarding } = useSession()
  const navigate = useNavigate()
  if (!member) return null
  const count = member.stamps.length

  return (
    <OnboardingLayout
      step={4}
      back={false}
      title={`Welcome to JYSK+, ${member.name}!`}
      intro="Here's your first stamp."
      footer={<PrimaryButton onClick={() => { finishOnboarding(); navigate('/', { replace: true }) }}>Go to my home</PrimaryButton>}
    >
      <div className="glass rounded-card p-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">{count} of {STAMPS_PER_LEVEL} stamps</p>
        <ol className="mt-4 grid grid-cols-4 gap-3" aria-label={`${count} of ${STAMPS_PER_LEVEL} stamps collected`}>
          {Array.from({ length: STAMPS_PER_LEVEL }, (_, i) => (
            <li
              key={i}
              className={
                'flex aspect-square items-center justify-center rounded-full ' +
                (i < count ? 'animate-[pop_600ms_ease-out] bg-brand text-white' : 'border border-line-strong/50 text-sm font-light text-navy-soft')
              }
            >
              {i < count ? <GooseIcon className="h-3/5 w-auto" /> : i + 1}
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-4 text-sm text-ink-muted">Next: take the style quiz for stamp 2.</p>
    </OnboardingLayout>
  )
}
