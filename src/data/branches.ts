import type { BranchId } from '../types'

export interface BranchDef {
  id: BranchId
  name: string
  color: string
  description: string
  shardName: string // e.g. "Velocity Shard"
  mfName: string    // e.g. "Velocity Memory Fragment"
}

export const BRANCHES: Record<BranchId, BranchDef> = {
  collapse: {
    id: 'collapse',
    name: 'Collapse',
    color: '#ff6b35',
    description: 'Speed and production acceleration',
    shardName: 'Velocity Shard',
    mfName: 'Velocity MF',
  },
  resonance: {
    id: 'resonance',
    name: 'Resonance',
    color: '#00d4ff',
    description: 'Multipliers and cross-dimension synergies',
    shardName: 'Harmony Shard',
    mfName: 'Harmony MF',
  },
  entropy: {
    id: 'entropy',
    name: 'Entropy',
    color: '#b366ff',
    description: 'Cost reduction and efficiency',
    shardName: 'Order Shard',
    mfName: 'Order MF',
  },
  infinity: {
    id: 'infinity',
    name: 'Infinity',
    color: '#39e09b',
    description: 'New dimension tiers and cross-branch reach',
    shardName: 'Dimension Core',
    mfName: 'Core MF',
  },
}
