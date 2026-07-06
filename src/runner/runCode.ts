import type { Check } from '../domain/types'
import type { RunResult } from './evaluate'

export const RUN_TIMEOUT_MS = 2000

/**
 * Run Learner code in a fresh sandboxed Web Worker (see ADR 0001).
 * The worker is terminated on completion, error, or timeout, so a
 * `while (true) {}` costs the Learner two seconds, not the whole app.
 */
export function runCode(code: string, checks: Check[]): Promise<RunResult> {
  return new Promise((resolve) => {
    const worker = new Worker(new URL('./sandbox.worker.ts', import.meta.url), { type: 'module' })

    const finish = (result: RunResult) => {
      clearTimeout(timer)
      worker.terminate()
      resolve(result)
    }

    const timer = setTimeout(() => {
      finish({
        ok: false,
        runError: `Your code ran for more than ${RUN_TIMEOUT_MS / 1000} seconds — that usually means an infinite loop. Check the condition that is supposed to stop it.`,
        logs: [],
        results: checks.map((c) => ({ label: c.label, pass: false, detail: 'Timed out.' })),
      })
    }, RUN_TIMEOUT_MS)

    worker.onmessage = (event: MessageEvent<RunResult>) => finish(event.data)
    worker.onerror = (event) => {
      finish({
        ok: false,
        runError: event.message || 'Something went wrong while running your code.',
        logs: [],
        results: checks.map((c) => ({ label: c.label, pass: false, detail: 'Code did not finish running.' })),
      })
    }

    worker.postMessage({ code, checks })
  })
}
