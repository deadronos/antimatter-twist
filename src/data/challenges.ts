import type { BranchId } from '../types'

export interface ChallengeDef {
  id: string
  name: string
  description: string
  goal: number
  branch: BranchId
  reward: number
}

export const CHALLENGES: ChallengeDef[] = [
  // Collapse challenges
  { id: 'col-c1', name: 'Speed Run', description: 'Reach 1M antimatter in 60 seconds', goal: 1e6, branch: 'collapse', reward: 100 },
  { id: 'col-c2', name: 'Velocity Test', description: 'Buy 10 dimensions in 30 seconds', goal: 10, branch: 'collapse', reward: 200 },
  { id: 'col-c3', name: 'Blitz', description: 'Reach 1B antimatter in 5 minutes', goal: 1e9, branch: 'collapse', reward: 500 },
  // Resonance challenges
  { id: 'res-c1', name: 'Synergy', description: 'Have all dimensions producing simultaneously', goal: 1, branch: 'resonance', reward: 100 },
  { id: 'res-c2', name: 'Harmony', description: 'Reach 1M production/sec', goal: 1e6, branch: 'resonance', reward: 200 },
  { id: 'res-c3', name: 'Resonance Peak', description: 'Reach 1B production/sec', goal: 1e9, branch: 'resonance', reward: 500 },
  // Entropy challenges
  { id: 'ent-c1', name: 'Frugality', description: 'Reach 1M antimatter with < 10 dimension purchases', goal: 1e6, branch: 'entropy', reward: 100 },
  { id: 'ent-c2', name: 'Minimalist', description: 'Reach 1B antimatter with only tier 1-3 dims', goal: 1e9, branch: 'entropy', reward: 200 },
  { id: 'ent-c3', name: 'Efficiency Master', description: 'Reach 1T antimatter at 0 cost', goal: 1e12, branch: 'entropy', reward: 500 },
  // Infinity challenges
  { id: 'inf-c1', name: 'Infinity Shard', description: 'Earn your first 1000 IP', goal: 1000, branch: 'infinity', reward: 100 },
  { id: 'inf-c2', name: 'Transcendence', description: 'Big Crunch at 1e12 antimatter', goal: 1e12, branch: 'infinity', reward: 200 },
  { id: 'inf-c3', name: 'Beyond Infinity', description: 'Big Crunch at 1e20 antimatter', goal: 1e20, branch: 'infinity', reward: 500 },
]

export function getChallengesForBranch(branchId: BranchId): ChallengeDef[] {
  return CHALLENGES.filter(c => c.branch === branchId)
}