import type { Channel } from '../lib/session'

// Shared by onboarding and Profile so both always offer the same choices (wording from evelian's Figma, Dec 2026).
export const GOALS = ['Furnishing a new home', 'Refreshing my interior', 'Organising my space', 'Finding everyday essentials', 'Just exploring']
export const PRIORITIES = ['Affordability', 'Durability', 'Functionality', 'Aesthetics', 'Sustainability']
export const DISCOVER = ['Interior inspiration', 'Seasonal trends', 'Styling tips', 'New collections', 'Limited editions']
export const BUDGETS = ['Under 500 kr.', '500 to 2.000 kr.', 'Over 2.000 kr.']

// Slider order as designed in Figma frame "13 Sign up · stay in touch".
export const FREQ_LABELS = ['Never', 'Weekly', 'Monthly'] as const
export const TOPICS = [
  'Personalised offers & discounts',
  'Seasonal inspiration & trends',
  'Interior styling tips',
  'Membership rewards & benefits',
  'New product collections',
  'JYSK Atelier & limited editions',
  'Exclusive member events',
]
export const CHANNELS: { id: Channel; label: string }[] = [
  { id: 'push', label: 'App notifications' },
  { id: 'email', label: 'Email' },
  { id: 'sms', label: 'SMS' },
]

export function toggle<T>(list: T[], value: T) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
}
