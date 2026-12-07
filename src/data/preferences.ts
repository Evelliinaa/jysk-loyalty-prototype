import type { Channel } from '../lib/session'

// Shared by onboarding and Profile so both always offer the same choices.
export const ROOMS = ['Living room', 'Bedroom', 'Kitchen', 'Bathroom', 'Kids room', 'Garden']
export const STYLES = ['Nordic', 'Cosy', 'Minimal', 'Natural']
export const BUDGETS = ['Under 500 kr.', '500 to 2.000 kr.', 'Over 2.000 kr.']
export const FREQ_LABELS = ['Never', 'Monthly', 'Weekly'] as const
export const CHANNELS: { id: Channel; label: string }[] = [
  { id: 'push', label: 'App' },
  { id: 'email', label: 'Email' },
  { id: 'sms', label: 'SMS' },
]

export function toggle<T>(list: T[], value: T) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
}
