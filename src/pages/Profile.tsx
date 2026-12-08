import { LevelBadge } from '../components/LevelBadge'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRightIcon } from '../components/Icons'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { FREQ_LABELS } from '../data/preferences'
import { useSession } from '../lib/session'

/*
  Profile follows the settings pattern people know from other apps (Jakob's law):
  a few short groups of rows with chevrons that open sub-pages, then Log out and Delete account at the bottom.
*/
type Row = { to: string; label: string; value?: string }

export function Profile() {
  const { member, logout, deleteAccount } = useSession()
  const navigate = useNavigate()
  const [confirm, setConfirm] = useState<'logout' | 'delete' | null>(null)
  if (!member) return null

  const p = member.preferences
  const interests = p.goals.length + p.priorities.length + p.discover.length + (p.budget ? 1 : 0)
  const groups: { title: string; rows: Row[] }[] = [
    {
      title: 'My JYSK+',
      rows: [
        { to: '/profile/looks', label: 'Saved looks', value: String(member.savedLooks.length) },
        { to: '/profile/reserved', label: 'Reserved pieces', value: String(member.reservedMugs.length) },
        { to: '/profile/receipts', label: 'Receipts', value: String(member.receipts.length) },
      ],
    },
    {
      title: 'Settings',
      rows: [
        { to: '/profile/personalisation', label: 'Personalisation', value: interests ? `${interests} chosen` : 'Not set' },
        { to: '/profile/messages', label: 'Messages', value: p.frequency === 0 ? 'Off' : FREQ_LABELS[p.frequency] },
        { to: '/profile/account', label: 'Account details' },
      ],
    },
  ]
  const leave = (fn: () => void) => { fn(); navigate('/welcome', { replace: true }) }

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 -top-[160px] h-[450px] overflow-hidden" aria-hidden="true">
        <div className="absolute -left-[150px] top-[50px] h-[227px] w-[638px] rounded-full bg-glow-cool/35 blur-[45px]" />
      </div>
    <div className="relative px-5 pb-8 pt-4">
      <header className="text-right">
        <h1 className="text-3xl font-semibold text-ink-deep">{member.name || 'Your profile'}</h1>
        <p className="mt-1 text-sm text-ink-muted"><LevelBadge id={member.levelId} className="text-sm text-ink-muted" /> · {member.memberNumber}</p>
      </header>

      {groups.map((g) => (
        <section key={g.title} aria-labelledby={`g-${g.title}`} className="mt-7">
          <h2 id={`g-${g.title}`} className="text-2xl font-semibold text-ink-deep">{g.title}</h2>
          <ul className="mt-2 divide-y divide-hairline border-y border-hairline">
            {g.rows.map((r) => (
              <li key={r.to}>
                <Link to={r.to} className="flex min-h-14 items-center gap-3 text-ink-deep transition-colors duration-150 active:bg-ink-deep/5">
                  <span className="flex-1 text-base">{r.label}</span>
                  {r.value && <span className="text-sm text-ink-muted">{r.value}</span>}
                  <ChevronRightIcon className="h-5 w-5 text-ink-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className="mt-6 flex items-center justify-between">
        <button onClick={() => setConfirm('logout')} className="min-h-12 text-base font-semibold text-ink-deep">Log out</button>
        <button onClick={() => setConfirm('delete')} className="min-h-12 text-base font-semibold text-[#b3261e]">Delete account</button>
      </div>

      {confirm === 'logout' && (
        <ConfirmDialog title="Log out of JYSK+?" confirmLabel="Log out" onConfirm={() => leave(logout)} onCancel={() => setConfirm(null)}>
          Your stamps are kept. Log in again with your mobile number.
        </ConfirmDialog>
      )}
      {confirm === 'delete' && (
        <ConfirmDialog title="Delete your account?" confirmLabel="Yes, delete" danger onConfirm={() => leave(deleteAccount)} onCancel={() => setConfirm(null)}>
          Your membership, stamps and discounts are removed straight away. This can't be undone.
        </ConfirmDialog>
      )}
    </div>
    </div>
  )
}
