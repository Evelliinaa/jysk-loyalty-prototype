import { createContext, useContext, useState, type ReactNode } from 'react'
import { MOCK_MEMBER, type Stamp } from '../data/membership'
import { CHAIRS, type ChairId } from '../data/home'
import { MOCK_RECEIPTS, receiptTotal, type Receipt } from '../data/receipts'
import { PRODUCTS } from '../data/reels'
import { STAMPS_PER_LEVEL } from '../data/membership'
import { getLevel } from './loyalty'

/*
  Prototype login session, kept in the browser (localStorage) so the member stays logged in.
  No real SMS or backend: any 6-digit code is accepted.
*/

export type Frequency = 0 | 1 | 2 // index into FREQ_LABELS: 0 = never, 1 = weekly, 2 = monthly
export type Channel = 'push' | 'email' | 'sms'

export type Preferences = {
  goals: string[]
  priorities: string[]
  discover: string[]
  budget: string | null
  topics: string[]
  frequency: Frequency
  channels: Channel[]
}

export type Discount = { item: string; percent: number; code: string }

export type Member = {
  name: string
  phone: string
  memberNumber: string
  levelId: 1 | 2 | 3
  stamps: Stamp[]
  krTowardsNextStamp: number
  totalSavedKr: number
  preferences: Preferences
  discounts: Discount[]
  quizResult: ChairId | null
  reservedMugs: string[]
  basket: string[]
  savedLooks: string[]
  receipts: Receipt[]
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

export const defaultPreferences: Preferences = { goals: [], priorities: [], discover: [], budget: null, frequency: 1, topics: [], channels: ['push'] }

function load(): Session {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    const s: Session = { ...empty, ...JSON.parse(raw) }
    // Older saved sessions lack the step 3 fields.
    if (s.member) s.member = { ...s.member, discounts: s.member.discounts ?? [], quizResult: s.member.quizResult && s.member.quizResult in CHAIRS ? s.member.quizResult : null, reservedMugs: s.member.reservedMugs ?? [], preferences: { ...defaultPreferences, ...s.member.preferences }, basket: s.member.basket ?? [], savedLooks: s.member.savedLooks ?? [], receipts: s.member.receipts ?? [] }
    return s
  } catch {
    return empty
  }
}

function today() {
  return new Date().toISOString().slice(0, 10)
}

function memberNumberFor(phone: string) {
  const digits = phone.replace(/\D/g, '').slice(-8).padStart(8, '0')
  return `4500 ${digits.slice(0, 4)} ${digits.slice(4)}`
}

type Ctx = Session & {
  startVerification: (phone: string, mode: 'signup' | 'login') => void
  verifyCode: (code: string) => boolean
  updateMember: (patch: Partial<Member>) => void
  updatePreferences: (patch: Partial<Preferences>) => void
  awardOnboardingStamp: () => void
  completeQuiz: (chair: ChairId) => { newStamp: boolean }
  toggleReserveMug: (id: string) => void
  addToBasket: (ids: string[]) => void
  /** Set how many of one product are in the basket (0 removes it). */
  setBasketQty: (id: string, qty: number) => void
  /** Mock checkout: turns the basket into a receipt and counts the spend towards stamps. */
  checkout: () => { receipt: Receipt; stampsEarned: number } | null
  toggleSaveLook: (id: string) => void
  finishOnboarding: () => void
  logout: () => void
  deleteAccount: () => void
}

