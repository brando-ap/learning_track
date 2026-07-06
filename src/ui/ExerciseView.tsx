import { useState } from 'react'
import type { Exercise, Skill } from '../domain/types'
import { isSkillComplete } from '../domain/unlock'
import { useProgress } from '../state/store'
import { CodeExerciseView } from './CodeExerciseView'
import { McqView } from './McqView'
import { SetpieceView } from './setpiece/SetpieceView'

interface PassInfo {
  xpGained: number
  newlyPassed: boolean
}

export function ExerciseView({
  skill,
  exercise,
  onClose,
  onNext,
}: {
  skill: Skill
  exercise: Exercise
  onClose: () => void
  onNext: (() => void) | null
}) {
  const [passInfo, setPassInfo] = useState<PassInfo | null>(null)
  const passed = useProgress((s) => s.passed)
  const adminMode = useProgress((s) => s.adminMode)
  const skillNowComplete = isSkillComplete(skill, passed)

  const handlePassed = (xpGained: number, newlyPassed: boolean) => setPassInfo({ xpGained, newlyPassed })

  return (
    <div className="tome-backdrop" role="dialog" aria-modal="true" aria-label={exercise.title}>
      <div className="tome">
        <header className="tome-header">
          <div>
            <span className="tome-eyebrow">
              {skill.title} ·{' '}
              {exercise.format === 'code' ? 'Trial' : exercise.format === 'mcq' ? 'Riddle' : 'Finale'}
            </span>
            <h2>{exercise.title}</h2>
          </div>
          <div className="tome-header-right">
            <span className="tome-xp">{exercise.xp} XP</span>
            <button className="btn btn-quiet" onClick={onClose}>
              Return to map
            </button>
          </div>
        </header>

        <div className="tome-body">
          {exercise.format === 'code' && (
            <CodeExerciseView key={exercise.id} exercise={exercise} onPassed={handlePassed} />
          )}
          {exercise.format === 'mcq' && (
            <McqView key={exercise.id} exercise={exercise} onPassed={handlePassed} />
          )}
          {exercise.format === 'setpiece' && (
            <SetpieceView key={exercise.id} exercise={exercise} onPassed={handlePassed} />
          )}
        </div>

        {passInfo && (
          <footer className={`tome-pass ${passInfo.newlyPassed && passInfo.xpGained > 0 ? 'is-triumphant' : ''}`}>
            <span className="tome-pass-text">
              {adminMode && <>⚙ Solved in admin view — nothing is recorded.</>}
              {!adminMode && passInfo.newlyPassed && passInfo.xpGained > 0 && (
                <>
                  ✦ Trial passed — <strong>+{passInfo.xpGained} XP</strong>
                  {skillNowComplete && <> · {skill.title} complete!</>}
                </>
              )}
              {!adminMode && passInfo.newlyPassed && passInfo.xpGained === 0 && (
                <>✦ Passed, with the chronicler&rsquo;s help — no XP, but the path opens.</>
              )}
              {!adminMode && !passInfo.newlyPassed && (
                <>✦ Conquered again — replays pay no XP, but your streak burns on.</>
              )}
            </span>
            {onNext ? (
              <button className="btn btn-primary" onClick={onNext}>
                Next challenge →
              </button>
            ) : (
              <button className="btn btn-primary" onClick={onClose}>
                Return to map
              </button>
            )}
          </footer>
        )}
      </div>
    </div>
  )
}
