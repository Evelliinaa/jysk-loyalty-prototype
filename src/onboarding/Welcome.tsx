import { useNavigate } from 'react-router-dom'
import { JyskPlusLogo } from '../components/JyskPlusLogo'
import { GooseIcon } from '../components/GooseIcon'
import { PrimaryButton, SecondaryButton } from './OnboardingLayout'

export function Welcome() {
  const navigate = useNavigate()
  return (
    <main className="flex h-full flex-col bg-cream">
      <div className="relative flex flex-1 flex-col justify-end overflow-hidden bg-navy px-6 pb-8 text-white">
        <GooseIcon className="pointer-events-none absolute -right-10 -top-6 h-[420px] w-auto text-white/10" />
        <JyskPlusLogo color="white" className="h-8 self-start" />
        <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-white/80">Your home. More rewarding.</p>
        <h1 className="mt-8 text-[30px] font-semibold leading-tight">Little stamps, lovely rewards.</h1>
        <p className="mt-3 text-sm text-white/85">
          Join free and get your first stamp today.
        </p>
      </div>
      <div className="space-y-3 px-6 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <PrimaryButton onClick={() => navigate('/login/phone?mode=signup')}>Become a member</PrimaryButton>
        <SecondaryButton onClick={() => navigate('/login/phone?mode=login')}>I'm already a member</SecondaryButton>
      </div>
    </main>
  )
}
