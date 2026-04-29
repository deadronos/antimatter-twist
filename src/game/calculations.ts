import { DIMENSION_DEFS } from '../data/dimensions'
import { COST_MULTIPLIER, TICK_RATE_MS } from '../utils/constants'

export function getDimensionCost(tier: number, count: number): number {
  const def = DIMENSION_DEFS[tier - 1]
  if (!def) return 0
  return def.baseCost * Math.pow(COST_MULTIPLIER, count)
}

export function getDimensionProduction(tier: number, count: number, multiplier: number = 1): number {
  const def = DIMENSION_DEFS[tier - 1]
  if (!def || count === 0) return 0
  return def.baseProduction * count * multiplier
}

export function getTotalProduction(dimensions: { tier: number; count: number; productionMultiplier: number }[]): number {
  return dimensions.reduce((sum, dim) => {
    return sum + getDimensionProduction(dim.tier, dim.count, dim.productionMultiplier)
  }, 0)
}

/** Each dimension tier's production is multiplied by ALL lower tier counts.
 *  Dim2 rate = Dim2_count × Dim1_count × base_rate
 *  Dim3 rate = Dim3_count × Dim2_count × Dim1_count × base_rate
 *  ...
 *  Dim8 rate = Dim8_count × ... × Dim1_count × base_rate
 *  Returns total Antimatter per tick. */
export function getAntimatterPerTick(
  dimensions: { tier: number; count: number; productionMultiplier: number; baseProduction: number }[]
): number {
  let accumulator = 1 // product of all lower tier counts
  let total = 0

  for (let tier = 1; tier <= 8; tier++) {
    const dim = dimensions[tier - 1]
    if (!dim || dim.count === 0) {
      // If any tier in the chain is 0, no production from this tier or above cascades through it
      // Reset accumulator so higher tiers don't produce through a broken chain
      accumulator = 0
      continue
    }
    const production = dim.count * dim.baseProduction * dim.productionMultiplier * accumulator
    total += production
    accumulator *= dim.count
  }

  return total * TICK_RATE_MS
}