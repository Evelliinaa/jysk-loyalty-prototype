import { useSession, type Frequency } from '../lib/session'
import { CHANNELS, FREQ_LABELS, TOPICS, toggle } from '../data/preferences'
import { Chip } from '../onboarding/OnboardingLayout'

// Matches Figma frame "13 Sign up · stay in touch": slider, topic checklist, channel chips.
// Used in onboarding and in Profile > Messages. Topics and channels hide when "Never" is chosen.
export function MessageSettings() {
  const { member, updatePreferences } = useSession()
  if (!member) return null
  const { frequency, channels, topics } = member.preferences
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
        className="jysk-range mt-1.5 w-full"
        style={{ ['--fill' as string]: `${frequency * 50}%` }}
      />
      <div className="flex items-center justify-between" aria-hidden="true">
        {FREQ_LABELS.map((l, i) => (
          <span key={l} className={i === frequency ? 'text-base font-semibold text-ink-muted' : 'text-xs text-ink-muted'}>{l}</span>
        ))}
      </div>

      {!off && (
        <>
          <fieldset className="mt-8">
            <legend className="text-sm font-semibold text-ink-deep">What would you like to hear about?</legend>
            <ul className="mt-2 border-t border-hairline">
              {TOPICS.map((t) => {
                const on = topics.includes(t)
                return (
                  <li key={t} className="border-b border-hairline">
                    <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-ink-deep has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-navy">
                      <input type="checkbox" className="sr-only" checked={on} onChange={() => updatePreferences({ topics: toggle(topics, t) })} />
                      <span
                        aria-hidden="true"
                        className={'flex h-5 w-5 shrink-0 items-center justify-center rounded ' + (on ? 'bg-brand-secondary text-brand' : 'border-[1.5px] border-line-control bg-white')}
                      >
                        {on && (
                          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 10l3.5 3.5L15 7" /></svg>
                        )}
                      </span>
                      {t}
                    </label>
                  </li>
                )
              })}
            </ul>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="text-sm font-semibold text-ink-deep">How would you like to hear from us?</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {CHANNELS.map((c) => (
                <Chip key={c.id} label={c.label} selected={channels.includes(c.id)} onToggle={() => updatePreferences({ channels: toggle(channels, c.id) })} />
              ))}
            </div>
          </fieldset>
        </>
      )}
    </>
  )
}
