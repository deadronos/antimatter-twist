import { describe, it, expect } from 'vitest'
import { BRANCHES } from '../../src/data/branches'

describe('BRANCHES', () => {
  it('has all 4 branches', () => {
    expect(Object.keys(BRANCHES)).toHaveLength(4)
  })
  it('collapse has correct color', () => {
    expect(BRANCHES.collapse.color).toBe('#ff6b35')
  })
  it('resonance has correct color', () => {
    expect(BRANCHES.resonance.color).toBe('#00d4ff')
  })
  it('entropy has correct color', () => {
    expect(BRANCHES.entropy.color).toBe('#b366ff')
  })
  it('infinity has correct color', () => {
    expect(BRANCHES.infinity.color).toBe('#39e09b')
  })
})
