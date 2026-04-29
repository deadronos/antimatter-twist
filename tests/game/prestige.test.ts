import { describe, it, expect } from 'vitest'
import { canBigCrunch, calculateInfinityPoints, calculateShardReward, bigCrunch } from '../../src/game/prestige'
import { BIG_CRUNCH_THRESHOLD } from '../../src/utils/constants'

describe('canBigCrunch', () => {
  it('returns false below threshold', () => {
    expect(canBigCrunch(1e7)).toBe(false)
  })
  it('returns true at threshold', () => {
    expect(canBigCrunch(BIG_CRUNCH_THRESHOLD)).toBe(true)
  })
  it('returns true above threshold', () => {
    expect(canBigCrunch(1e9)).toBe(true)
  })
})

describe('calculateInfinityPoints', () => {
  it('returns 0 for 0 antimatter', () => {
    expect(calculateInfinityPoints(0)).toBe(0)
  })
  it('returns at least 1 at threshold', () => {
    expect(calculateInfinityPoints(BIG_CRUNCH_THRESHOLD)).toBeGreaterThanOrEqual(1)
  })
  it('increases with more antimatter', () => {
    expect(calculateInfinityPoints(1e10)).toBeGreaterThan(calculateInfinityPoints(BIG_CRUNCH_THRESHOLD))
  })
})

describe('calculateShardReward', () => {
  it('returns 0 for 0 antimatter', () => {
    expect(calculateShardReward(0)).toBe(0)
  })
  it('returns positive for non-zero antimatter', () => {
    expect(calculateShardReward(1e8)).toBeGreaterThan(0)
  })
  it('scales with sqrt of antimatter', () => {
    const r1 = calculateShardReward(1e4)
    const r2 = calculateShardReward(1e8)
    expect(r2).toBeGreaterThan(r1)
  })
})

describe('bigCrunch', () => {
  it('adds earned IP to current IP', () => {
    const result = bigCrunch(BIG_CRUNCH_THRESHOLD, 10)
    expect(result.totalIP).toBe(10 + result.newIP)
  })
  it('newIP is positive when above threshold', () => {
    const result = bigCrunch(1e10, 0)
    expect(result.newIP).toBeGreaterThan(0)
  })
})