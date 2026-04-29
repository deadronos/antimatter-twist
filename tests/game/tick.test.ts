import { describe, it, expect } from 'vitest'
import { tick } from '../../src/game/tick'
import { TICK_RATE_MS } from '../../src/utils/constants'

describe('tick', () => {
  it('increments antimatter by production * tickRate', () => {
    const state = { antimatter: 0, isPaused: false }
    const result = tick(state, 10)
    expect(result).toBeCloseTo(10 * TICK_RATE_MS)
  })
  it('skips when paused', () => {
    const state = { antimatter: 100, isPaused: true }
    const result = tick(state, 10)
    expect(result).toBe(100)
  })
  it('adds to existing antimatter', () => {
    const state = { antimatter: 50, isPaused: false }
    const result = tick(state, 10)
    expect(result).toBeCloseTo(50 + 10 * TICK_RATE_MS)
  })
})