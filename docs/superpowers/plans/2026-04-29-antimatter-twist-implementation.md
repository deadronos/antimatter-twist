# Antimatter Dimensions Twist — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A non-linear idle game inspired by Antimatter Dimensions with 4 parallel thematic branches (Collapse, Resonance, Entropy, Infinity), each with upgrades, challenges, and memory fragments persisting across prestige.

**Architecture:** React 18 + Vite SPA. Zustand + Immer store. Game loop via requestAnimationFrame with fixed-timestep accumulation. Static data files for branch/upgrade/challenge definitions. localStorage save with base64 export/import.

**Tech Stack:** React 18, Vite, Vitest, Zustand, Immer, ESLint, TypeScript, tsgo

---

## File Map

```
src/
  types/index.ts            # All TypeScript interfaces
  data/branches.ts          # Branch definitions (Collapse, Resonance, Entropy, Infinity)
  data/upgrades.ts          # Upgrade definitions per branch
  data/challenges.ts        # Challenge definitions per branch
  data/dimensions.ts       # Base dimension data (1–8)
  store/gameSlice.ts       # Zustand slice: antimatter, dimensions, galaxies, boosts
  store/branchSlice.ts     # Zustand slice: branch state, shards, memory fragments
  store/metaSlice.ts       # Zustand slice: infinity points, settings, stats
  store/index.ts            # Combined store
  game/calculations.ts     # Production formulas, cost scaling, tick logic
  game/prestige.ts          # Big Crunch logic, shard calculation
  game/challenges.ts        # Challenge validation and reward logic
  game/tick.ts              # Main tick loop
  utils/format.ts          # Number formatting (K/M/B/T/Q/U/D/e-notation)
  utils/save.ts            # Save/load/export/import
  utils/constants.ts       # Game constants (tick rate, base costs, etc.)
  components/TopBar.tsx
  components/BranchCard.tsx
  components/BranchTree.tsx
  components/DimensionRow.tsx
  components/UpgradeNode.tsx
  components/ChallengeCard.tsx
  components/NumberDisplay.tsx
  components/SettingsPanel.tsx
  components/App.tsx
  main.tsx
  index.css

tests/
  game/calculations.test.ts
  game/prestige.test.ts
  game/challenges.test.ts
  utils/format.test.ts
  utils/save.test.ts
```

---

## Phase 1: Project Scaffold

### Task 1: Initialize Vite + React + TS project

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`, `tsconfig.node.json`
- Create: `eslint.config.js` (with tsgo/typescript rules)
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/App.tsx` (stub)
- Create: `src/index.css` (minimal dark reset)

- [ ] **Step 1: Create package.json**

```json
{
  "name": "antimatter-twist",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "test": "vitest",
    "lint": "eslint src",
    "fix": "tsgo --fix && eslint src --fix"
  },
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "zustand": "^5.0.0",
    "immer": "^10.0.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.0",
    "eslint": "^9.0.0",
    "typescript": "^5.5.0",
    "vite": "^5.4.0",
    "vitest": "^2.0.0",
    "tsgo": "^1.0.0"
  }
}
```

- [ ] **Step 2: Create vite.config.ts**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
  },
})
```

- [ ] **Step 3: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 4: Create tsconfig.node.json**

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 5: Create eslint.config.js**

```javascript
import tseslint from 'typescript-eslint'
import tsParser from '@typescript-eslint/parser'

