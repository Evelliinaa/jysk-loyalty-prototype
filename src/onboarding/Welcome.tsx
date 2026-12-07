import { useNavigate } from 'react-router-dom'
import { JyskPlusLogo } from '../components/JyskPlusLogo'
import { PrimaryButton, SecondaryButton } from './OnboardingLayout'

export function Welcome() {
  const navigate = useNavigate()
  return (
    <main className="relative flex h-full flex-col bg-white">
      <img src="./img/welcome.jpg" alt="" className="absolute inset-0 h-[68%] w-full object-cover" />
      <div className="absolute inset-x-0 top-[38%] h-[30%] bg-gradient-to-b from-transparent to-white" aria-hidden="true" />
      <div className="relative px-6 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <span className="glass inline-flex rounded-full px-4 py-2.5"><JyskPlusLogo className="h-5" /></span>
      </div>
      <div className="relative mt-auto px-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">Your home. More rewarding.</p>
        <h1 className="mt-3 text-[40px] leading-[1.05] text-ink-deep">Little stamps, lovely rewards.</h1>
        <p className="mt-3 text-sm text-ink-muted">Join free and get your first stamp today.</p>
      </div>
      <div className="relative space-y-3 px-6 pt-8 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <PrimaryButton onClick={() => navigate('/login/phone?mode=signup')}>Become a member</PrimaryButton>
        <SecondaryButton onClick={() => navigate('/login/phone?mode=login')}>I'm already a member</SecondaryButton>
      </div>
    </main>
  )
}
