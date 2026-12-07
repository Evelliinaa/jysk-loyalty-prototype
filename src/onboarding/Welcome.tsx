import { useNavigate } from 'react-router-dom'
import { GooseIcon } from '../components/GooseIcon'
import { JyskPlusLogo } from '../components/JyskPlusLogo'
import { PrimaryButton, SecondaryButton } from './OnboardingLayout'

export function Welcome() {
  const navigate = useNavigate()
  return (
    <main className="relative flex h-full flex-col overflow-hidden bg-white">
      {/* The JYSK goose, flush with the left edge, fading into white */}
      <GooseIcon flush className="absolute left-0 top-0 h-[68%] w-auto text-brand" />
      <div className="absolute inset-x-0 top-[34%] h-[34%] bg-gradient-to-b from-white/0 to-white" aria-hidden="true" />
      <div className="relative mt-auto px-6">
        <p className="text-xs font-semibold uppercase text-ink-muted">Your home. More rewarding.</p>
        <h1 className="mt-3">
          <JyskPlusLogo className="h-10" />
        </h1>
        <p className="mt-3 text-base text-ink-muted">Join free, get your benefits.</p>
      </div>
      <div className="relative space-y-3 px-6 pt-8 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <PrimaryButton onClick={() => navigate('/login/phone?mode=signup')}>Become a member</PrimaryButton>
        <SecondaryButton onClick={() => navigate('/login/phone?mode=login')}>I'm already a member</SecondaryButton>
      </div>
    </main>
  )
}
