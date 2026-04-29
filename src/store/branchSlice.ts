import type { StateCreator } from 'zustand'
import type { BranchId, Branch, UpgradeState, ChallengeState } from '../types'
import { BRANCHES } from '../data/branches'

export interface BranchSlice {
  collapse: Branch
  resonance: Branch
  entropy: Branch
  infinity: Branch
  addShard: (branchId: BranchId, amount: number) => void
  purchaseUpgrade: (branchId: BranchId, upgradeId: string) => void
  completeChallenge: (branchId: BranchId, challengeId: string, reward: number) => void
}

function createInitialBranch(id: BranchId): Branch {
  return {
    id,
    name: BRANCHES[id].name,
    color: BRANCHES[id].color,
    shards: 0,
    memoryFragments: 0,
    upgrades: {},
    challenges: {},
  }
}

export const createBranchSlice: StateCreator<BranchSlice> = (set) => ({
  collapse: createInitialBranch('collapse'),
  resonance: createInitialBranch('resonance'),
  entropy: createInitialBranch('entropy'),
  infinity: createInitialBranch('infinity'),

  addShard: (branchId, amount) => set((s) => {
    const branch = s[branchId]
    return { [branchId]: { ...branch, shards: branch.shards + amount } }
  }),

  purchaseUpgrade: (branchId, upgradeId) => set((s) => {
    const branch = s[branchId]
    return {
      [branchId]: {
        ...branch,
        upgrades: { ...branch.upgrades, [upgradeId]: { id: upgradeId, purchased: true, level: 1 } as UpgradeState },
      },
    }
  }),

  completeChallenge: (branchId, challengeId, reward) => set((s) => {
    const branch = s[branchId]
    const existing = branch.challenges[challengeId]
    return {
      [branchId]: {
        ...branch,
        shards: Math.max(branch.shards, reward),
        challenges: {
          ...branch.challenges,
          [challengeId]: {
            id: challengeId,
            completed: true,
            bestReward: Math.max(existing?.bestReward ?? 0, reward),
          } as ChallengeState,
        },
      },
    }
  }),
})