import type { Exercise, Skill } from '../domain/types'
import { skillsById } from '../content'
import { skillProgress, skillStatus } from '../domain/unlock'
import { useProgress } from '../state/store'
import { renderPrompt } from './prompt'

function formatTag(exercise: Exercise): string {
  if (exercise.format === 'code') return 'Trial'
  if (exercise.format === 'mcq') return 'Riddle'
  return 'Finale'
}

export function SkillPanel({
  skill,
  onClose,
  onOpenExercise,
  onOpenLesson,
}: {
  skill: Skill
  onClose: () => void
  onOpenExercise: (exerciseId: string) => void
  onOpenLesson: () => void
}) {
  const passed = useProgress((s) => s.passed)
  const lessonRead = useProgress((s) => s.lessonsRead[skill.id] === true)
  const adminMode = useProgress((s) => s.adminMode)
  const status = skillStatus(skill, skillsById, passed)
  const browsable = status !== 'locked' || adminMode
  const { done, total } = skillProgress(skill, passed)
  const missingPrereqs = skill.prerequisites
    .map((id) => skillsById.get(id))
    .filter((s): s is Skill => s !== undefined)
    .filter((s) => skillStatus(s, skillsById, passed) !== 'complete')

  return (
    <aside className="skill-panel" role="dialog" aria-label={skill.title}>
      <button className="panel-close" onClick={onClose} aria-label="Close">
        ✕
      </button>
      <div className="skill-panel-header">
        <span className={`skill-state skill-state-${status}`}>
          {status === 'complete' ? '❖ Complete' : status === 'locked' ? '🔒 Locked' : '◈ Open'}
        </span>
        <h2>{skill.title}</h2>
        <p className="skill-epithet">{skill.epithet}</p>
        <p className="skill-concept">{renderPrompt(skill.concept)}</p>
      </div>

      {!browsable ? (
        <div className="skill-locked-note">
          <p>The way is barred. First complete:</p>
          <ul>
            {missingPrereqs.map((p) => (
              <li key={p.id}>{p.title}</li>
            ))}
          </ul>
        </div>
      ) : (
        <>
          {status === 'locked' && (
            <p className="admin-note">⚙ Seen with admin sight — this gate is still barred for the Learner.</p>
          )}
          <button className={`lesson-row ${lessonRead ? 'is-read' : ''}`} onClick={onOpenLesson}>
            <span className="exercise-glyph" aria-hidden>
              📜
            </span>
            <span className="exercise-title">The Scroll</span>
            <span className="exercise-meta">
              <span className="exercise-tag">Lesson</span>
              <span className="lesson-read-state">{lessonRead ? '✦ studied' : 'read first'}</span>
            </span>
          </button>
          <div className="skill-progress">
            <div className="skill-progress-track">
              <div className="skill-progress-fill" style={{ width: `${(done / total) * 100}%` }} />
            </div>
            <span className="skill-progress-label">
              {done} / {total}
            </span>
          </div>
          <ul className="exercise-list">
            {skill.exercises.map((exercise) => {
              const isPassed = exercise.id in passed
              return (
                <li key={exercise.id}>
                  <button
                    className={`exercise-row ${isPassed ? 'is-passed' : ''}`}
                    onClick={() => onOpenExercise(exercise.id)}
                  >
                    <span className="exercise-glyph" aria-hidden>
                      {isPassed ? '✦' : '◇'}
                    </span>
                    <span className="exercise-title">{exercise.title}</span>
                    <span className="exercise-meta">
                      <span className="exercise-tag">{formatTag(exercise)}</span>
                      <span className="exercise-xp">{exercise.xp} XP</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </>
      )}
    </aside>
  )
}
