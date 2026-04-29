export interface DimensionDef {
  tier: number
  baseCost: number
  baseProduction: number
}

export const DIMENSION_DEFS: DimensionDef[] = [
  { tier: 1, baseCost: 1,          baseProduction: 1 },
  { tier: 2, baseCost: 10,         baseProduction: 1 },
  { tier: 3, baseCost: 100,        baseProduction: 2 },
  { tier: 4, baseCost: 1000,        baseProduction: 6 },
  { tier: 5, baseCost: 10000,      baseProduction: 24 },
  { tier: 6, baseCost: 100000,     baseProduction: 120 },
  { tier: 7, baseCost: 1000000,   baseProduction: 720 },
  { tier: 8, baseCost: 10000000,  baseProduction: 5040 },
]