const SessionContext = createContext<Ctx | null>(null)

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSessionState] = useState<Session>(load)

  const setSession = (update: (s: Session) => Session) => {
    setSessionState((prev) => {
      const next = update(prev)
      try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* storage blocked: session lasts until reload */ }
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
          member: {
            ...MOCK_MEMBER,
            phone,
            preferences: { ...defaultPreferences, goals: ['Refreshing my interior'], priorities: ['Durability'], discover: ['Styling tips'], topics: ['Personalised offers & discounts', 'JYSK Atelier & limited editions'] },
            discounts: [{ item: CHAIRS.dining.name, percent: 15, code: 'CHAIR15-DIN' }],
            quizResult: 'dining',
            reservedMugs: [],
            basket: [],
            savedLooks: [],
            receipts: MOCK_RECEIPTS,
          },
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
            discounts: [],
            quizResult: null,
            reservedMugs: [],
            basket: [],
            savedLooks: [],
            receipts: [],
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
    completeQuiz: (chair) => {
      const m = session.member
      const newStamp = !!m && !m.stamps.some((st) => st.source === 'quiz')
      setSession((s) => {
        if (!s.member) return s
        const c = CHAIRS[chair]
        const code = `CHAIR${c.discountPct}-${chair.slice(0, 3).toUpperCase()}`
        const stamps: Stamp[] = s.member.stamps.some((st) => st.source === 'quiz')
          ? s.member.stamps
          : [...s.member.stamps, { source: 'quiz', label: 'Which chair are you? quiz', date: today() }]
        const discounts = [...s.member.discounts.filter((d) => !d.code.startsWith('CHAIR')), { item: c.name, percent: c.discountPct, code }]
        return { ...s, member: { ...s.member, stamps, discounts, quizResult: chair } }
      })
      return { newStamp }
    },
    toggleReserveMug: (id) =>
      setSession((s) => {
        if (!s.member) return s
        const r = s.member.reservedMugs
        return { ...s, member: { ...s.member, reservedMugs: r.includes(id) ? r.filter((x) => x !== id) : [...r, id] } }
      }),
    addToBasket: (ids) =>
      setSession((s) => (s.member ? { ...s, member: { ...s.member, basket: [...s.member.basket, ...ids] } } : s)),
    setBasketQty: (id, qty) =>
      setSession((s) => {
        if (!s.member) return s
        const rest = s.member.basket.filter((x) => x !== id)
        return { ...s, member: { ...s.member, basket: [...rest, ...Array(Math.max(0, qty)).fill(id)] } }
      }),
    checkout: () => {
      const m = session.member
      if (!m || m.basket.length === 0) return null
      const ids = [...new Set(m.basket)].filter((id) => PRODUCTS[id])
      const items = ids.map((id) => ({ name: PRODUCTS[id].name, qty: m.basket.filter((x) => x === id).length, price: PRODUCTS[id].price }))
      const draft: Receipt = { id: `r-${Date.now().toString().slice(-4)}`, date: today(), store: 'JYSK+ app', items, stampsEarned: 0 }
      // Every krPerStamp spent earns a stamp, up to the 8 that fill the level.
      const level = getLevel(m.levelId)
      let kr = m.krTowardsNextStamp + receiptTotal(draft)
      const stamps = [...m.stamps]
      while (kr >= level.krPerStamp && stamps.length < STAMPS_PER_LEVEL) {
        kr -= level.krPerStamp
        stamps.push({ source: 'purchase', label: 'Purchase in the app', date: today() })
      }
      const stampsEarned = stamps.length - m.stamps.length
      const receipt = { ...draft, stampsEarned }
      setSession((s) => (s.member ? { ...s, member: { ...s.member, basket: [], stamps, krTowardsNextStamp: kr, receipts: [receipt, ...s.member.receipts] } } : s))
      return { receipt, stampsEarned }
    },
    toggleSaveLook: (id) =>
      setSession((s) => {
        if (!s.member) return s
        const l = s.member.savedLooks
        return { ...s, member: { ...s.member, savedLooks: l.includes(id) ? l.filter((x) => x !== id) : [...l, id] } }
      }),
    logout: () => setSession(() => empty),
    // Prototype only: there is no backend, so deleting clears everything stored on this device.
    deleteAccount: () => setSession(() => empty),
  }

  return <SessionContext.Provider value={ctx}>{children}</SessionContext.Provider>
}

export function useSession() {
  const ctx = useContext(SessionContext)
  if (!ctx) throw new Error('useSession must be used inside SessionProvider')
  return ctx
}
