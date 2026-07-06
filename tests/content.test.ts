import { describe, expect, it } from 'vitest'
import { allExercises, skills, skillsById } from '../src/content'
import { evaluateChecks } from '../src/runner/evaluate'
import type { CodeLikeExercise, MultipleChoiceExercise } from '../src/domain/types'

const codeExercises = allExercises.filter(
  (e): e is CodeLikeExercise => e.format === 'code' || e.format === 'setpiece',
)
const mcqExercises = allExercises.filter((e): e is MultipleChoiceExercise => e.format === 'mcq')

describe('course integrity', () => {
  it('skill ids are unique', () => {
    const ids = skills.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('exercise ids are unique across the whole course', () => {
    const ids = allExercises.map((e) => e.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('every skill has at least one exercise', () => {
    for (const skill of skills) {
      expect(skill.exercises.length, `skill ${skill.id}`).toBeGreaterThan(0)
    }
  })

  it('prerequisites reference existing skills', () => {
    for (const skill of skills) {
      for (const prereq of skill.prerequisites) {
        expect(skillsById.has(prereq), `${skill.id} requires unknown skill ${prereq}`).toBe(true)
      }
    }
  })

  it('the prerequisite graph has no cycles', () => {
    const visiting = new Set<string>()
    const done = new Set<string>()
    const visit = (id: string): void => {
      if (done.has(id)) return
      expect(visiting.has(id), `cycle through ${id}`).toBe(false)
      visiting.add(id)
      for (const prereq of skillsById.get(id)?.prerequisites ?? []) visit(prereq)
      visiting.delete(id)
      done.add(id)
    }
    for (const skill of skills) visit(skill.id)
  })

  it('at least one skill has no prerequisites (an entry point)', () => {
    expect(skills.some((s) => s.prerequisites.length === 0)).toBe(true)
  })

  it('every exercise awards positive XP', () => {
    for (const ex of allExercises) {
      expect(ex.xp, `exercise ${ex.id}`).toBeGreaterThan(0)
    }
  })
})

describe('code exercises', () => {
  for (const ex of codeExercises) {
    describe(ex.id, () => {
      it('has 1-3 hints and at least one check', () => {
        expect(ex.hints.length).toBeGreaterThanOrEqual(1)
        expect(ex.hints.length).toBeLessThanOrEqual(3)
        expect(ex.checks.length).toBeGreaterThan(0)
      })

      it('solution passes its own checks', async () => {
        const result = await evaluateChecks(ex.solution, ex.checks)
        const failures = result.results
          .filter((r) => !r.pass)
          .map((r) => `${r.label}: ${r.detail ?? ''}`)
          .join('\n')
        expect(result.ok, `${result.runError ?? ''}\n${failures}`).toBe(true)
      })

      it('starter code does not already pass', async () => {
        const result = await evaluateChecks(ex.starterCode, ex.checks)
        expect(result.ok, 'the starter code already passes every check — no work to do').toBe(false)
      })
    })
  }
})

describe('lessons (the Scrolls)', () => {
  for (const skill of skills) {
    describe(skill.id, () => {
      it('has a substantial lesson with at least one interactive section', () => {
        expect(skill.lesson.length).toBeGreaterThanOrEqual(3)
        const interactive = skill.lesson.filter((s) => s.kind === 'tryit' || s.kind === 'viz')
        expect(interactive.length, 'lesson needs a tryit or a viz').toBeGreaterThanOrEqual(1)
      })

      it('every code example actually runs', async () => {
        for (const section of skill.lesson) {
          if (section.kind !== 'code' && section.kind !== 'tryit') continue
          const result = await evaluateChecks(section.code, [])
          expect(result.runError, `section code:\n${section.code}`).toBeUndefined()
        }
      })

      it('every claimed output is what the code really prints', async () => {
        for (const section of skill.lesson) {
          if (section.kind !== 'code' || !section.output) continue
          const result = await evaluateChecks(section.code, [
            { kind: 'logs', label: 'claimed output', expected: section.output },
          ])
          expect(
            result.ok,
            `lesson claims:\n${section.output.join('\n')}\nbut running:\n${section.code}\nprints:\n${result.logs.join('\n')}`,
          ).toBe(true)
        }
      })
    })
  }
})

describe('concept gating — nothing is used before it is taught', () => {
  /** Distinctive code tokens mapped to the Skill that teaches them. */
  const CONCEPT_TOKENS: { taughtIn: string; label: string; pattern: RegExp }[] = [
    { taughtIn: 'higher-order', label: 'arrow function', pattern: /=>/ },
    { taughtIn: 'array-methods', label: 'map/filter/reduce', pattern: /\.map\(|\.filter\(|\.reduce\(/ },
    {
      taughtIn: 'destructuring',
      label: 'destructuring/spread',
      pattern: /\.\.\.[A-Za-z_$[]|(?:const|let)\s*[{[]/,
    },
    { taughtIn: 'callbacks', label: 'setTimeout', pattern: /setTimeout/ },
    { taughtIn: 'promises', label: 'promise', pattern: /\bPromise\b|\.then\(|\.catch\(/ },
    { taughtIn: 'async-await', label: 'async/await', pattern: /\basync\b|\bawait\b/ },
    { taughtIn: 'error-handling', label: 'try/throw/finally', pattern: /\btry\s*\{|\bthrow\b|\bfinally\b/ },
    { taughtIn: 'classes', label: 'class', pattern: /\bclass\s+[A-Z]/ },
  ]

  function ancestorsOf(skillId: string): Set<string> {
    const seen = new Set<string>()
    const walk = (id: string) => {
      for (const prereq of skillsById.get(id)?.prerequisites ?? []) {
        if (!seen.has(prereq)) {
          seen.add(prereq)
          walk(prereq)
        }
      }
    }
    walk(skillId)
    return seen
  }

  function codeTextsOf(skill: (typeof skills)[number]): { where: string; text: string }[] {
    const texts: { where: string; text: string }[] = []
    for (const section of skill.lesson) {
      if (section.kind === 'code' || section.kind === 'tryit') {
        texts.push({ where: `lesson ${section.kind}`, text: section.code })
      }
    }
    for (const ex of skill.exercises) {
      if (ex.format === 'mcq') {
        if (ex.code) texts.push({ where: `${ex.id} code`, text: ex.code })
        continue
      }
      texts.push({ where: `${ex.id} starter`, text: ex.starterCode })
      texts.push({ where: `${ex.id} solution`, text: ex.solution })
      for (const check of ex.checks) {
        if (check.kind === 'expr') texts.push({ where: `${ex.id} check`, text: check.expr })
      }
    }
    return texts
  }

  for (const skill of skills) {
    it(`${skill.id} uses only concepts already taught`, () => {
      const allowed = ancestorsOf(skill.id)
      allowed.add(skill.id)
      for (const { where, text } of codeTextsOf(skill)) {
        for (const token of CONCEPT_TOKENS) {
          if (allowed.has(token.taughtIn)) continue
          expect(
            token.pattern.test(text),
            `${skill.id} (${where}) uses "${token.label}" (taught in ${token.taughtIn}, which is not a prerequisite):\n${text}`,
          ).toBe(false)
        }
      }
    })
  }

  it('every skill has 5-7 exercises', () => {
    for (const skill of skills) {
      expect(skill.exercises.length, skill.id).toBeGreaterThanOrEqual(5)
      expect(skill.exercises.length, skill.id).toBeLessThanOrEqual(7)
    }
  })
})

describe('multiple choice exercises', () => {
  for (const ex of mcqExercises) {
    describe(ex.id, () => {
      it('has a valid correct option and no duplicates', () => {
        expect(ex.options.length).toBeGreaterThanOrEqual(2)
        expect(ex.correctIndex).toBeGreaterThanOrEqual(0)
        expect(ex.correctIndex).toBeLessThan(ex.options.length)
        expect(new Set(ex.options).size).toBe(ex.options.length)
        expect(ex.explanation.length).toBeGreaterThan(0)
      })
    })
  }
})
