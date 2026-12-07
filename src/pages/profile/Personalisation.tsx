import { Chip } from '../../onboarding/OnboardingLayout'
import { InterestGroups } from '../../onboarding/InterestsStep'
import { BUDGETS } from '../../data/preferences'
import { useSession } from '../../lib/session'
import { SubPage } from './SubPage'

/** Same questions and chips as onboarding (Jakob's law within the app); changes save straight away. */
export function Personalisation() {
  const { member, updatePreferences } = useSession()
  if (!member) return null
  const p = member.preferences

  return (
    <SubPage title="Personalisation">
      <p className="text-sm text-ink-muted">We use this to pick your ideas and offers. Changes save straight away.</p>
      <div className="mt-7">
        <InterestGroups p={p} update={updatePreferences} />
      </div>
      <section aria-labelledby="pz-budget" className="mt-7">
        <h2 id="pz-budget" className="text-sm font-semibold text-ink-deep">Budget per buy</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {BUDGETS.map((b) => (
            <Chip key={b} size="sm" label={b} selected={p.budget === b} onToggle={() => updatePreferences({ budget: p.budget === b ? null : b })} />
          ))}
        </div>
      </section>
    </SubPage>
  )
}