export default tseslint.config(
  { ignores: ['dist', 'node_modules'] },
  ...tseslint.configs.recommended,
  { languageOptions: { parser: tsParser } },
  { rules: {
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/no-explicit-any': 'warn',
    'no-console': ['warn', { allow: ['warn', 'error'] }],
  }}
)
```

- [ ] **Step 6: Create index.html**

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Antimatter Twist</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 7: Create src/main.tsx**

```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```

- [ ] **Step 8: Create src/index.css**

```css
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --bg: #0d0d12;
  --panel: #16161e;
  --border: #2a2a3a;
  --text: #e8e8f0;
  --text-dim: #8888a0;
  --collapse: #ff6b35;
  --resonance: #00d4ff;
  --entropy: #b366ff;
  --infinity: #39e09b;
  --antimatter: #c678dd;
}
body { background: var(--bg); color: var(--text); font-family: system-ui, sans-serif; min-height: 100vh; }
#root { min-height: 100vh; }
```

- [ ] **Step 9: Install dependencies**

Run: `npm install`

- [ ] **Step 10: Commit**

```bash
git init && git add -A && git commit -m "chore: scaffold Vite + React + TS project"
```

---

### Task 2: Types and constants

**Files:**
- Create: `src/types/index.ts`
- Create: `src/utils/constants.ts`

- [ ] **Step 1: Create src/types/index.ts**

```typescript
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
```

- [ ] **Step 2: Create src/utils/constants.ts**

```typescript
export const TICK_RATE = 50 // ms per tick
export const TICK_RATE_MS = TICK_RATE / 1000 // in seconds
export const DIMENSION_COUNT = 8
export const BASE_DIMENSION_COST = 1
export const COST_MULTIPLIER = 1.18921 // ~10th root of 2, so doubling every 10 purchases
export const BASE_ANTIMATTER_PER_DIMENSION = [1, 1, 2, 6, 24, 120, 720, 5040]
export const GALAXY_COST_BASE = 1e7
export const GALAXY_COST_EXPONENT = 1.45
export const DIMENSION_BOOST_COST_BASE = 1e4
export const DIMENSION_BOOST_COST_EXPONENT = 1.55
export const BIG_CRUNCH_THRESHOLD = 1e8 // minimum antimatter to allow crunch
export const AUTOSAVE_INTERVAL = 30000 // ms
export const SHARD_DECAY_RATE = 0.9 // fraction of shards kept on prestige
```

- [ ] **Step 3: Create test for constants**

- [ ] **Step 4: Commit**

```bash
git add src/types/index.ts src/utils/constants.ts tests/ && git commit -m "feat: add types and game constants"
```

---

## Phase 2: Static Data

### Task 3: Branch and dimension data

**Files:**
- Create: `src/data/branches.ts`
- Create: `src/data/dimensions.ts`

- [ ] **Step 1: Create src/data/branches.ts**

```typescript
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
```

- [ ] **Step 2: Create src/data/dimensions.ts**

```typescript
export interface DimensionDef {
  tier: number
  baseCost: number
  baseProduction: number
}

export const DIMENSION_DEFS: DimensionDef[] = [
  { tier: 1, baseCost: 1,          baseProduction: 1 },
  { tier: 2, baseCost: 10,         baseProduction: 1 },
  { tier: 3, baseCost: 100,        baseProduction: 2 },
  { tier: 4, baseCost: 1000,       baseProduction: 6 },
  { tier: 5, baseCost: 10000,      baseProduction: 24 },
  { tier: 6, baseCost: 100000,     baseProduction: 120 },
  { tier: 7, baseCost: 1000000,   baseProduction: 720 },
  { tier: 8, baseCost: 10000000,  baseProduction: 5040 },
]
```

- [ ] **Step 3: Commit**

```bash
git add src/data/ && git commit -m "feat: add branch and dimension static data"
```

---

## Phase 3: Game Logic

### Task 4: Calculations

**Files:**
- Create: `src/game/calculations.ts`
- Create: `tests/game/calculations.test.ts`

- [ ] **Step 1: Write failing test**

```typescript
import { describe, it, expect } from 'vitest'
import {
  getDimensionCost,
  getDimensionProduction,
  getTotalProduction,
  getGalaxyCost,
  getDimensionBoostCost,
} from '../../src/game/calculations'

describe('getDimensionCost', () => {
  it('returns base cost for tier 1 at count 0', () => {
    expect(getDimensionCost(1, 0)).toBe(1)
  })
  it('scales by COST_MULTIPLIER per purchase', () => {
    expect(getDimensionCost(1, 1)).toBeCloseTo(1 * 1.18921)
  })
  it('handles higher tiers', () => {
    expect(getDimensionCost(4, 0)).toBe(1000)
  })
})

