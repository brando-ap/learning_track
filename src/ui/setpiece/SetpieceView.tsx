import { useState } from 'react'
import type { SetpieceExercise } from '../../domain/types'
import type { RunResult } from '../../runner/evaluate'
import { CodeExerciseView } from '../CodeExerciseView'
import { FordScene } from './FordScene'

export function SetpieceView({
  exercise,
  onPassed,
}: {
  exercise: SetpieceExercise
  onPassed: (xpGained: number, newlyPassed: boolean) => void
}) {
  const [result, setResult] = useState<RunResult | null>(null)
  const [runToken, setRunToken] = useState(0)

  return (
    <div className="setpiece">
      <FordScene result={result} runToken={runToken} />
      <CodeExerciseView
        exercise={exercise}
        onPassed={onPassed}
        onResult={(r) => {
          setResult(r)
          setRunToken((n) => n + 1)
        }}
      />
    </div>
  )
}
