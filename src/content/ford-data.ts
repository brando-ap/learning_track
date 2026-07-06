/**
 * The travelers of the Ford of Three Ways set-piece. The exercise's checks and
 * the 3D stage are both generated from this list, in this order — keep them
 * together so code and scene can never disagree.
 */
export type FordRoute = 'bridge' | 'ferry' | 'wait'

export interface FordTraveler {
  name: string
  weight: number
  gold: number
  expected: FordRoute
  /** Body tint on the stage. */
  color: string
}

/** Rules: weight ≤ 80 → bridge (free). Heavier → ferry if gold ≥ 5, else wait. */
export const FORD_TRAVELERS: FordTraveler[] = [
  { name: 'Mara', weight: 40, gold: 10, expected: 'bridge', color: '#c96f4a' },
  { name: 'Old Tam', weight: 60, gold: 0, expected: 'bridge', color: '#7d9c5b' },
  { name: 'Bors', weight: 95, gold: 12, expected: 'ferry', color: '#5b7d9c' },
  { name: 'Granite', weight: 80, gold: 5, expected: 'bridge', color: '#8a8577' },
  { name: 'Pippa', weight: 120, gold: 2, expected: 'wait', color: '#9c5b8d' },
]
