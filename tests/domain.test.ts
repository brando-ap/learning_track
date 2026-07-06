import { describe, expect, it } from 'vitest'
import { advanceStreak, displayStreak, EMPTY_STREAK, levelFromXp, levelUpCost } from '../src/domain/progress'
import { isSkillComplete, isSkillUnlocked, skillStatus } from '../src/domain/unlock'
import { skills, skillsById } from '../src/content'

describe('levels', () => {
  it('starts at level 1 with a 100 XP first rung', () => {
    expect(levelFromXp(0)).toEqual({ level: 1, intoLevel: 0, needed: 100 })
    expect(levelUpCost(1)).toBe(100)
  })

  it('crosses thresholds with rising costs', () => {
    expect(levelFromXp(99).level).toBe(1)
    expect(levelFromXp(100)).toEqual({ level: 2, intoLevel: 0, needed: 120 })
    expect(levelFromXp(219)).toEqual({ level: 2, intoLevel: 119, needed: 120 })
    expect(levelFromXp(220).level).toBe(3)
  })
})

describe('streaks', () => {
  it('a first green run starts the streak at 1', () => {
    expect(advanceStreak(EMPTY_STREAK, '2026-07-05')).toEqual({ current: 1, best: 1, lastDay: '2026-07-05' })
  })

  it('a second run the same day changes nothing', () => {
    const one = advanceStreak(EMPTY_STREAK, '2026-07-05')
    expect(advanceStreak(one, '2026-07-05')).toBe(one)
  })

  it('the next day extends; a gap resets to 1 but keeps the best', () => {
    let s = advanceStreak(EMPTY_STREAK, '2026-07-04')
    s = advanceStreak(s, '2026-07-05')
    expect(s.current).toBe(2)
    s = advanceStreak(s, '2026-07-09')
    expect(s).toEqual({ current: 1, best: 2, lastDay: '2026-07-09' })
  })

  it('handles month boundaries', () => {
    const s = advanceStreak(advanceStreak(EMPTY_STREAK, '2026-06-30'), '2026-07-01')
    expect(s.current).toBe(2)
  })

  it('displays as alive only when last run was today or yesterday', () => {
    const s = { current: 5, best: 5, lastDay: '2026-07-04' }
    expect(displayStreak(s, '2026-07-04')).toBe(5)
    expect(displayStreak(s, '2026-07-05')).toBe(5)
    expect(displayStreak(s, '2026-07-06')).toBe(0)
  })
})

describe('unlock rules', () => {
  const passAll = (...skillIds: string[]) => {
    const passed: Record<string, true> = {}
    for (const id of skillIds) {
      for (const ex of skillsById.get(id)!.exercises) passed[ex.id] = true
    }
    return passed
  }

  it('a skill with no prerequisites starts unlocked', () => {
    const entry = skills.find((s) => s.prerequisites.length === 0)!
    expect(isSkillUnlocked(entry, skillsById, {})).toBe(true)
  })

  it('completing every exercise completes the skill', () => {
    const entry = skills[0]
    expect(isSkillComplete(entry, passAll(entry.id))).toBe(true)
    expect(isSkillComplete(entry, {})).toBe(false)
  })

  it('a multi-prerequisite skill needs ALL prerequisites complete', () => {
    const crossroads = skillsById.get('conditionals')!
    expect(crossroads.prerequisites.length).toBeGreaterThan(1)
    const [first, ...rest] = crossroads.prerequisites
    expect(isSkillUnlocked(crossroads, skillsById, passAll(first))).toBe(false)
    expect(isSkillUnlocked(crossroads, skillsById, passAll(first, ...rest))).toBe(true)
  })

  it('status reads locked → unlocked → complete', () => {
    const variables = skillsById.get('variables')!
    expect(skillStatus(variables, skillsById, {})).toBe('locked')
    expect(skillStatus(variables, skillsById, passAll('first-steps'))).toBe('unlocked')
    expect(skillStatus(variables, skillsById, passAll('first-steps', 'variables'))).toBe('complete')
  })
})
