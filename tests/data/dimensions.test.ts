import { describe, it, expect } from 'vitest'
import { DIMENSION_DEFS } from '../../src/data/dimensions'

describe('DIMENSION_DEFS', () => {
  it('has 8 dimensions', () => {
    expect(DIMENSION_DEFS).toHaveLength(8)
  })
  it('tiers are 1-8', () => {
    expect(DIMENSION_DEFS.map(d => d.tier)).toEqual([1,2,3,4,5,6,7,8])
  })
  it('base costs scale correctly', () => {
    for (let i = 1; i < DIMENSION_DEFS.length; i++) {
      expect(DIMENSION_DEFS[i].baseCost).toBeGreaterThan(DIMENSION_DEFS[i-1].baseCost)
    }
  })
})
