import { useNavigate } from 'react-router-dom'
import { GooseIcon } from '../components/GooseIcon'
import { JyskPlusLogo } from '../components/JyskPlusLogo'
import { PrimaryButton, SecondaryButton } from './OnboardingLayout'

export function Welcome() {
  const navigate = useNavigate()
  return (
    <main className="flex h-full flex-col bg-white">
      <div className="relative flex flex-1 flex-col justify-end overflow-hidden bg-brand px-6 pb-10 text-white">
        <GooseIcon className="pointer-events-none absolute -right-10 -top-6 h-[420px] w-auto text-white/10" />
        <h1 className="relative">
          <JyskPlusLogo color="white" className="h-12" />
        </h1>
        <p className="relative mt-4 text-base text-white/90">Join free, get your benefits.</p>
      </div>
      <div className="space-y-3 px-6 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <PrimaryButton onClick={() => navigate('/login/phone?mode=signup')}>Become a member</PrimaryButton>
        <SecondaryButton onClick={() => navigate('/login/phone?mode=login')}>I'm already a member</SecondaryButton>
      </div>
    </main>
  )
}
