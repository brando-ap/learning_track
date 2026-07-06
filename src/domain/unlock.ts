import type { Skill, SkillId } from './types'

export type PassedMap = Record<string, unknown>

export function isSkillComplete(skill: Skill, passed: PassedMap): boolean {
  return skill.exercises.every((ex) => ex.id in passed)
}

/** The unlock rule, in full: a Skill is unlocked when all its Prerequisites are Complete. */
export function isSkillUnlocked(
  skill: Skill,
  skillsById: Map<SkillId, Skill>,
  passed: PassedMap,
): boolean {
  return skill.prerequisites.every((id) => {
    const prereq = skillsById.get(id)
    return prereq !== undefined && isSkillComplete(prereq, passed)
  })
}

export function skillProgress(skill: Skill, passed: PassedMap): { done: number; total: number } {
  const done = skill.exercises.filter((ex) => ex.id in passed).length
  return { done, total: skill.exercises.length }
}

export type SkillStatus = 'locked' | 'unlocked' | 'complete'

export function skillStatus(
  skill: Skill,
  skillsById: Map<SkillId, Skill>,
  passed: PassedMap,
): SkillStatus {
  if (isSkillComplete(skill, passed)) return 'complete'
  if (isSkillUnlocked(skill, skillsById, passed)) return 'unlocked'
  return 'locked'
}
