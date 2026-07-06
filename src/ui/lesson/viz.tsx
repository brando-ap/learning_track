import { useState } from 'react'
import type { Viz } from '../../domain/types'

/* Interactive lesson visualizations. Each is deliberately small: one concept,
   driven by the reader's own clicks — never an autoplaying animation. */

function VariableBoxes({ viz }: { viz: Extract<Viz, { type: 'variable-boxes' }> }) {
  const [step, setStep] = useState(0)
  const current = viz.steps[step]
  return (
    <div className="viz" aria-label="Variables as labeled boxes">
      <div className="viz-stage">
        <pre className="viz-code-line">{current.line}</pre>
        <div className="var-boxes">
          {current.boxes.map((box) => (
            <div key={box.name} className={`var-box ${box.fresh ? 'is-fresh' : ''}`}>
              <span className="var-box-name">{box.name}</span>
              <span className="var-box-value">{box.value}</span>
            </div>
          ))}
          {current.boxes.length === 0 && <span className="viz-empty">no variables yet</span>}
        </div>
      </div>
      <div className="viz-controls">
        <button className="btn btn-quiet" disabled={step === 0} onClick={() => setStep(step - 1)}>
          ← Back
        </button>
        <span className="viz-step-label">
          step {step + 1} / {viz.steps.length}
        </span>
        <button
          className="btn btn-primary"
          disabled={step === viz.steps.length - 1}
          onClick={() => setStep(step + 1)}
        >
          Step →
        </button>
      </div>
    </div>
  )
}

function IndexedCells({ viz }: { viz: Extract<Viz, { type: 'indexed-cells' }> }) {
  const [selected, setSelected] = useState<number | null>(null)
  return (
    <div className="viz" aria-label={viz.label}>
      <div className="cells-row">
        {viz.items.map((item, i) => (
          <button
            key={i}
            className={`cell ${selected === i ? 'is-selected' : ''}`}
            onClick={() => setSelected(i)}
          >
            <span className="cell-index">{i}</span>
            <span className="cell-value">{item}</span>
          </button>
        ))}
      </div>
      <p className="viz-readout">
        {selected === null ? (
          <em>Click a cell — counting starts at 0.</em>
        ) : (
          <code>
            {viz.expr}[{selected}] → {viz.items[selected]}
          </code>
        )}
      </p>
    </div>
  )
}

const FORGE_OPS = ['+', '-', '*', '/', '%'] as const

function NumberForge() {
  const [a, setA] = useState(17)
  const [b, setB] = useState(4)
  const [op, setOp] = useState<(typeof FORGE_OPS)[number]>('%')
  const result = op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : op === '/' ? a / b : a % b
  return (
    <div className="viz" aria-label="Arithmetic playground">
      <div className="forge-row">
        <input
          type="number"
          value={a}
          onChange={(e) => setA(Number(e.target.value))}
          aria-label="left number"
        />
        <div className="forge-ops" role="radiogroup" aria-label="operator">
          {FORGE_OPS.map((candidate) => (
            <button
              key={candidate}
              className={`forge-op ${op === candidate ? 'is-selected' : ''}`}
              onClick={() => setOp(candidate)}
            >
              {candidate}
            </button>
          ))}
        </div>
        <input
          type="number"
          value={b}
          onChange={(e) => setB(Number(e.target.value))}
          aria-label="right number"
        />
      </div>
      <p className="viz-readout">
        <code>
          {a} {op} {b} → {Number.isFinite(result) ? String(result) : String(result)}
        </code>
        {op === '/' && !Number.isInteger(result) && Number.isFinite(result) && (
          <span className="viz-aside"> — and Math.floor({String(result)}) → {Math.floor(result)}</span>
        )}
        {op === '%' && <span className="viz-aside"> — the remainder after dividing</span>}
      </p>
    </div>
  )
}

