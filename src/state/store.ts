import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Exercise } from '../domain/types'
import { advanceStreak, EMPTY_STREAK, todayKey, type StreakState } from '../domain/progress'

export interface PassRecord {
  /** ISO timestamp of the first pass. */
  at: string
  /** XP actually awarded (0 if the Solution had been revealed first). */
  xp: number
}

interface ProgressState {
  passed: Record<string, PassRecord>
  revealed: Record<string, boolean>
  hintsUsed: Record<string, number>
  /** Skill ids whose Lesson (Scroll) the Learner has finished reading. */
  lessonsRead: Record<string, boolean>
  xp: number
  streak: StreakState
  markLessonRead: (skillId: string) => void
  /**
   * Admin Mode: every Skill is browsable and playable, and nothing records —
   * no XP, no passes, no streak, no solution-reveal forfeits. Never persisted;
   * every session starts with it off.
   */
  adminMode: boolean
  toggleAdminMode: () => void
  /**
   * Record a green run (all checks passed, or correct MCQ answer).
   * Applies the domain rules: streak advances on ANY green run; XP pays out
   * exactly once, at first pass, and is forfeited if the Solution was revealed.
   * A no-op in Admin Mode.
   */
  recordGreen: (exercise: Exercise) => { newlyPassed: boolean; xpGained: number }
  revealSolution: (exerciseId: string) => void
  noteHint: (exerciseId: string, count: number) => void
  reset: () => void
}

const initial = {
  passed: {},
  revealed: {},
  hintsUsed: {},
  lessonsRead: {},
  xp: 0,
  streak: EMPTY_STREAK,
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initial,
      adminMode: false,

      toggleAdminMode: () => set((state) => ({ adminMode: !state.adminMode })),

      markLessonRead: (skillId) => {
        if (get().adminMode) return
        set((state) => ({ lessonsRead: { ...state.lessonsRead, [skillId]: true } }))
      },

      recordGreen: (exercise) => {
        const state = get()
        if (state.adminMode) return { newlyPassed: false, xpGained: 0 }
        const streak = advanceStreak(state.streak, todayKey())
        const alreadyPassed = exercise.id in state.passed
        if (alreadyPassed) {
          set({ streak })
          return { newlyPassed: false, xpGained: 0 }
        }
        const xpGained = state.revealed[exercise.id] ? 0 : exercise.xp
        set({
          streak,
          xp: state.xp + xpGained,
          passed: {
            ...state.passed,
            [exercise.id]: { at: new Date().toISOString(), xp: xpGained },
          },
        })
        return { newlyPassed: true, xpGained }
      },

      revealSolution: (exerciseId) => {
        if (get().adminMode) return
        set((state) => ({ revealed: { ...state.revealed, [exerciseId]: true } }))
      },

      noteHint: (exerciseId, count) => {
        if (get().adminMode) return
        set((state) => ({
          hintsUsed: {
            ...state.hintsUsed,
            [exerciseId]: Math.max(state.hintsUsed[exerciseId] ?? 0, count),
          },
        }))
      },

      reset: () => set({ ...initial }),
    }),
    {
      name: 'learning-game-progress-v1',
      partialize: (state) => ({
        passed: state.passed,
        revealed: state.revealed,
        hintsUsed: state.hintsUsed,
        lessonsRead: state.lessonsRead,
        xp: state.xp,
        streak: state.streak,
      }),
    },
  ),
)
