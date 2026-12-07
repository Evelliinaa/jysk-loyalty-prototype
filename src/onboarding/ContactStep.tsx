import { useNavigate } from 'react-router-dom'
import { useSession, type Channel, type Frequency } from '../lib/session'
import { OnboardingLayout, PrimaryButton } from './OnboardingLayout'

const FREQ_LABELS = ['Never', 'Monthly', 'Weekly'] as const
const FREQ_HELP = [
  "We won't send you news. You'll still get receipts and stamp updates in the app.",
  'One calm round-up a month: new inspiration, challenges and your stamps.',
  'A short weekly note with new ideas and member offers.',
]
const CHANNELS: { id: Channel; label: string; help: string }[] = [
  { id: 'push', label: 'App notifications', help: 'New stamps, challenges and Atelier drops' },
  { id: 'email', label: 'Email', help: 'Inspiration and member news' },
  { id: 'sms', label: 'SMS', help: 'Only the most important things' },
]

export function ContactStep() {
  const { member, updatePreferences, awardOnboardingStamp } = useSession()
  const navigate = useNavigate()
  if (!member) return null
  const { frequency, channels } = member.preferences
  const off = frequency === 0

  return (
    <OnboardingLayout
      step={3}
      title="How should we keep in touch?"
      intro="You're in control. Change this any time in your profile."
      footer={
        <PrimaryButton onClick={() => { awardOnboardingStamp(); navigate('/onboarding/done', { replace: true }) }}>
          Finish
        </PrimaryButton>
      }
    >
      <section aria-labelledby="freq" className="rounded-card border border-hairline bg-white p-4">
        <h2 id="freq" className="text-base font-semibold text-ink-deep">How often</h2>
        <input
          type="range"
          min={0}
          max={2}
          step={1}
          value={frequency}
          onChange={(e) => updatePreferences({ frequency: Number(e.target.value) as Frequency })}
          aria-valuetext={FREQ_LABELS[frequency]}
          aria-labelledby="freq"
          className="mt-4 w-full accent-navy"
        />
        <div className="mt-1 flex justify-between text-xs font-semibold" aria-hidden="true">
          {FREQ_LABELS.map((l, i) => <span key={l} className={i === frequency ? 'text-navy' : 'text-ink-muted'}>{l}</span>)}
        </div>
        <p className="mt-3 text-sm text-ink-muted">{FREQ_HELP[frequency]}</p>
      </section>

      <section aria-labelledby="channels" className={'mt-4 rounded-card border border-hairline bg-white p-4 ' + (off ? 'opacity-50' : '')}>
        <h2 id="channels" className="text-base font-semibold text-ink-deep">Where</h2>
        <ul className="mt-2 divide-y divide-hairline">
          {CHANNELS.map((c) => {
            const on = !off && channels.includes(c.id)
            return (
              <li key={c.id} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-ink-deep">{c.label}</p>
                  <p className="text-xs text-ink-muted">{c.help}</p>
                </div>
                <button
                  role="switch"
                  aria-checked={on}
                  aria-label={c.label}
                  disabled={off}
                  onClick={() => updatePreferences({ channels: on ? channels.filter((x) => x !== c.id) : [...channels, c.id] })}
                  className={'relative h-7 w-12 shrink-0 rounded-full transition ' + (on ? 'bg-navy' : 'bg-line')}
                >
                  <span className={'absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ' + (on ? 'left-6' : 'left-1')} />
                </button>
              </li>
            )
          })}
        </ul>
      </section>
    </OnboardingLayout>
  )
}