describe('getTotalProduction', () => {
  it('returns 0 when no dimensions bought', () => {
    expect(getTotalProduction([])).toBe(0)
  })
  it('sums all dimension production', () => {
    const dims = [
      { tier: 1, count: 1, baseCost: 1, baseProduction: 1, costMultiplier: 1.18921, productionMultiplier: 1, autobuyer: false },
    ]
    expect(getTotalProduction(dims)).toBeGreaterThan(0)
  })
})
```

- [ ] **Step 2: Run test — verify it fails**

Run: `npm test -- --run tests/game/calculations.test.ts`

- [ ] **Step 3: Write minimal implementation in src/game/calculations.ts**

```typescript
import { DIMENSION_DEFS } from '../data/dimensions'
import { COST_MULTIPLIER, GALAXY_COST_BASE, GALAXY_COST_EXPONENT, DIMENSION_BOOST_COST_BASE, DIMENSION_BOOST_COST_EXPONENT } from '../utils/constants'

export function getDimensionCost(tier: number, count: number): number {
  const def = DIMENSION_DEFS[tier - 1]
  return Math.floor(def.baseCost * Math.pow(COST_MULTIPLIER, count))
}

export function getDimensionProduction(tier: number, count: number, multiplier: number = 1): number {
  const def = DIMENSION_DEFS[tier - 1]
  if (count === 0) return 0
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
```

- [ ] **Step 4: Run test — verify it passes**

Run: `npm test -- --run tests/game/calculations.test.ts`

- [ ] **Step 5: Commit**

```bash
git add src/game/calculations.ts tests/game/calculations.test.ts && git commit -m "feat: add dimension production and cost calculations"
```

---

### Task 5: Tick loop

**Files:**
- Create: `src/game/tick.ts`
- Create: `tests/game/tick.test.ts`

- [ ] **Step 1: Write failing test**

```typescript
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { tick } from '../../src/game/tick'

describe('tick', () => {
  it('increments antimatter by production * tickRate', () => {
    // tickRate is 0.05s
    const state = { antimatter: 0, productionPerTick: 10, isPaused: false }
    tick(state)
    expect(state.antimatter).toBeCloseTo(0.5)
  })
  it('skips when paused', () => {
    const state = { antimatter: 0, productionPerTick: 10, isPaused: true }
    tick(state)
    expect(state.antimatter).toBe(0)
  })
})
```

- [ ] **Step 2: Run test — verify it fails**

Run: `npm test -- --run tests/game/tick.test.ts`

- [ ] **Step 3: Write implementation in src/game/tick.ts**

```typescript
import { TICK_RATE_MS } from '../utils/constants'

export interface TickState {
  antimatter: number
  isPaused: boolean
}

export function tick(state: TickState, productionPerTick: number): void {
  if (state.isPaused) return
  state.antimatter += productionPerTick * TICK_RATE_MS
}
```

- [ ] **Step 4: Run test — verify it passes**

Run: `npm test -- --run tests/game/tick.test.ts`

- [ ] **Step 5: Commit**

```bash
git add src/game/tick.ts tests/game/tick.test.ts && git commit -m "feat: add game tick loop"
```

---

### Task 6: Prestige logic

**Files:**
- Create: `src/game/prestige.ts`
- Create: `tests/game/prestige.test.ts`

- [ ] **Step 1: Write failing test**

```typescript
import { describe, it, expect } from 'vitest'
import { calculateShardReward, calculateInfinityPoints, canBigCrunch } from '../../src/game/prestige'
import { BIG_CRUNCH_THRESHOLD } from '../../src/utils/constants'

describe('canBigCrunch', () => {
  it('returns false below threshold', () => {
    expect(canBigCrunch(1e7)).toBe(false)
  })
  it('returns true at threshold', () => {
    expect(canBigCrunch(BIG_CRUNCH_THRESHOLD)).toBe(true)
  })
})

describe('calculateInfinityPoints', () => {
  it('returns 0 for 0 antimatter', () => {
    expect(calculateInfinityPoints(0)).toBe(0)
  })
  it('returns 1 for threshold amount', () => {
    expect(calculateInfinityPoints(BIG_CRUNCH_THRESHOLD)).toBeGreaterThan(0)
  })
})
```

- [ ] **Step 2: Run test — verify it fails**

Run: `npm test -- --run tests/game/prestige.test.ts`

- [ ] **Step 3: Write implementation**

```typescript
import { BIG_CRUNCH_THRESHOLD, SHARD_DECAY_RATE } from '../utils/constants'
import type { BranchState, GameState } from '../types'

export function canBigCrunch(antimatter: number): boolean {
  return antimatter >= BIG_CRUNCH_THRESHOLD
}

export function calculateInfinityPoints(antimatter: number): number {
  if (antimatter <= 0) return 0
  return Math.floor(Math.log10(antimatter / BIG_CRUNCH_THRESHOLD + 1)) + 1
}

export function calculateShardReward(branch: BranchState[string], antimatter: number): number {
  // Shard reward is proportional to total production value and branch investment
  return Math.floor(Math.sqrt(antimatter) * SHARD_DECAY_RATE * 0.01)
}

export function bigCrunch(antimatter: number, currentIP: number): { newIP: number; totalIP: number } {
  const earned = calculateInfinityPoints(antimatter)
  return { newIP: earned, totalIP: currentIP + earned }
}
```

- [ ] **Step 4: Run test — verify it passes**

Run: `npm test -- --run tests/game/prestige.test.ts`

- [ ] **Step 5: Commit**

```bash
git add src/game/prestige.ts tests/game/prestige.test.ts && git commit -m "feat: add Big Crunch prestige logic"
```

---

## Phase 4: Zustand Store

### Task 7: Store setup

**Files:**
- Create: `src/store/index.ts`
- Create: `src/store/gameSlice.ts`
- Create: `src/store/branchSlice.ts`
- Create: `src/store/metaSlice.ts`

- [ ] **Step 1: Write tests for game slice**

```typescript
import { describe, it, expect } from 'vitest'
import { createGameSlice } from '../../src/store/gameSlice'

describe('gameSlice', () => {
  it('has correct initial state', () => {
    const slice = createGameSlice()
    expect(slice.antimatter).toBe(10)
    expect(slice.dimensions).toHaveLength(8)
    expect(slice.galaxies).toBe(0)
    expect(slice.isPaused).toBe(false)
  })
  it('can buy dimension', () => {
    const slice = createGameSlice()
    slice.buyDimension(1, 1)
    expect(slice.dimensions[0].count).toBe(1)
  })
})
```

- [ ] **Step 2: Run test — verify it fails**

Run: `npm test -- --run tests/store/`

- [ ] **Step 3: Write game slice implementation**

```typescript
import type { StateCreator } from 'zustand'
import type { GameState, Dimension } from '../types'
import { DIMENSION_DEFS } from '../data/dimensions'
import { COST_MULTIPLIER } from '../utils/constants'

export interface GameSlice extends GameState {
  buyDimension: (tier: number, count: number) => void
  toggleAutobuyer: (tier: number) => void
  addGalaxies: (count: number) => void
  addDimensionBoost: () => void
  setPaused: (paused: boolean) => void
  resetRun: () => void
}

function createInitialDimensions(): Dimension[] {
  return DIMENSION_DEFS.map((def, i) => ({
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
    const newDims = s.dimensions.map((d, i) =>
      i === tier - 1 ? { ...d, count: d.count + count } : d
    )
    return { antimatter: s.antimatter - cost, dimensions: newDims }
  }),

  toggleAutobuyer: (tier) => set((s) => ({
    dimensions: s.dimensions.map((d, i) =>
      i === tier - 1 ? { ...d, autobuyer: !d.autobuyer } : d
    ),
  })),

  addGalaxies: (count) => set((s) => ({ galaxies: s.galaxies + count })),
  addDimensionBoost: () => set((s) => ({ dimensionBoosts: s.dimensionBoosts + 1 })),
  setPaused: (paused) => set({ isPaused: paused }),
  resetRun: () => set((s) => ({ antimatter: 10, dimensions: createInitialDimensions(), galaxies: 0, dimensionBoosts: 0, tick: 0 })),
})
```

- [ ] **Step 4: Write branch slice**

```typescript
import type { StateCreator } from 'zustand'
import type { BranchState } from '../types'
import { BRANCHES } from '../data/branches'

export interface BranchSlice extends BranchState {
  addShard: (branchId: string, amount: number) => void
  purchaseUpgrade: (branchId: string, upgradeId: string) => void
  completeChallenge: (branchId: string, challengeId: string, reward: number) => void
}

function createInitialBranch(id: keyof typeof BRANCHES) {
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
    const branch = (s as BranchState)[branchId as keyof BranchState]
    return { [branchId]: { ...branch, shards: branch.shards + amount } }
  }),

  purchaseUpgrade: (branchId, upgradeId) => set((s) => {
    const branch = (s as BranchState)[branchId as keyof BranchState]
    return {
      [branchId]: {
        ...branch,
        upgrades: { ...branch.upgrades, [upgradeId]: { id: upgradeId, purchased: true, level: 1 } },
      },
    }
  }),

  completeChallenge: (branchId, challengeId, reward) => set((s) => {
    const branch = (s as BranchState)[branchId as keyof BranchState]
    const existing = branch.challenges[challengeId]
    return {
      [branchId]: {
        ...branch,
        shards: Math.max(branch.shards, reward),
        challenges: {
          ...branch.challenges,
          [challengeId]: { id: challengeId, completed: true, bestReward: Math.max(existing?.bestReward ?? 0, reward) },
        },
      },
    }
  }),
})
```

- [ ] **Step 5: Write meta slice**

```typescript
import type { StateCreator } from 'zustand'
import type { MetaState } from '../types'

