import { LEVELS, STAMPS_PER_LEVEL, type Level } from '../data/membership'

export function getLevel(id: Level['id']): Level {
  return LEVELS.find((l) => l.id === id)!
}

export function getNextLevel(id: Level['id']): Level | undefined {
  return LEVELS.find((l) => l.id === id + 1)
}

/** How many kr are still needed for the next stamp at the current level. */
export function krToNextStamp(level: Level, krTowardsNextStamp: number): number {
  return Math.max(level.krPerStamp - krTowardsNextStamp, 0)
}

/** Kr still needed to fill the level, assuming remaining stamps come from purchases. */
export function krToNextLevel(level: Level, stampsEarned: number, krTowardsNextStamp: number): number {
  const stampsLeft = STAMPS_PER_LEVEL - stampsEarned
  if (stampsLeft <= 0) return 0
  return stampsLeft * level.krPerStamp - krTowardsNextStamp
}

export function formatKr(kr: number): string {
  return `${kr.toLocaleString('da-DK')} kr.`
}
