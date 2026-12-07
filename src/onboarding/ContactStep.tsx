import { useNavigate } from 'react-router-dom'
import { useSession } from '../lib/session'
import { MessageSettings } from '../components/MessageSettings'
import { OnboardingLayout, PrimaryButton } from './OnboardingLayout'

export function ContactStep() {
  const { member, awardOnboardingStamp } = useSession()
  const navigate = useNavigate()
  if (!member) return null

  return (
    <OnboardingLayout
      step={3}
      title="Stay in touch"
      intro="You can change this any time."
      footer={
        <PrimaryButton onClick={() => { awardOnboardingStamp(); navigate('/onboarding/done', { replace: true }) }}>
          Finish
        </PrimaryButton>
      }
    >
      <MessageSettings />
    </OnboardingLayout>
  )
}