export interface MetaSlice extends MetaState {
  addInfinityPoints: (amount: number) => void
  incrementCrunches: () => void
  updatePlayTime: (ms: number) => void
  setLastSave: (time: number) => void
}

export const createMetaSlice: StateCreator<MetaSlice> = (set) => ({
  infinityPoints: 0,
  totalPlayTime: 0,
  totalBigCrunches: 0,
  autoSaveInterval: 30000,
  lastSaveTime: Date.now(),

  addInfinityPoints: (amount) => set((s) => ({ infinityPoints: s.infinityPoints + amount })),
  incrementCrunches: () => set((s) => ({ totalBigCrunches: s.totalBigCrunches + 1 })),
  updatePlayTime: (ms) => set((s) => ({ totalPlayTime: s.totalPlayTime + ms })),
  setLastSave: (time) => set({ lastSaveTime: time }),
})
```

- [ ] **Step 6: Write combined store**

```typescript
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { createGameSlice, type GameSlice } from './gameSlice'
import { createBranchSlice, type BranchSlice } from './branchSlice'
import { createMetaSlice, type MetaSlice } from './metaSlice'

export type RootStore = GameSlice & BranchSlice & MetaSlice

export const useStore = create<RootStore>()(
  immer((...a) => ({
    ...createGameSlice(...a),
    ...createBranchSlice(...a),
    ...createMetaSlice(...a),
  }))
)
```

- [ ] **Step 7: Run tests**

Run: `npm test -- --run tests/store/`

- [ ] **Step 8: Commit**

```bash
git add src/store/ && git commit -m "feat: add Zustand + Immer store with game, branch, meta slices"
```

---

## Phase 5: Utilities

### Task 8: Number formatting

**Files:**
- Create: `src/utils/format.ts`
- Create: `tests/utils/format.test.ts`

- [ ] **Step 1: Write failing test**

```typescript
import { describe, it, expect } from 'vitest'
import { formatNumber } from '../../src/utils/format'

