import { describe, it, expect } from 'vitest'
import { TICK_RATE, TICK_RATE_MS, COST_MULTIPLIER, BIG_CRUNCH_THRESHOLD } from '../../src/utils/constants'

describe('constants', () => {
  it('TICK_RATE is 50ms', () => {
    expect(TICK_RATE).toBe(50)
  })
  it('TICK_RATE_MS is 0.05', () => {
    expect(TICK_RATE_MS).toBeCloseTo(0.05)
  })
  it('COST_MULTIPLIER is ~1.189', () => {
    expect(COST_MULTIPLIER).toBeCloseTo(1.18921)
  })
  it('BIG_CRUNCH_THRESHOLD is 1e8', () => {
    expect(BIG_CRUNCH_THRESHOLD).toBe(1e8)
  })
})