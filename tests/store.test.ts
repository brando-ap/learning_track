import { beforeEach, describe, expect, it } from 'vitest'
import { useProgress } from '../src/state/store'
import { allExercises } from '../src/content'

const exercise = allExercises.find((e) => e.format === 'code')!

beforeEach(() => {
  useProgress.getState().reset()
  useProgress.setState({ adminMode: false })
})

describe('progress store', () => {
  it('awards XP once, at first pass only', () => {
    const first = useProgress.getState().recordGreen(exercise)
    expect(first).toEqual({ newlyPassed: true, xpGained: exercise.xp })
    expect(useProgress.getState().xp).toBe(exercise.xp)

    const again = useProgress.getState().recordGreen(exercise)
    expect(again).toEqual({ newlyPassed: false, xpGained: 0 })
    expect(useProgress.getState().xp).toBe(exercise.xp)
  })

  it('revealing the solution before passing forfeits XP but still passes', () => {
    useProgress.getState().revealSolution(exercise.id)
    const result = useProgress.getState().recordGreen(exercise)
    expect(result).toEqual({ newlyPassed: true, xpGained: 0 })
    expect(exercise.id in useProgress.getState().passed).toBe(true)
  })

  it('a green run advances the streak', () => {
    useProgress.getState().recordGreen(exercise)
    expect(useProgress.getState().streak.current).toBe(1)
  })
})

describe('admin mode', () => {
  beforeEach(() => useProgress.setState({ adminMode: true }))

  it('records nothing on a green run — no XP, pass, or streak', () => {
    const result = useProgress.getState().recordGreen(exercise)
    expect(result).toEqual({ newlyPassed: false, xpGained: 0 })
    const state = useProgress.getState()
    expect(state.xp).toBe(0)
    expect(state.passed).toEqual({})
    expect(state.streak.lastDay).toBeNull()
  })

  it('does not persist solution reveals or hint usage', () => {
    useProgress.getState().revealSolution(exercise.id)
    useProgress.getState().noteHint(exercise.id, 2)
    expect(useProgress.getState().revealed).toEqual({})
    expect(useProgress.getState().hintsUsed).toEqual({})
  })

  it('turning admin off restores normal recording', () => {
    useProgress.setState({ adminMode: false })
    const result = useProgress.getState().recordGreen(exercise)
    expect(result.newlyPassed).toBe(true)
    expect(useProgress.getState().xp).toBe(exercise.xp)
  })
})
