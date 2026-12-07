import { useNavigate } from 'react-router-dom'
import { useSession } from '../lib/session'

const FREQ = ['Never', 'Monthly', 'Weekly']

// Simple profile for now; full settings and home overview come in step 5.
export function Profile() {
  const { member, logout } = useSession()
  const navigate = useNavigate()
  if (!member) return null
  const p = member.preferences
  const rows: [string, string][] = [
    ['Mobile', member.phone],
    ['Member number', member.memberNumber],
    ['Rooms', p.rooms.join(', ') || 'None chosen'],
    ['Style', p.styles.join(', ') || 'None chosen'],
    ['Budget', p.budget ?? 'None chosen'],
    ['Saved looks', String(member.savedLooks.length)],
    ['Basket', `${member.basket.length} items`],
    ['Messages', p.frequency === 0 ? 'Never' : `${FREQ[p.frequency]} · ${p.channels.join(', ') || 'no channels'}`],
  ]
  return (
    <div className="space-y-5 p-5">
      <h1 className="text-2xl font-semibold text-ink">{member.name}</h1>
      <dl className="divide-y divide-line rounded-card border border-line">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 px-4 py-3 text-sm">
            <dt className="text-ink-soft">{k}</dt>
            <dd className="text-right font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="text-xs text-ink-soft">Editing settings comes in step 5.</p>
      <button
        onClick={() => { logout(); navigate('/welcome', { replace: true }) }}
        className="w-full rounded-control border border-brand py-3 text-sm font-bold uppercase tracking-wide text-brand"
      >
        Log out
      </button>
    </div>
  )
}
