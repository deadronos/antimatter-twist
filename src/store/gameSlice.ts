import type { StateCreator } from 'zustand'
import type { Dimension } from '../types'
import { DIMENSION_DEFS } from '../data/dimensions'
import { COST_MULTIPLIER } from '../utils/constants'

export interface GameSlice {
  antimatter: number
  dimensions: Dimension[]
  galaxies: number
  dimensionBoosts: number
  tick: number
  isPaused: boolean
  lastTickTime: number
  buyDimension: (tier: number, count: number) => void
  toggleAutobuyer: (tier: number) => void
  setPaused: (paused: boolean) => void
  resetRun: () => void
}

function createInitialDimensions(): Dimension[] {
  return DIMENSION_DEFS.map((def) => ({
    tier: def.tier,
    count: 0,
    baseCost: def.baseCost,
    baseProduction: def.baseProduction,
    costMultiplier: COST_MULTIPLIER,
    productionMultiplier: 1,
    autobuyer: false,
  }))
}

export const createGameSlice: StateCreator<GameSlice> = (set) => ({
  antimatter: 10,
  dimensions: createInitialDimensions(),
  galaxies: 0,
  dimensionBoosts: 0,
  tick: 0,
  isPaused: false,
  lastTickTime: Date.now(),

  buyDimension: (tier, count) => set((s) => {
    const dim = s.dimensions[tier - 1]
    const cost = Math.floor(dim.baseCost * Math.pow(dim.costMultiplier, dim.count)) * count
    if (s.antimatter < cost) return s
    return {
      antimatter: s.antimatter - cost,
      dimensions: s.dimensions.map((d, i) =>
        i === tier - 1 ? { ...d, count: d.count + count } : d
      ),
    }
  }),

  toggleAutobuyer: (tier) => set((s) => ({
    dimensions: s.dimensions.map((d, i) =>
      i === tier - 1 ? { ...d, autobuyer: !d.autobuyer } : d
    ),
  })),

  setPaused: (paused) => set({ isPaused: paused }),
  resetRun: () => set({
    antimatter: 10,
    dimensions: createInitialDimensions(),
    galaxies: 0,
    dimensionBoosts: 0,
    tick: 0,
  }),
})