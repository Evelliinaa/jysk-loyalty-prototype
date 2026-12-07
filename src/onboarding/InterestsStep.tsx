import { useNavigate } from 'react-router-dom'
import { useSession, type Preferences } from '../lib/session'
import { Chip, OnboardingLayout, PrimaryButton, SecondaryButton } from './OnboardingLayout'
import { DISCOVER, GOALS, PRIORITIES, toggle } from '../data/preferences'

type Key = 'goals' | 'priorities' | 'discover'
export const INTEREST_GROUPS: { key: Key; title: string; options: string[] }[] = [
  { key: 'goals', title: 'What would you like to achieve?', options: GOALS },
  { key: 'priorities', title: 'What matters most when you shop?', options: PRIORITIES },
  { key: 'discover', title: 'What would you like to discover?', options: DISCOVER },
]

/** Three chip groups, shared with Profile > Personalisation. */
export function InterestGroups({ p, update }: { p: Preferences; update: (patch: Partial<Preferences>) => void }) {
  return (
    <div className="space-y-7">
      {INTEREST_GROUPS.map((g) => (
        <section key={g.key} aria-labelledby={`ig-${g.key}`}>
          <h2 id={`ig-${g.key}`} className="text-sm font-semibold text-ink-deep">{g.title}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {g.options.map((o) => (
              <Chip key={o} size="sm" label={o} selected={p[g.key].includes(o)} onToggle={() => update({ [g.key]: toggle(p[g.key], o) })} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export function InterestsStep() {
  const { member, updatePreferences } = useSession()
  const navigate = useNavigate()
  if (!member) return null
  const p = member.preferences
  const any = p.goals.length + p.priorities.length + p.discover.length > 0

  return (
    <OnboardingLayout
      step={2}
      title="Let's get to know your home"
      intro="Select all that apply."
      footer={
        <>
          <PrimaryButton disabled={!any} onClick={() => navigate('/onboarding/contact')}>Continue</PrimaryButton>
          <SecondaryButton onClick={() => { updatePreferences({ goals: [], priorities: [], discover: [], budget: null }); navigate('/onboarding/contact') }}>
            Skip for now
          </SecondaryButton>
        </>
      }
    >
      <InterestGroups p={p} update={updatePreferences} />
    </OnboardingLayout>
  )
}
