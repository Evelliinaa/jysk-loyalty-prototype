import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSession } from '../lib/session'
import { OnboardingLayout, PrimaryButton } from './OnboardingLayout'

export function AboutStep() {
  const { member, updateMember } = useSession()
  const navigate = useNavigate()
  const [name, setName] = useState(member?.name ?? '')
  const [terms, setTerms] = useState(false)
  const valid = name.trim().length > 0 && terms

  return (
    <OnboardingLayout
      step={1}
      back={false}
      title="Nice to meet you"
      intro="Just your first name. You can add more later in your profile."
      footer={
        <PrimaryButton disabled={!valid} onClick={() => { updateMember({ name: name.trim() }); navigate('/onboarding/interests') }}>
          Continue
        </PrimaryButton>
      }
    >
      <label htmlFor="name" className="text-sm font-semibold text-ink-deep">First name</label>
      <input
        id="name"
        autoComplete="given-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="mt-2 w-full rounded-control border border-line-strong bg-white px-3 py-3 outline-none focus:border-navy focus:ring-2 focus:ring-navy/20"
      />

      <label className="mt-6 flex items-start gap-3 rounded-card border border-hairline bg-white p-4 text-sm text-ink-deep">
        <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-navy" />
        <span>
          I accept the JYSK+ membership terms. My data is stored securely, only used to personalise my JYSK+ experience,
          and I can see or delete it at any time.
        </span>
      </label>
    </OnboardingLayout>
  )
}
