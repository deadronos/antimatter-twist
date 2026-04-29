import { TICK_RATE_MS } from '../utils/constants'

export interface TickInput {
  antimatter: number
  isPaused: boolean
}

export function tick(state: TickInput, productionPerTick: number): number {
  if (state.isPaused) return state.antimatter
  return state.antimatter + productionPerTick * TICK_RATE_MS
}