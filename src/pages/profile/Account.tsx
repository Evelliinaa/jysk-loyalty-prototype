import { useState } from 'react'
import { useSession } from '../../lib/session'
import { SubPage } from './SubPage'

/*
  JYSK+ logs in with a one-time SMS code, so there is no password to change (the reference design's
  "Change password" becomes a plain note about how login works).
*/
export function Account() {
  const { member, updateMember } = useSession()
  const [name, setName] = useState(member?.name ?? '')
  const [saved, setSaved] = useState(false)
  if (!member) return null
  const changed = name.trim() !== member.name && name.trim().length > 0

  return (
    <SubPage title="Account details">
      <form
        onSubmit={(e) => { e.preventDefault(); updateMember({ name: name.trim() }); setSaved(true) }}
        className="mt-2 space-y-6"
      >
        <div>
          <label htmlFor="acc-name" className="text-sm font-semibold text-ink-deep">First name</label>
          <input
            id="acc-name"
            value={name}
            onChange={(e) => { setName(e.target.value); setSaved(false) }}
            autoComplete="given-name"
            className="mt-2 min-h-12 w-full rounded-control border border-line-strong bg-white px-4 text-base text-ink-deep focus:border-navy focus:outline-2 focus:outline-navy"
          />
        </div>
        <dl className="divide-y divide-hairline border-y border-hairline text-base">
          <div className="flex min-h-14 items-center justify-between gap-4">
            <dt className="text-ink-muted">Mobile</dt>
            <dd className="text-ink-deep">{member.phone}</dd>
          </div>
          <div className="flex min-h-14 items-center justify-between gap-4">
            <dt className="text-ink-muted">Member number</dt>
            <dd className="text-ink-deep">{member.memberNumber}</dd>
          </div>
        </dl>
        <p className="text-sm text-ink-muted">You log in with a code we text to your mobile, so there's no password to remember.</p>
        <button
          type="submit"
          disabled={!changed}
          className="min-h-12 w-full rounded-control bg-navy text-sm font-bold uppercase tracking-wide text-white transition-opacity duration-150 active:opacity-80 disabled:bg-line disabled:text-ink-muted"
        >
          Save
        </button>
        <p role="status" className="text-center text-sm font-semibold text-navy">{saved ? 'Saved' : ''}</p>
      </form>
    </SubPage>
  )
}
