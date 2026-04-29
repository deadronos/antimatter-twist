import { DIMENSION_DEFS } from '../data/dimensions'
import { COST_MULTIPLIER, GALAXY_COST_BASE, GALAXY_COST_EXPONENT, DIMENSION_BOOST_COST_BASE, DIMENSION_BOOST_COST_EXPONENT } from '../utils/constants'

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

export function getGalaxyCost(galaxies: number): number {
  return Math.floor(GALAXY_COST_BASE * Math.pow(GALAXY_COST_EXPONENT, galaxies))
}

export function getDimensionBoostCost(boosts: number): number {
  return Math.floor(DIMENSION_BOOST_COST_BASE * Math.pow(DIMENSION_BOOST_COST_EXPONENT, boosts))
}