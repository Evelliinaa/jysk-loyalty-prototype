import { Chip } from '../../onboarding/OnboardingLayout'
import { BUDGETS, ROOMS, STYLES, toggle } from '../../data/preferences'
import { useSession } from '../../lib/session'
import { SubPage } from './SubPage'

/** Same chips as onboarding (Jakob's law within the app); changes save straight away. */
export function Personalisation() {
  const { member, updatePreferences } = useSession()
  if (!member) return null
  const p = member.preferences

  const groups = [
    { id: 'rooms', title: 'Rooms', options: ROOMS, isOn: (v: string) => p.rooms.includes(v), set: (v: string) => updatePreferences({ rooms: toggle(p.rooms, v) }) },
    { id: 'styles', title: 'Style', options: STYLES, isOn: (v: string) => p.styles.includes(v), set: (v: string) => updatePreferences({ styles: toggle(p.styles, v) }) },
    { id: 'budget', title: 'Budget per buy', options: BUDGETS, isOn: (v: string) => p.budget === v, set: (v: string) => updatePreferences({ budget: p.budget === v ? null : v }) },
  ]

  return (
    <SubPage title="Personalisation">
      <p className="text-sm text-ink-muted">We use this to pick your ideas and offers. Changes save straight away.</p>
      {groups.map((g) => (
        <section key={g.id} aria-labelledby={`pz-${g.id}`} className="mt-7">
          <h2 id={`pz-${g.id}`} className="text-sm font-semibold text-ink-deep">{g.title}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {g.options.map((o) => <Chip key={o} label={o} selected={g.isOn(o)} onToggle={() => g.set(o)} />)}
          </div>
        </section>
      ))}
    </SubPage>
  )
}
