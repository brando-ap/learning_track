import { useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { javascript } from '@codemirror/lang-javascript'
import { oneDark } from '@codemirror/theme-one-dark'
import { runCode } from '../../runner/runCode'
import type { RunResult } from '../../runner/evaluate'

/** An editable, runnable example inside a lesson. No checks — just the console. */
export function TryIt({ initialCode }: { initialCode: string }) {
  const [code, setCode] = useState(initialCode)
  const [result, setResult] = useState<RunResult | null>(null)
  const [running, setRunning] = useState(false)

  const run = async () => {
    if (running) return
    setRunning(true)
    setResult(await runCode(code, []))
    setRunning(false)
  }

  return (
    <div className="tryit">
      <span className="tryit-label">Try it yourself — edit anything, then run it</span>
      <div className="tryit-editor">
        <CodeMirror value={code} onChange={setCode} extensions={[javascript()]} theme={oneDark} />
      </div>
      <div className="viz-controls">
        <button className="btn btn-primary" onClick={run} disabled={running}>
          {running ? 'Casting…' : 'Run it'}
        </button>
        <button
          className="btn btn-quiet"
          onClick={() => {
            setCode(initialCode)
            setResult(null)
          }}
        >
          Restore
        </button>
      </div>
      {result && (
        <div className="console-output">
          <span className="console-title">Console</span>
          <pre>
            {result.runError
              ? result.runError
              : result.logs.length > 0
                ? result.logs.join('\n')
                : '(nothing was printed — add a console.log!)'}
          </pre>
        </div>
      )}
    </div>
  )
}
