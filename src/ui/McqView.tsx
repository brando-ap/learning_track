import { useState } from 'react'
import type { MultipleChoiceExercise } from '../domain/types'
import { useProgress } from '../state/store'
import { renderPrompt } from './prompt'

export function McqView({
  exercise,
  onPassed,
}: {
  exercise: MultipleChoiceExercise
  onPassed: (xpGained: number, newlyPassed: boolean) => void
}) {
  const [selected, setSelected] = useState<number | null>(null)
  const [wrongPicks, setWrongPicks] = useState<Set<number>>(new Set())
  const [solved, setSolved] = useState(false)
  const recordGreen = useProgress((s) => s.recordGreen)

  const submit = () => {
    if (selected === null || solved) return
    if (selected === exercise.correctIndex) {
      setSolved(true)
      const { xpGained, newlyPassed } = recordGreen(exercise)
      onPassed(xpGained, newlyPassed)
    } else {
      setWrongPicks((prev) => new Set(prev).add(selected))
      setSelected(null)
    }
  }

  return (
    <div className="mcq-exercise">
      <p className="exercise-prompt">{renderPrompt(exercise.prompt)}</p>
      {exercise.code && <pre className="mcq-code">{exercise.code}</pre>}
      <ul className="mcq-options" role="radiogroup" aria-label="Answers">
        {exercise.options.map((option, i) => {
          const isWrong = wrongPicks.has(i)
          const isCorrect = solved && i === exercise.correctIndex
          return (
            <li key={i}>
              <button
                role="radio"
                aria-checked={selected === i}
                className={`mcq-option ${selected === i ? 'is-selected' : ''} ${isWrong ? 'is-wrong' : ''} ${
                  isCorrect ? 'is-correct' : ''
                }`}
                disabled={solved || isWrong}
                onClick={() => setSelected(i)}
              >
                <code>{option}</code>
              </button>
            </li>
          )
        })}
      </ul>
      {!solved && (
        <div className="bench-actions">
          <button className="btn btn-primary" onClick={submit} disabled={selected === null}>
            Seal your answer
          </button>
          {wrongPicks.size > 0 && <span className="bench-status">Not that one. Try again.</span>}
        </div>
      )}
      {solved && (
        <div className="mcq-explanation">
          <span className="hint-label">Why</span>
          <p>{renderPrompt(exercise.explanation)}</p>
        </div>
      )}
    </div>
  )
}
