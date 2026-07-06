import { evaluateChecks } from './evaluate'
import type { Check } from '../domain/types'

const ctx = self as unknown as {
  onmessage: ((event: MessageEvent) => void) | null
  postMessage: (message: unknown) => void
}

ctx.onmessage = async (event: MessageEvent<{ code: string; checks: Check[] }>) => {
  const { code, checks } = event.data
  ctx.postMessage(await evaluateChecks(code, checks))
}
