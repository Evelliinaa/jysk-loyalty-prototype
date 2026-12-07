import { useNavigate } from 'react-router-dom'
import { useSession } from '../lib/session'
import { Chip, OnboardingLayout, PrimaryButton } from './OnboardingLayout'

const ROOMS = ['Living room', 'Bedroom', 'Kitchen & dining', 'Bathroom', 'Kids room', 'Home office', 'Garden & balcony', 'Hallway']
const STYLES = ['Nordic', 'Cosy', 'Minimal', 'Natural', 'Colourful', 'Classic']
const BUDGETS = ['Smart buys', 'Mid-range', 'Treat myself']

function toggle(list: string[], value: string) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
}

export function InterestsStep() {
  const { member, updatePreferences } = useSession()
  const navigate = useNavigate()
  if (!member) return null
  const p = member.preferences

  return (
    <OnboardingLayout
      step={2}
      title="What inspires you?"
      intro="Pick as many as you like. We use this for your inspiration and product tips. You can skip this and add it later in your profile."
      footer={
        <>
          <PrimaryButton disabled={!p.rooms.length && !p.styles.length && !p.budget} onClick={() => navigate('/onboarding/contact')}>
            Continue
          </PrimaryButton>
          <button
            onClick={() => { updatePreferences({ rooms: [], styles: [], budget: null }); navigate('/onboarding/contact') }}
            className="w-full py-1 text-sm font-semibold text-navy underline"
          >
            Skip for now
          </button>
        </>
      }
    >
      <section aria-labelledby="rooms">
        <h2 id="rooms" className="text-base font-semibold text-ink-deep">Rooms</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {ROOMS.map((r) => <Chip key={r} label={r} selected={p.rooms.includes(r)} onToggle={() => updatePreferences({ rooms: toggle(p.rooms, r) })} />)}
        </div>
      </section>
      <section aria-labelledby="styles" className="mt-6">
        <h2 id="styles" className="text-base font-semibold text-ink-deep">Style</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {STYLES.map((s) => <Chip key={s} label={s} selected={p.styles.includes(s)} onToggle={() => updatePreferences({ styles: toggle(p.styles, s) })} />)}
        </div>
      </section>
      <section aria-labelledby="budget" className="mt-6">
        <h2 id="budget" className="text-base font-semibold text-ink-deep">Budget</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {BUDGETS.map((b) => <Chip key={b} label={b} selected={p.budget === b} onToggle={() => updatePreferences({ budget: p.budget === b ? null : b })} />)}
        </div>
      </section>
    </OnboardingLayout>
  )
}
