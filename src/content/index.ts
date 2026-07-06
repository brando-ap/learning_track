import type { Exercise, Skill, SkillId } from '../domain/types'
import { firstSteps } from './first-steps'
import { variables } from './variables'
import { numbers } from './numbers'
import { strings } from './strings'
import { conditionals } from './conditionals'
import { functions } from './functions'
import { arrays } from './arrays'
import { loops } from './loops'
import { objects } from './objects'
import { capstone } from './capstone'
import { closures } from './closures'
import { higherOrder } from './higher-order'
import { arrayMethods } from './array-methods'
import { destructuring } from './destructuring'
import { callbacks } from './callbacks'
import { promises } from './promises'
import { asyncAwait } from './async-await'
import { errorHandling } from './error-handling'
import { recursion } from './recursion'
import { classes } from './classes'

/** The whole course, in rough spine order. */
export const skills: Skill[] = [
  firstSteps,
  variables,
  numbers,
  strings,
  conditionals,
  functions,
  arrays,
  loops,
  objects,
  capstone,
  closures,
  higherOrder,
  arrayMethods,
  destructuring,
  callbacks,
  promises,
  asyncAwait,
  errorHandling,
  recursion,
  classes,
]

export const skillsById: Map<SkillId, Skill> = new Map(skills.map((s) => [s.id, s]))

export const allExercises: Exercise[] = skills.flatMap((s) => s.exercises)
