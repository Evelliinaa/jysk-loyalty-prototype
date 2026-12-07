import { useNavigate } from 'react-router-dom'
import { JyskPlusLogo } from '../components/JyskPlusLogo'
import { GooseIcon } from '../components/GooseIcon'
import { PrimaryButton, SecondaryButton } from './OnboardingLayout'

export function Welcome() {
  const navigate = useNavigate()
  return (
    <div className="flex h-full flex-col bg-cream">
      <div className="relative flex flex-1 flex-col justify-end overflow-hidden bg-navy px-6 pb-8 text-white">
        <GooseIcon className="absolute -right-10 -top-6 h-[420px] w-auto text-white/10" />
        <JyskPlusLogo color="white" className="h-8 self-start" />
        <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-white/80">Your home. More rewarding.</p>
        <h1 className="mt-8 text-[30px] font-semibold leading-tight">Little stamps, lovely rewards.</h1>
        <p className="mt-3 text-sm text-white/85">
          Collect 8 goose stamps to reach the next level. Your first stamp is waiting when you finish signing up.
        </p>
      </div>
      <div className="space-y-3 px-6 py-6">
        <PrimaryButton onClick={() => navigate('/login/phone?mode=signup')}>Become a member</PrimaryButton>
        <SecondaryButton onClick={() => navigate('/login/phone?mode=login')}>I'm already a member</SecondaryButton>
        <p className="pt-1 text-center text-xs text-ink-muted">Free to join. No purchase needed.</p>
      </div>
    </div>
  )
}
