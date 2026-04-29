import { describe, it, expect } from 'vitest'
import { CHALLENGES, getChallengesForBranch } from '../../src/data/challenges'

describe('CHALLENGES', () => {
  it('has 12 total challenges', () => {
    expect(CHALLENGES).toHaveLength(12)
  })
  it('has 3 per branch', () => {
    expect(getChallengesForBranch('collapse')).toHaveLength(3)
    expect(getChallengesForBranch('resonance')).toHaveLength(3)
    expect(getChallengesForBranch('entropy')).toHaveLength(3)
    expect(getChallengesForBranch('infinity')).toHaveLength(3)
  })
})