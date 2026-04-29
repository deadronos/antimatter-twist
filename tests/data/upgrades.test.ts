import { describe, it, expect } from 'vitest'
import { UPGRADES, getUpgradesForBranch } from '../../src/data/upgrades'

describe('UPGRADES', () => {
  it('has 16 total upgrades', () => {
    expect(UPGRADES).toHaveLength(16)
  })
  it('has 4 per branch', () => {
    expect(getUpgradesForBranch('collapse')).toHaveLength(4)
    expect(getUpgradesForBranch('resonance')).toHaveLength(4)
    expect(getUpgradesForBranch('entropy')).toHaveLength(4)
    expect(getUpgradesForBranch('infinity')).toHaveLength(4)
  })
})