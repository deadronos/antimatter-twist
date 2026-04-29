import type { BranchId } from '../types'

export interface UpgradeDef {
  id: string
  name: string
  description: string
  cost: number
  branch: BranchId
  effect: string
}

export const UPGRADES: UpgradeDef[] = [
  // Collapse upgrades
  { id: 'col-1', name: 'Rapid Ticks', description: 'Doubles production speed', cost: 10, branch: 'collapse', effect: 'speed' },
  { id: 'col-2', name: 'Velocity Surge', description: '+50% dimension production', cost: 50, branch: 'collapse', effect: 'production' },
  { id: 'col-3', name: 'Time Compression', description: 'Tick rate increased 2x', cost: 200, branch: 'collapse', effect: 'tickSpeed' },
  { id: 'col-4', name: 'Momentum', description: 'Galaxies are 50% cheaper', cost: 500, branch: 'collapse', effect: 'galaxyCost' },
  // Resonance upgrades
  { id: 'res-1', name: 'Harmonic Boost', description: '+25% all production', cost: 10, branch: 'resonance', effect: 'multiplier' },
  { id: 'res-2', name: 'Cross-Dimension Sync', description: 'Dimensions boost each other', cost: 75, branch: 'resonance', effect: 'synergy' },
  { id: 'res-3', name: 'Amplitude', description: 'Production multiplier x2', cost: 300, branch: 'resonance', effect: 'amp' },
  { id: 'res-4', name: 'Frequency', description: 'Unlock 2x dimension bonus', cost: 800, branch: 'resonance', effect: 'freq' },
  // Entropy upgrades
  { id: 'ent-1', name: 'Efficiency I', description: 'All costs reduced 10%', cost: 10, branch: 'entropy', effect: 'costReduce' },
  { id: 'ent-2', name: 'Efficiency II', description: 'All costs reduced 20%', cost: 100, branch: 'entropy', effect: 'costReduce2' },
  { id: 'ent-3', name: 'Free purchases', description: '1 free dimension buy per tick', cost: 400, branch: 'entropy', effect: 'freeBuy' },
  { id: 'ent-4', name: 'Automation', description: 'All autobuyers 2x faster', cost: 900, branch: 'entropy', effect: 'autoSpeed' },
  // Infinity upgrades
  { id: 'inf-1', name: 'Dimension+', description: 'Unlock tier 9 dimension', cost: 50, branch: 'infinity', effect: 'newTier' },
  { id: 'inf-2', name: 'Cross-Branch', description: 'All branches boost each other 10%', cost: 200, branch: 'infinity', effect: 'crossBoost' },
  { id: 'inf-3', name: 'Infinity Core', description: 'IP gain +50%', cost: 500, branch: 'infinity', effect: 'ipGain' },
  { id: 'inf-4', name: 'Transcend', description: 'Remove dimension tier cap', cost: 2000, branch: 'infinity', effect: 'noCap' },
]

export function getUpgradesForBranch(branchId: BranchId): UpgradeDef[] {
  return UPGRADES.filter(u => u.branch === branchId)
}