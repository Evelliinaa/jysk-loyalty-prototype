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
      intro="You've earned your first stamp for joining."
      footer={<PrimaryButton onClick={() => { finishOnboarding(); navigate('/', { replace: true }) }}>Go to my home</PrimaryButton>}
    >
      <div className="rounded-card bg-navy p-5 text-white">
        <p className="text-xs font-semibold uppercase tracking-widest text-white/80">Your member card</p>
        <p className="mt-1 text-lg font-semibold">Stamp {count} of {STAMPS_PER_LEVEL} earned</p>
        <ol className="mt-4 grid grid-cols-4 gap-3" aria-label={`${count} of ${STAMPS_PER_LEVEL} stamps collected`}>
          {Array.from({ length: STAMPS_PER_LEVEL }, (_, i) => (
            <li
              key={i}
              className={
                'flex aspect-square items-center justify-center rounded-full border-2 ' +
                (i < count ? 'animate-[pop_600ms_ease-out] border-white bg-white text-brand' : 'border-dashed border-white/60 text-sm font-semibold text-white/75')
              }
            >
              {i < count ? <GooseIcon className="h-3/5 w-auto" /> : i + 1}
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-4 rounded-card bg-sage p-4">
        <p className="text-sm font-semibold text-ink-deep">Next: earn stamp 2</p>
        <p className="mt-1 text-sm text-ink-muted">Take the "Find your style" quiz on your home page. No purchase needed.</p>
      </div>
    </OnboardingLayout>
  )
}
