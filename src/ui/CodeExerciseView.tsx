import { useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { javascript } from '@codemirror/lang-javascript'
import { oneDark } from '@codemirror/theme-one-dark'
import type { CodeLikeExercise } from '../domain/types'
import type { RunResult } from '../runner/evaluate'
import { runCode } from '../runner/runCode'
import { useProgress } from '../state/store'
import { renderPrompt } from './prompt'
import { TestResults } from './TestResults'

export function CodeExerciseView({
  exercise,
  onPassed,
  onResult,
}: {
  exercise: CodeLikeExercise
  onPassed: (xpGained: number, newlyPassed: boolean) => void
  onResult?: (result: RunResult) => void
}) {
  const [code, setCode] = useState(exercise.starterCode)
  const [result, setResult] = useState<RunResult | null>(null)
  const [running, setRunning] = useState(false)
  const [hintsShown, setHintsShown] = useState(0)
  const [confirmingReveal, setConfirmingReveal] = useState(false)
  const [adminRevealed, setAdminRevealed] = useState(false)

  const passed = useProgress((s) => exercise.id in s.passed)
  const storedRevealed = useProgress((s) => s.revealed[exercise.id] === true)
  const adminMode = useProgress((s) => s.adminMode)
  const recordGreen = useProgress((s) => s.recordGreen)
  const revealSolution = useProgress((s) => s.revealSolution)
  const noteHint = useProgress((s) => s.noteHint)
  const revealed = storedRevealed || (adminMode && adminRevealed)

  const run = async () => {
    if (running) return
    setRunning(true)
    const runResult = await runCode(code, exercise.checks)
    setResult(runResult)
    onResult?.(runResult)
    setRunning(false)
    if (runResult.ok) {
      const { xpGained, newlyPassed } = recordGreen(exercise)
      onPassed(xpGained, newlyPassed)
    }
  }

  const showNextHint = () => {
    const next = Math.min(hintsShown + 1, exercise.hints.length)
    setHintsShown(next)
    noteHint(exercise.id, next)
  }

  const confirmReveal = () => {
    if (adminMode) setAdminRevealed(true)
    else revealSolution(exercise.id)
    setConfirmingReveal(false)
  }

  return (
    <div className="code-exercise">
      <div className="exercise-brief">
        <p className="exercise-prompt">{renderPrompt(exercise.prompt)}</p>

        <div className="stuck-support">
          {exercise.hints.slice(0, hintsShown).map((hint, i) => (
            <div className="hint" key={i}>
              <span className="hint-label">Hint {i + 1}</span>
              <p>{renderPrompt(hint)}</p>
            </div>
          ))}
          <div className="stuck-actions">
            {hintsShown < exercise.hints.length && (
              <button className="btn btn-quiet" onClick={showNextHint}>
                Ask the guide ({exercise.hints.length - hintsShown} hint
                {exercise.hints.length - hintsShown === 1 ? '' : 's'} left)
              </button>
            )}
            {!revealed && !confirmingReveal && (
              <button className="btn btn-quiet btn-reveal" onClick={() => setConfirmingReveal(true)}>
                Reveal solution…
              </button>
            )}
          </div>
          {confirmingReveal && (
            <div className="reveal-confirm">
              <p>
                {adminMode
                  ? 'Admin view — nothing is recorded, and no XP is forfeited.'
                  : passed
                    ? 'You have already passed this trial — looking costs nothing.'
                    : 'Revealing the solution forfeits this trial’s XP forever. The trial will still count as passed once your code goes green.'}
              </p>
              <div className="stuck-actions">
                <button className="btn btn-danger" onClick={confirmReveal}>
                  Reveal it
                </button>
                <button className="btn btn-quiet" onClick={() => setConfirmingReveal(false)}>
                  Not yet
                </button>
              </div>
            </div>
          )}
          {revealed && (
            <div className="solution-block">
              <span className="hint-label">The chronicler&rsquo;s solution</span>
              <pre>{exercise.solution}</pre>
            </div>
          )}
        </div>
      </div>

      <div className="exercise-bench">
        <div className="editor-frame">
          <CodeMirror
            value={code}
            onChange={setCode}
            extensions={[javascript()]}
            theme={oneDark}
            height="100%"
            style={{ height: '100%' }}
          />
        </div>
        <div className="bench-actions">
          <button className="btn btn-primary" onClick={run} disabled={running}>
            {running ? 'Casting…' : '⚔ Run the code'}
          </button>
          {result && !result.ok && <span className="bench-status">Not yet — read the seals below.</span>}
        </div>
        {result && <TestResults result={result} />}
      </div>
    </div>
  )
}