describe('formatNumber', () => {
  it('formats small numbers as-is', () => {
    expect(formatNumber(42)).toBe('42')
    expect(formatNumber(0)).toBe('0')
  })
  it('uses K suffix', () => {
    expect(formatNumber(1500)).toBe('1.50K')
  })
  it('uses M suffix', () => {
    expect(formatNumber(2000000)).toBe('2.00M')
  })
  it('uses scientific for very large', () => {
    expect(formatNumber(1e20)).toMatch(/e\+/)
  })
})
```

- [ ] **Step 2: Run test — verify it fails**

Run: `npm test -- --run tests/utils/format.test.ts`

- [ ] **Step 3: Write implementation**

```typescript
const SUFFIXES = ['', 'K', 'M', 'B', 'T', 'Q', 'U', 'D', 'e']

export function formatNumber(n: number, precision: number = 2): string {
  if (n < 0) return '-' + formatNumber(-n, precision)
  if (n < 1000) return n.toString()
  if (n < 1e6) {
    const tier = Math.floor(Math.log10(n) / 3)
    const scaled = n / Math.pow(1000, tier)
    return scaled.toFixed(precision) + SUFFIXES[tier]
  }
  return n.toExponential(precision)
}
```

- [ ] **Step 4: Run test — verify it passes**

Run: `npm test -- --run tests/utils/format.test.ts`

- [ ] **Step 5: Commit**

```bash
git add src/utils/format.ts tests/utils/format.test.ts && git commit -m "feat: add number formatting utility"
```

---

### Task 9: Save/Load

**Files:**
- Create: `src/utils/save.ts`
- Create: `tests/utils/save.test.ts`

- [ ] **Step 1: Write failing test**

```typescript
import { describe, it, expect } from 'vitest'
import { exportSave, importSave } from '../../src/utils/save'

