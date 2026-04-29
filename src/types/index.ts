export type BranchId = 'collapse' | 'resonance' | 'entropy' | 'infinity'

export interface Dimension {
  tier: number // 1–8
  count: number
  baseCost: number
  baseProduction: number
  costMultiplier: number
  productionMultiplier: number
  autobuyer: boolean
}

export interface Branch {
  id: BranchId
  name: string
  color: string
  shards: number
  memoryFragments: number
  upgrades: Record<string, UpgradeState>
  challenges: Record<string, ChallengeState>
}

export interface UpgradeState {
  id: string
  purchased: boolean
  level: number
}

export interface ChallengeState {
  id: string
  completed: boolean
  bestReward: number
}

export interface GameState {
  antimatter: number
  dimensions: Dimension[]
  galaxies: number
  dimensionBoosts: number
  tick: number
  isPaused: boolean
  lastTickTime: number
}

export interface BranchState {
  collapse: Branch
  resonance: Branch
  entropy: Branch
  infinity: Branch
}

export interface MetaState {
  infinityPoints: number
  totalPlayTime: number
  totalBigCrunches: number
  autoSaveInterval: number
  lastSaveTime: number
}

export interface SaveData {
  version: number
  timestamp: number
  game: GameState
  branch: BranchState
  meta: MetaState
}