function BranchGate() {
  const [gold, setGold] = useState(75)
  const passes = gold >= 50
  return (
    <div className="viz" aria-label="A condition choosing between two branches">
      <label className="gate-slider">
        Your gold: <strong>{gold}</strong>
        <input
          type="range"
          min={0}
          max={100}
          value={gold}
          onChange={(e) => setGold(Number(e.target.value))}
        />
      </label>
      <pre className="gate-code">
        <span>{`if (gold >= 50) {`}</span>
        {'\n'}
        <span className={passes ? 'branch-active' : 'branch-dead'}>{`  message = "You may pass.";`}</span>
        {'\n'}
        <span>{`} else {`}</span>
        {'\n'}
        <span className={passes ? 'branch-dead' : 'branch-active'}>{`  message = "Come back richer.";`}</span>
        {'\n'}
        <span>{`}`}</span>
      </pre>
      <p className="viz-readout">
        <code>gold &gt;= 50</code> is <strong>{String(passes)}</strong> → the gatekeeper says:{' '}
        <em>{passes ? 'You may pass.' : 'Come back richer.'}</em>
      </p>
    </div>
  )
}

function FunctionMachine({ viz }: { viz: Extract<Viz, { type: 'function-machine' }> }) {
  const [input, setInput] = useState<number | null>(null)
  const output = input === null ? null : viz.fn(input)
  return (
    <div className="viz" aria-label={`The ${viz.name} function as a machine`}>
      <div className="machine-row">
        <div className="machine-inputs">
          {viz.inputs.map((candidate) => (
            <button
              key={candidate}
              className={`machine-input ${input === candidate ? 'is-selected' : ''}`}
              onClick={() => setInput(candidate)}
            >
              {candidate}
            </button>
          ))}
        </div>
        <div className="machine-body">
          <span className="machine-name">{viz.name}({viz.param})</span>
        </div>
        <div className="machine-output">{output === null ? '?' : String(output)}</div>
      </div>
      <p className="viz-readout">
        {input === null ? (
          <em>Feed the machine a number.</em>
        ) : (
          <code>
            {viz.name}({input}) → {String(output)}
          </code>
        )}
      </p>
    </div>
  )
}

function LoopStepper({ viz }: { viz: Extract<Viz, { type: 'loop-stepper' }> }) {
  const [i, setI] = useState(viz.from)
  const [lines, setLines] = useState<string[]>([])
  const running = i <= viz.to
  const step = () => {
    if (!running) return
    setLines((prev) => [...prev, viz.line(i)])
    setI(i + 1)
  }
  const reset = () => {
    setI(viz.from)
    setLines([])
  }
  return (
    <div className="viz" aria-label="Stepping through a loop by hand">
      <div className="loop-status">
        <code>i = {i}</code>
        <code>
          i &lt;= {viz.to} → <strong>{String(running)}</strong>
        </code>
        <span className="viz-aside">{running ? 'so the body runs again' : 'so the loop ends'}</span>
      </div>
      <div className="viz-controls">
        <button className="btn btn-primary" onClick={step} disabled={!running}>
          {running ? 'Run the body once →' : 'Loop finished'}
        </button>
        <button className="btn btn-quiet" onClick={reset} disabled={lines.length === 0}>
          Reset
        </button>
      </div>
      {lines.length > 0 && (
        <pre className="loop-output">{lines.join('\n')}</pre>
      )}
    </div>
  )
}

function ObjectCard({ viz }: { viz: Extract<Viz, { type: 'object-card' }> }) {
  const [selected, setSelected] = useState<string | null>(null)
  const entry = viz.entries.find((e) => e.key === selected)
  return (
    <div className="viz" aria-label={`The ${viz.name} object as a record card`}>
      <div className="object-card">
        <span className="object-card-title">{viz.name}</span>
        {viz.entries.map((row) => (
          <button
            key={row.key}
            className={`object-row ${selected === row.key ? 'is-selected' : ''}`}
            onClick={() => setSelected(row.key)}
          >
            <span className="object-key">{row.key}</span>
            <span className="object-value">{row.value}</span>
          </button>
        ))}
      </div>
      <p className="viz-readout">
        {entry ? (
          <code>
            {viz.name}.{entry.key} → {entry.value}
          </code>
        ) : (
          <em>Click a property to read it with dot notation.</em>
        )}
      </p>
    </div>
  )
}

export function VizRenderer({ viz }: { viz: Viz }) {
  switch (viz.type) {
    case 'variable-boxes':
      return <VariableBoxes viz={viz} />
    case 'indexed-cells':
      return <IndexedCells viz={viz} />
    case 'number-forge':
      return <NumberForge />
    case 'branch-gate':
      return <BranchGate />
    case 'function-machine':
      return <FunctionMachine viz={viz} />
    case 'loop-stepper':
      return <LoopStepper viz={viz} />
    case 'object-card':
      return <ObjectCard viz={viz} />
  }
}
