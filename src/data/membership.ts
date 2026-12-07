// Loyalty rules agreed with evelian (2026-12-07). Benefits are placeholder copy.
export const STAMPS_PER_LEVEL = 8

export type Level = {
  id: 1 | 2 | 3
  name: string
  krPerStamp: number
  benefits: string[]
}

export const LEVELS: Level[] = [
  {
    id: 1,
    name: 'Level 1',
    krPerStamp: 300,
    benefits: ['Member prices on selected products', 'Birthday surprise', 'Monthly styling challenges'],
  },
  {
    id: 2,
    name: 'Level 2',
    krPerStamp: 600,
    benefits: ['Everything in Level 1', 'Free click & collect', 'Early access to JYSK Atelier drops'],
  },
  {
    id: 3,
    name: 'Level 3',
    krPerStamp: 1000,
    benefits: ['Everything in Level 2', 'Free delivery', 'Member-exclusive JYSK Atelier pieces'],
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