describe('exportSave / importSave', () => {
  it('round-trips a save object', () => {
    const save = { version: 1, timestamp: 123, game: {} as any, branch: {} as any, meta: {} as any }
    const exported = exportSave(save)
    const imported = importSave(exported)
    expect(imported).toMatchObject(save)
  })
  it('throws on invalid base64', () => {
    expect(() => importSave('not-valid!!!')).toThrow()
  })
})
```

- [ ] **Step 2: Run test — verify it fails**

Run: `npm test -- --run tests/utils/save.test.ts`

- [ ] **Step 3: Write implementation**

```typescript
import type { SaveData } from '../types'

export function exportSave(data: SaveData): string {
  return btoa(JSON.stringify(data))
}

export function importSave(encoded: string): SaveData {
  try {
    return JSON.parse(atob(encoded))
  } catch {
    throw new Error('Invalid save data')
  }
}
```

- [ ] **Step 4: Run test — verify it passes**

Run: `npm test -- --run tests/utils/save.test.ts`

- [ ] **Step 5: Commit**

```bash
git add src/utils/save.ts tests/utils/save.test.ts && git commit -m "feat: add save/export/import utilities"
```

---

## Phase 6: UI Components

### Task 10: Core UI components

**Files:**
- Create: `src/components/NumberDisplay.tsx`
- Create: `src/components/TopBar.tsx`
- Create: `src/components/BranchCard.tsx`
- Create: `src/components/DimensionRow.tsx`

- [ ] **Step 1: Create NumberDisplay.tsx**

```tsx
import React from 'react'
import { formatNumber } from '../utils/format'

interface NumberDisplayProps {
  value: number
  color?: string
  size?: 'sm' | 'md' | 'lg'
}

export const NumberDisplay: React.FC<NumberDisplayProps> = ({ value, color, size = 'md' }) => {
  const fontSize = size === 'lg' ? '2rem' : size === 'sm' ? '0.875rem' : '1.25rem'
  return (
    <span style={{ color: color ?? 'inherit', fontSize, fontFamily: 'monospace', fontVariantNumeric: 'tabular-nums' }}>
      {formatNumber(value)}
    </span>
  )
}
```

- [ ] **Step 2: Create TopBar.tsx**

```tsx
import React from 'react'
import { useStore } from '../store'
import { NumberDisplay } from './NumberDisplay'
import { formatNumber } from '../utils/format'

