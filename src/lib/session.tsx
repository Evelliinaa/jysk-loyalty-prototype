import { createContext, useContext, useState, type ReactNode } from 'react'
import { MOCK_MEMBER, type Stamp } from '../data/membership'

/*
  Prototype login session, kept in the browser (localStorage) so the member stays logged in.
  No real SMS or backend: any 6-digit code is accepted.
*/

export type Frequency = 0 | 1 | 2 // 0 = never, 1 = monthly, 2 = weekly
export type Channel = 'push' | 'email' | 'sms'

export type Preferences = {
  rooms: string[]
  styles: string[]
  budget: string | null
  frequency: Frequency
  channels: Channel[]
}

export type Member = {
  name: string
  phone: string
  memberNumber: string
  levelId: 1 | 2 | 3
  stamps: Stamp[]
  krTowardsNextStamp: number
  totalSavedKr: number
  preferences: Preferences
}

type Session = {
  /** Phone number waiting for its SMS code. */
  pendingPhone: string | null
  mode: 'signup' | 'login' | null
  member: Member | null
  /** True once a new member has finished onboarding (or for returning members). */
  onboarded: boolean
}

const KEY = 'jysk-loyalty-session'
const empty: Session = { pendingPhone: null, mode: null, member: null, onboarded: false }

export const defaultPreferences: Preferences = { rooms: [], styles: [], budget: null, frequency: 1, channels: ['push'] }

function load(): Session {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...empty, ...JSON.parse(raw) } : empty
  } catch {
    return empty
  }
}

function today() {
  return new Date().toISOString().slice(0, 10)
}

function memberNumberFor(phone: string) {
  const digits = (phone.replace(/\D/g, '') + '00000000').slice(-8)
  return `4500 ${digits.slice(0, 4)} ${digits.slice(4)}`
}

type Ctx = Session & {
  startVerification: (phone: string, mode: 'signup' | 'login') => void
  verifyCode: (code: string) => boolean
  updateMember: (patch: Partial<Member>) => void
  updatePreferences: (patch: Partial<Preferences>) => void
  awardOnboardingStamp: () => void
  finishOnboarding: () => void
  logout: () => void
}

const SessionContext = createContext<Ctx | null>(null)

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSessionState] = useState<Session>(load)

  const setSession = (update: (s: Session) => Session) => {
    setSessionState((prev) => {
      const next = update(prev)
      localStorage.setItem(KEY, JSON.stringify(next))
      return next
    })
  }

  const ctx: Ctx = {
    ...session,
    startVerification: (phone, mode) => setSession((s) => ({ ...s, pendingPhone: phone, mode })),
    verifyCode: (code) => {
      if (!/^\d{6}$/.test(code) || !session.pendingPhone) return false
      const phone = session.pendingPhone
      if (session.mode === 'login') {
        // Returning member: in the prototype this is always the demo member.
        setSession(() => ({
          pendingPhone: null,
          mode: null,
          onboarded: true,
          member: { ...MOCK_MEMBER, phone, preferences: { ...defaultPreferences, rooms: ['Living room'], styles: ['Nordic'] } },
        }))
      } else {
        setSession(() => ({
          pendingPhone: null,
          mode: null,
          onboarded: false,
          member: {
            name: '',
            phone,
            memberNumber: memberNumberFor(phone),
            levelId: 1,
            stamps: [],
            krTowardsNextStamp: 0,
            totalSavedKr: 0,
            preferences: defaultPreferences,
          },
        }))
      }
      return true
    },
    updateMember: (patch) => setSession((s) => (s.member ? { ...s, member: { ...s.member, ...patch } } : s)),
    updatePreferences: (patch) =>
      setSession((s) => (s.member ? { ...s, member: { ...s.member, preferences: { ...s.member.preferences, ...patch } } } : s)),
    finishOnboarding: () => setSession((s) => ({ ...s, onboarded: true })),
    awardOnboardingStamp: () =>
      setSession((s) => {
        if (!s.member) return s
        const has = s.member.stamps.some((st) => st.source === 'onboarding')
        const stamps: Stamp[] = has ? s.member.stamps : [{ source: 'onboarding', label: 'Finished onboarding', date: today() }, ...s.member.stamps]
        return { ...s, member: { ...s.member, stamps } }
      }),
    logout: () => setSession(() => empty),
  }

  return <SessionContext.Provider value={ctx}>{children}</SessionContext.Provider>
}

export function useSession() {
  const ctx = useContext(SessionContext)
  if (!ctx) throw new Error('useSession must be used inside SessionProvider')
  return ctx
}
