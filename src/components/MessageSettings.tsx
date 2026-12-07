import { useSession, type Frequency } from '../lib/session'
import { CHANNELS, FREQ_LABELS } from '../data/preferences'
import { CheckIcon } from './CheckIcon'

// Kept deliberately small (Hick's law): one slider, three familiar checkboxes, sensible defaults.
// Used in onboarding and in Profile > Messages.
export function MessageSettings() {
  const { member, updatePreferences } = useSession()
  if (!member) return null
  const { frequency, channels } = member.preferences
  const off = frequency === 0

  return (
    <>
      <h2 id="freq" className="text-sm font-semibold text-ink-deep">How often?</h2>
      <input
        type="range"
        min={0}
        max={2}
        step={1}
        value={frequency}
        onChange={(e) => updatePreferences({ frequency: Number(e.target.value) as Frequency })}
        aria-valuetext={FREQ_LABELS[frequency]}
        aria-labelledby="freq"
        className="jysk-range mt-2 w-full"
        style={{ ['--fill' as string]: `${frequency * 50}%` }}
      />
      <div className="mt-2 flex justify-between text-sm" aria-hidden="true">
        {FREQ_LABELS.map((l, i) => (
          <span key={l} className={i === frequency ? 'font-semibold text-navy' : 'text-ink-muted'}>{l}</span>
        ))}
      </div>

      {!off && (
        <fieldset className="mt-10">
          <legend className="text-sm font-semibold text-ink-deep">Where?</legend>
          <div className="mt-3 flex gap-2">
            {CHANNELS.map((c) => {
              const on = channels.includes(c.id)
              return (
                <label
                  key={c.id}
                  className={
                    'flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-control border text-sm font-semibold transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-navy ' +
                    (on ? 'border-navy bg-navy text-white' : 'border-line-strong bg-white text-ink-deep')
                  }
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={on}
                    onChange={() => updatePreferences({ channels: on ? channels.filter((x) => x !== c.id) : [...channels, c.id] })}
                  />
                  {on && <CheckIcon />}
                  {c.label}
                </label>
              )
            })}
          </div>
        </fieldset>
      )}
    </>
  )
}