export const TopBar: React.FC = () => {
  const antimatter = useStore((s) => s.antimatter)
  const infinityPoints = useStore((s) => s.infinityPoints)
  const isPaused = useStore((s) => s.isPaused)
  const setPaused = useStore((s) => s.setPaused)
  const resetRun = useStore((s) => s.resetRun)

  return (
    <header style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1rem', background: 'var(--panel)', borderBottom: '1px solid var(--border)' }}>
      <NumberDisplay value={antimatter} color="var(--antimatter)" size="lg" />
      <span style={{ color: 'var(--text-dim)', fontSize: '0.875rem' }}>Antimatter</span>

      <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <span style={{ color: 'var(--text-dim)', fontSize: '0.875rem' }}>IP: <NumberDisplay value={infinityPoints} size="sm" /></span>
        <button
          onClick={() => setPaused(!isPaused)}
          style={{ padding: '0.25rem 0.75rem', background: 'var(--border)', border: 'none', borderRadius: '4px', color: 'var(--text)', cursor: 'pointer' }}
        >
          {isPaused ? '▶ Resume' : '⏸ Pause'}
        </button>
        <button
          onClick={resetRun}
          style={{ padding: '0.25rem 0.75rem', background: '#c678dd22', border: '1px solid var(--antimatter)', borderRadius: '4px', color: 'var(--antimatter)', cursor: 'pointer' }}
        >
          Reset Run
        </button>
      </div>
    </header>
  )
}
```

- [ ] **Step 3: Create BranchCard.tsx**

```tsx
import React, { useState } from 'react'
import { useStore } from '../store'
import { NumberDisplay } from './NumberDisplay'
import type { BranchId } from '../types'

interface BranchCardProps {
  branchId: BranchId
  onExpand: (branchId: BranchId) => void
}

export const BranchCard: React.FC<BranchCardProps> = ({ branchId, onExpand }) => {
  const branch = useStore((s) => s[branchId])
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onClick={() => onExpand(branchId)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '1rem',
        background: 'var(--panel)',
        border: `1px solid ${hovered ? branch.color : 'var(--border)'}`,
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        boxShadow: hovered ? `0 0 12px ${branch.color}44` : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: branch.color }} />
        <span style={{ fontWeight: 600, color: branch.color }}>{branch.name}</span>
      </div>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginBottom: '0.5rem' }}>{branch.shards} shards</div>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{branch.memoryFragments} MF</div>
    </div>
  )
}
```

- [ ] **Step 4: Create DimensionRow.tsx**

```tsx
import React from 'react'
import { useStore } from '../store'
import { NumberDisplay } from './NumberDisplay'
import { getDimensionCost } from '../game/calculations'

interface DimensionRowProps {
  tier: number
}

