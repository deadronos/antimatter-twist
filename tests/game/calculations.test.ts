import { describe, it, expect } from 'vitest'
import {
  getDimensionCost,
  getDimensionProduction,
  getTotalProduction,
  getGalaxyCost,
  getDimensionBoostCost,
} from '../../src/game/calculations'
import { COST_MULTIPLIER, GALAXY_COST_BASE, DIMENSION_BOOST_COST_BASE } from '../../src/utils/constants'

describe('getDimensionCost', () => {
  it('returns base cost for tier 1 at count 0', () => {
    expect(getDimensionCost(1, 0)).toBe(1)
  })
  it('scales by COST_MULTIPLIER per purchase', () => {
    expect(getDimensionCost(1, 1)).toBeCloseTo(1 * COST_MULTIPLIER)
  })
  it('scales exponentially', () => {
    expect(getDimensionCost(1, 2)).toBeCloseTo(1 * COST_MULTIPLIER * COST_MULTIPLIER)
  })
  it('handles higher tiers', () => {
    expect(getDimensionCost(4, 0)).toBe(1000)
  })
  it('returns 0 for invalid tier', () => {
    expect(getDimensionCost(99, 0)).toBe(0)
  })
})

describe('getDimensionProduction', () => {
  it('returns 0 when count is 0', () => {
    expect(getDimensionProduction(1, 0)).toBe(0)
  })
  it('returns base production * count * multiplier', () => {
    expect(getDimensionProduction(1, 1, 1)).toBe(1)
  })
  it('applies multiplier', () => {
    expect(getDimensionProduction(1, 1, 2)).toBe(2)
  })
  it('handles invalid tier', () => {
    expect(getDimensionProduction(99, 1)).toBe(0)
  })
})

describe('getTotalProduction', () => {
  it('returns 0 when no dimensions', () => {
    expect(getTotalProduction([])).toBe(0)
  })
  it('sums all dimension production', () => {
    const dims = [
      { tier: 1, count: 1, productionMultiplier: 1 },
    ]
    expect(getTotalProduction(dims)).toBe(1)
  })
  it('ignores zero-count dimensions', () => {
    const dims = [
      { tier: 1, count: 0, productionMultiplier: 1 },
      { tier: 2, count: 2, productionMultiplier: 1 },
    ]
    expect(getTotalProduction(dims)).toBe(2)
  })
})

describe('getGalaxyCost', () => {
  it('returns base for 0 galaxies', () => {
    expect(getGalaxyCost(0)).toBe(GALAXY_COST_BASE)
  })
  it('increases with galaxies', () => {
    expect(getGalaxyCost(1)).toBeGreaterThan(getGalaxyCost(0))
  })
})

describe('getDimensionBoostCost', () => {
  it('returns base for 0 boosts', () => {
    expect(getDimensionBoostCost(0)).toBe(DIMENSION_BOOST_COST_BASE)
  })
  it('increases with boosts', () => {
    expect(getDimensionBoostCost(1)).toBeGreaterThan(getDimensionBoostCost(0))
  })
})