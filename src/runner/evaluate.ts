import type { Check, Json } from '../domain/types'

export interface CheckResult {
  label: string
  pass: boolean
  detail?: string
  /** The value an 'expr' check actually produced, when it is JSON-representable. */
  got?: Json
}

export interface RunResult {
  /** True when the code ran without throwing AND every check passed. */
  ok: boolean
  /** Set when the code itself failed to parse or threw at the top level. */
  runError?: string
  /** Everything the code printed via console.log/info/warn/error. */
  logs: string[]
  results: CheckResult[]
}

function jsonSafe(value: unknown): Json | undefined {
  try {
    const encoded = JSON.stringify(value)
    return encoded === undefined ? undefined : (JSON.parse(encoded) as Json)
  } catch {
    return undefined
  }
}

/** Format a runtime value the way it should appear in captured console output. */
export function formatValue(value: unknown): string {
  if (typeof value === 'string') return value
  if (value === undefined) return 'undefined'
  if (value === null) return 'null'
  if (typeof value === 'function') return '[function]'
  if (Array.isArray(value) || (typeof value === 'object' && value !== null)) {
    try {
      return JSON.stringify(value)
    } catch {
      return String(value)
    }
  }
  return String(value)
}

/** Display form used in check details (strings get quotes so "5" and 5 look different). */
export function displayValue(value: unknown): string {
  if (typeof value === 'string') return JSON.stringify(value)
  return formatValue(value)
}

function deepEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true
  if (typeof a !== typeof b) return false
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((v, i) => deepEqual(v, b[i]))
  }
  if (typeof a === 'object' && a !== null && b !== null && typeof b === 'object') {
    const ka = Object.keys(a as object)
    const kb = Object.keys(b as object)
    return (
      ka.length === kb.length &&
      ka.every((k) => deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]))
    )
  }
  return false
}

type ExprOutcome = { ok: true; value: unknown } | { ok: false; error: string }

function isThenable(value: unknown): value is PromiseLike<unknown> {
  return (
    (typeof value === 'object' || typeof value === 'function') &&
    value !== null &&
    typeof (value as { then?: unknown }).then === 'function'
  )
}

/** Let queued .then chains and zero-delay timers run so their logs are captured. */
async function settle(): Promise<void> {
  for (let round = 0; round < 5; round++) {
    for (let i = 0; i < 10; i++) await null
    await new Promise((resolve) => setTimeout(resolve, 0))
  }
}

/**
 * Run Learner code and evaluate its checks. Pure with respect to the host page:
 * console is shadowed, and 'expr' checks are evaluated inside the same scope,
 * after the code has run, so they can see the Learner's variables.
 *
 * The code runs inside an async wrapper, so top-level await works, promise
 * chains and zero-delay timers get to finish before checks are judged, and
 * expr checks that produce promises are awaited before comparison.
 *
 * This function has no protection against infinite loops or never-settling
 * promises — callers on the main thread must go through runCode(), which
 * wraps it in a killable Web Worker.
 */
export async function evaluateChecks(code: string, checks: Check[]): Promise<RunResult> {
  const logs: string[] = []
  const capture = (...args: unknown[]) => {
    logs.push(args.map(formatValue).join(' '))
  }
  const fakeConsole = { log: capture, info: capture, warn: capture, error: capture }

  const exprSnippets = checks.map((check) =>
    check.kind === 'expr'
      ? `(function () { try { return { ok: true, value: (${check.expr}) }; } catch (err) { return { ok: false, error: err instanceof Error ? err.message : String(err) }; } })()`
      : 'null',
  )
  const body = `"use strict";\nreturn (async () => {\n${code}\n;return [${exprSnippets.join(',')}];\n})();`

  let outcomes: (ExprOutcome | null)[]
  try {
    const fn = new Function('console', body) as (c: typeof fakeConsole) => Promise<(ExprOutcome | null)[]>
    outcomes = await fn(fakeConsole)
    await settle()
  } catch (err) {
    const message = err instanceof Error ? `${err.name}: ${err.message}` : String(err)
    return {
      ok: false,
      runError: message,
      logs,
      results: checks.map((c) => ({ label: c.label, pass: false, detail: 'Code did not finish running.' })),
    }
  }

  const results: CheckResult[] = []
  for (const [i, check] of checks.entries()) {
    if (check.kind === 'logs') {
      const pass = deepEqual(logs, check.expected)
      results.push({
        label: check.label,
        pass,
        detail: pass
          ? undefined
          : `Expected output:\n${check.expected.join('\n') || '(nothing)'}\n\nYour output:\n${logs.join('\n') || '(nothing)'}`,
      })
      continue
    }
    const outcome = outcomes[i]
    if (!outcome) {
      results.push({ label: check.label, pass: false, detail: 'Check could not be evaluated.' })
      continue
    }
    if (!outcome.ok) {
      results.push({ label: check.label, pass: false, detail: outcome.error })
      continue
    }
    let value = outcome.value
    if (isThenable(value)) {
      try {
        value = await value
      } catch (err) {
        results.push({
          label: check.label,
          pass: false,
          detail: `The promise was rejected: ${err instanceof Error ? err.message : String(err)}`,
        })
        continue
      }
    }
    const pass = deepEqual(value, check.expected)
    results.push({
      label: check.label,
      pass,
      got: jsonSafe(value),
      detail: pass ? undefined : `Expected ${displayValue(check.expected)}, got ${displayValue(value)}.`,
    })
  }

  return { ok: results.every((r) => r.pass), logs, results }
}
