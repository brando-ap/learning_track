export interface StreakState {
  current: number
  best: number
  /** Local calendar day (YYYY-MM-DD) of the last green run, or null if never. */
  lastDay: string | null
}

export const EMPTY_STREAK: StreakState = { current: 0, best: 0, lastDay: null }

/** Local calendar day key, e.g. "2026-07-05". */
export function todayKey(date: Date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function dayAfter(dayKey: string): string {
  const [y, m, d] = dayKey.split('-').map(Number)
  const next = new Date(Date.UTC(y, m - 1, d + 1))
  const mm = String(next.getUTCMonth() + 1).padStart(2, '0')
  const dd = String(next.getUTCDate()).padStart(2, '0')
  return `${next.getUTCFullYear()}-${mm}-${dd}`
}

/** Apply a green run happening on `day` to a streak. */
export function advanceStreak(prev: StreakState, day: string): StreakState {
  if (prev.lastDay === day) return prev
  const current = prev.lastDay !== null && dayAfter(prev.lastDay) === day ? prev.current + 1 : 1
  return { current, best: Math.max(prev.best, current), lastDay: day }
}

/** A streak only *displays* as alive if the last green run was today or yesterday. */
export function displayStreak(streak: StreakState, day: string = todayKey()): number {
  if (streak.lastDay === null) return 0
  if (streak.lastDay === day || dayAfter(streak.lastDay) === day) return streak.current
  return 0
}

/** XP needed to go from level n to n+1 (levels start at 1). */
export function levelUpCost(level: number): number {
  return 100 + (level - 1) * 20
}

export interface LevelInfo {
  level: number
  /** XP earned within the current level. */
  intoLevel: number
  /** Total XP the current level requires to complete. */
  needed: number
}

export function levelFromXp(xp: number): LevelInfo {
  let level = 1
  let remaining = xp
  while (remaining >= levelUpCost(level)) {
    remaining -= levelUpCost(level)
    level += 1
  }
  return { level, intoLevel: remaining, needed: levelUpCost(level) }
}
