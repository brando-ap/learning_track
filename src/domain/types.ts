export type ExerciseId = string
export type SkillId = string

/** JSON-comparable value used as the expected result of an expression check. */
export type Json = string | number | boolean | null | Json[] | { [key: string]: Json }

/**
 * A Check is one verifiable claim about the Learner's code.
 * - 'logs'  compares everything the code printed via console.log, line by line.
 * - 'expr'  evaluates a JavaScript expression *after* the Learner's code has run,
 *           in the same scope, and compares the value.
 */
export type Check =
  | { kind: 'logs'; label: string; expected: string[] }
  | { kind: 'expr'; label: string; expr: string; expected: Json }

export interface CodeExercise {
  format: 'code'
  id: ExerciseId
  title: string
  prompt: string
  starterCode: string
  checks: Check[]
  hints: string[]
  solution: string
  xp: number
}

export interface MultipleChoiceExercise {
  format: 'mcq'
  id: ExerciseId
  title: string
  prompt: string
  /** Optional code snippet shown above the options. */
  code?: string
  options: string[]
  correctIndex: number
  /** Shown after the Learner answers correctly. */
  explanation: string
  xp: number
}

/**
 * A Set-piece: a Code exercise whose results also drive a hand-crafted
 * visual scene — the code makes something happen on screen.
 */
export interface SetpieceExercise {
  format: 'setpiece'
  id: ExerciseId
  title: string
  prompt: string
  starterCode: string
  checks: Check[]
  hints: string[]
  solution: string
  xp: number
  scene: 'ford-of-three-ways'
}

export type Exercise = CodeExercise | MultipleChoiceExercise | SetpieceExercise

/** Exercises that carry code, checks, hints, and a solution. */
export type CodeLikeExercise = CodeExercise | SetpieceExercise

/** One block of a Skill's Lesson (the "Scroll" the Learner reads before the trials). */
export type LessonSection =
  | { kind: 'prose'; body: string }
  /** A static example. If `output` is given, tests verify the code really prints it. */
  | { kind: 'code'; code: string; caption?: string; output?: string[] }
  /** An editable, runnable playground seeded with `code`. */
  | { kind: 'tryit'; code: string; caption?: string }
  | { kind: 'viz'; viz: Viz }

/** Interactive visualizations available to lessons. */
export type Viz =
  | {
      type: 'variable-boxes'
      steps: { line: string; boxes: { name: string; value: string; fresh?: boolean }[] }[]
    }
  | { type: 'indexed-cells'; label: string; expr: string; items: string[] }
  | { type: 'number-forge' }
  | { type: 'branch-gate' }
  | {
      type: 'function-machine'
      name: string
      param: string
      fn: (n: number) => number | string | boolean
      inputs: number[]
    }
  | { type: 'loop-stepper'; from: number; to: number; line: (i: number) => string }
  | { type: 'object-card'; name: string; entries: { key: string; value: string }[] }

export interface Skill {
  id: SkillId
  title: string
  /** One-line fiction flavor shown under the title. */
  epithet: string
  /** Plain description of what this Skill teaches. */
  concept: string
  prerequisites: SkillId[]
  /** [x, z] position of this Skill's site on the quest map. */
  position: [number, number]
  /** The Scroll: teaching content read before the exercises. */
  lesson: LessonSection[]
  exercises: Exercise[]
}
