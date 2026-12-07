import { useNavigate } from 'react-router-dom'
import { GooseIcon } from '../components/GooseIcon'
import { JyskPlusLogo } from '../components/JyskPlusLogo'
import { PrimaryButton, SecondaryButton } from './OnboardingLayout'

// Matches evelian's Figma frame "01 Welcome": pale blue goose flush left, fading into white over its full height.
export function Welcome() {
  const navigate = useNavigate()
  return (
    <main className="relative flex h-full flex-col overflow-hidden bg-white">
      <div className="absolute -left-[7px] -top-[7px] h-[68%]" aria-hidden="true">
        <GooseIcon flush className="h-full w-auto text-glow-cool" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/0 to-white" />
      </div>
      <div className="relative mt-auto px-[27px]">
        <h1>
          <JyskPlusLogo className="h-[45px]" />
        </h1>
        <p className="mt-[13.5px] text-[18px] leading-[1.5] text-ink-muted">Join for free, get your benefits.</p>
      </div>
      <div className="relative space-y-3 px-6 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
        <PrimaryButton onClick={() => navigate('/login/phone?mode=signup')}>Become a member</PrimaryButton>
        <SecondaryButton onClick={() => navigate('/login/phone?mode=login')}>I'm already a member</SecondaryButton>
      </div>
    </main>
  )
}
