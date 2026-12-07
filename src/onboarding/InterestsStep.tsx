import { useNavigate } from 'react-router-dom'
import { useSession } from '../lib/session'
import { Chip, OnboardingLayout, PrimaryButton } from './OnboardingLayout'

const ROOMS = ['Living room', 'Bedroom', 'Kitchen', 'Bathroom', 'Kids room', 'Garden']
const STYLES = ['Nordic', 'Cosy', 'Minimal', 'Natural']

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
      title="What do you like?"
      intro="Pick a few. We'll tailor your ideas."
      footer={
        <>
          <PrimaryButton disabled={!p.rooms.length && !p.styles.length} onClick={() => navigate('/onboarding/contact')}>
            Continue
          </PrimaryButton>
          <button
            onClick={() => { updatePreferences({ rooms: [], styles: [], budget: null }); navigate('/onboarding/contact') }}
            className="min-h-11 w-full text-sm font-semibold text-navy underline"
          >
            Skip for now
          </button>
        </>
      }
    >
      <section aria-labelledby="rooms">
        <h2 id="rooms" className="text-sm font-semibold text-ink-deep">Rooms</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {ROOMS.map((r) => <Chip key={r} label={r} selected={p.rooms.includes(r)} onToggle={() => updatePreferences({ rooms: toggle(p.rooms, r) })} />)}
        </div>
      </section>
      <section aria-labelledby="styles" className="mt-8">
        <h2 id="styles" className="text-sm font-semibold text-ink-deep">Style</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {STYLES.map((s) => <Chip key={s} label={s} selected={p.styles.includes(s)} onToggle={() => updatePreferences({ styles: toggle(p.styles, s) })} />)}
        </div>
      </section>
    </OnboardingLayout>
  )
}
