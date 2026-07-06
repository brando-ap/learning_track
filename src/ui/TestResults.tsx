import type { RunResult } from '../runner/evaluate'

export function TestResults({ result }: { result: RunResult }) {
  return (
    <div className="test-results">
      {result.runError && (
        <div className="run-error">
          <span className="run-error-title">The spell fizzled</span>
          <pre>{result.runError}</pre>
        </div>
      )}
      <ul className="check-list">
        {result.results.map((check, i) => (
          <li key={i} className={`check ${check.pass ? 'check-pass' : 'check-fail'}`}>
            <span className="check-glyph" aria-hidden>
              {check.pass ? '✦' : '✕'}
            </span>
            <div className="check-body">
              <span className="check-label">{check.label}</span>
              {!check.pass && check.detail && <pre className="check-detail">{check.detail}</pre>}
            </div>
          </li>
        ))}
      </ul>
      {result.logs.length > 0 && (
        <div className="console-output">
          <span className="console-title">Console</span>
          <pre>{result.logs.join('\n')}</pre>
        </div>
      )}
    </div>
  )
}
