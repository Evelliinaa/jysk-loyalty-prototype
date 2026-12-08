// Loyalty rules agreed with evelian (2026-12-07). Benefits are placeholder copy.
export const STAMPS_PER_LEVEL = 8

export type Level = {
  id: 1 | 2 | 3
  name: string
  krPerStamp: number
  /** JYSK tier name, shown only in the Levels and benefits list. */
  tier: string
  /** Colour indicator for that list: Basic = silver, Plus = JYSK blue, Gold = gold. */
  color: string
  benefits: string[]
}

export const LEVELS: Level[] = [
  {
    id: 1,
    name: 'Level 1',
    tier: 'Basic',
    color: '#A7ADB4',
    krPerStamp: 300,
    benefits: ['Member prices on selected products', 'Birthday surprise', 'Monthly styling challenges'],
  },
  {
    id: 2,
    name: 'Level 2',
    tier: 'Plus',
    color: '#143C8A',
    krPerStamp: 600,
    benefits: ['Everything in Basic', 'Free click & collect', 'Early access to JYSK Atelier drops'],
  },
  {
    id: 3,
    name: 'Level 3',
    tier: 'Gold',
    color: '#B8923A',
    krPerStamp: 1000,
    benefits: ['Everything in Plus', 'Free delivery', 'Member-exclusive JYSK Atelier pieces'],
  },
]

export type StampSource = 'onboarding' | 'quiz' | 'purchase' | 'review' | 'challenge'

export type Stamp = { source: StampSource; label: string; date: string }

// Mock member: finished onboarding + the quiz, and has spent a bit since.
export const MOCK_MEMBER = {
  name: 'Sofie',
  memberNumber: '4500 1234 5678',
  levelId: 1 as Level['id'],
  stamps: [
    { source: 'onboarding', label: 'Finished onboarding', date: '2026-11-02' },
    { source: 'quiz', label: 'Style quiz', date: '2026-11-05' },
  ] as Stamp[],
  krTowardsNextStamp: 180,
  totalSavedKr: 245,
}