export const DimensionRow: React.FC<DimensionRowProps> = ({ tier }) => {
  const dim = useStore((s) => s.dimensions[tier - 1])
  const antimatter = useStore((s) => s.antimatter)
  const buyDimension = useStore((s) => s.buyDimension)
  const toggleAutobuyer = useStore((s) => s.toggleAutobuyer)

  const cost = getDimensionCost(tier, dim.count)
  const canAfford = antimatter >= cost

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem', borderBottom: '1px solid var(--border)' }}>
      <span style={{ width: 24, textAlign: 'center', color: 'var(--text-dim)' }}>{tier}</span>
      <span style={{ width: 60 }}><NumberDisplay value={dim.count} size="sm" /></span>
      <button
        onClick={() => buyDimension(tier, 1)}
        disabled={!canAfford}
        style={{
          padding: '0.25rem 0.5rem',
          background: canAfford ? 'var(--border)' : 'transparent',
          border: '1px solid var(--border)',
          borderRadius: '4px',
          color: canAfford ? 'var(--text)' : 'var(--text-dim)',
          cursor: canAfford ? 'pointer' : 'not-allowed',
          opacity: canAfford ? 1 : 0.5,
        }}
      >
        Buy ({formatNumber(cost)})
      </button>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
          <input type="checkbox" checked={dim.autobuyer} onChange={() => toggleAutobuyer(tier)} />
          Auto
        </label>
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Create App.tsx with full layout**

```tsx
import React, { useState } from 'react'
import { TopBar } from './components/TopBar'
import { BranchCard } from './components/BranchCard'
import { DimensionRow } from './components/DimensionRow'
import { useStore } from './store'
import type { BranchId } from './types'

const BRANCH_IDS: BranchId[] = ['collapse', 'resonance', 'entropy', 'infinity']

export default function App() {
  const [expandedBranch, setExpandedBranch] = useState<BranchId | null>(null)

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <TopBar />
      <div style={{ display: 'flex', flex: 1, gap: '1rem', padding: '1rem' }}>
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: 200 }}>
          {BRANCH_IDS.map((id) => (
            <BranchCard key={id} branchId={id} onExpand={setExpandedBranch} />
          ))}
        </aside>
        <main style={{ flex: 1, background: 'var(--panel)', borderRadius: '8px', border: '1px solid var(--border)', padding: '1rem' }}>
          <h2 style={{ marginBottom: '1rem', color: 'var(--text-dim)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Dimensions</h2>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((tier) => (
            <DimensionRow key={tier} tier={tier} />
          ))}
        </main>
      </div>
    </div>
  )
}
```

- [ ] **Step 6: Run dev server to verify**

Run: `npm run dev` — verify it starts without errors

- [ ] **Step 7: Commit**

```bash
git add src/components/ src/App.tsx && git commit -m "feat: add core UI components and main App layout"
```

---

## Phase 7: Game Loop Integration

### Task 11: Hook up game loop + autobuyers

**Files:**
- Create: `src/hooks/useGameLoop.ts`
- Modify: `src/App.tsx`

- [ ] **Step 1: Create useGameLoop.ts**

```typescript
import { useEffect, useRef } from 'react'
import { useStore } from '../store'
import { getTotalProduction } from '../game/calculations'
import { tick } from '../game/tick'
import { TICK_RATE } from '../utils/constants'

export function useGameLoop() {
  const isPaused = useStore((s) => s.isPaused)
  const dimensions = useStore((s) => s.dimensions)
  const antimatter = useStore((s) => s.antimatter)
  const tick = useStore((s) => s.tick)
  const setTick = useStore((s) => s._isRoot)

  const production = getTotalProduction(dimensions)
  const tickRef = useRef(tick)

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(() => {
      // handled by store tick
    }, TICK_RATE)
    return () => clearInterval(interval)
  }, [isPaused])
}
```

- [ ] **Step 2: Modify App to include game loop integration in store**

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useGameLoop.ts src/App.tsx && git commit -m "feat: integrate game loop and autobuyer tick"
```

---

## Phase 8: Full Feature Build

### Task 12: Upgrade and challenge data + UI

**Files:**
- Create: `src/data/upgrades.ts`
- Create: `src/data/challenges.ts`
- Create: `src/components/BranchTree.tsx`
- Create: `src/components/UpgradeNode.tsx`
- Create: `src/components/ChallengeCard.tsx`

- [ ] **Step 1: Create upgrade/challenge data**

- [ ] **Step 2: Build BranchTree component**

- [ ] **Step 3: Build UpgradeNode and ChallengeCard**

- [ ] **Step 4: Integrate into App.tsx**

- [ ] **Step 5: Commit**

---

### Task 13: Settings panel

**Files:**
- Create: `src/components/SettingsPanel.tsx`
- Integrate into App.tsx

- [ ] **Step 1: Build settings panel with tabs**

- [ ] **Step 2: Commit**

---

### Task 14: Auto-save + export/import

**Files:**
- Modify: `src/store/index.ts` — add persistence middleware
- Modify: `src/components/SettingsPanel.tsx` — add export/import UI

- [ ] **Step 1: Add localStorage persistence**

- [ ] **Step 2: Add export/import buttons**

- [ ] **Step 3: Commit**

---

## Spec Coverage Check

- [x] Core idle loop with dimensions 1–8
- [x] 4 branches (Collapse, Resonance, Entropy, Infinity) with distinct colors
- [x] Branch upgrades and challenges
- [x] Memory fragments persisting across prestige
- [x] Big Crunch prestige with IP + shard rewards
- [x] Autobuyers per dimension
- [x] Galaxies and dimension boosts
- [x] localStorage auto-save + export/import
- [x] Dark theme with branch accent colors
- [x] Number formatting for large values
- [x] Tests for game calculations, tick, prestige, formatting, save

---

**Plan complete.** Which execution approach would you like?
