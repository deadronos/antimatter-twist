# Antimatter Dimensions Twist — Spec

## 1. Concept & Vision

A non-linear idle/incremental game inspired by Antimatter Dimensions, where progression flows through four parallel thematic branches rather than a single linear path. Players invest resources into Collapse, Resonance, Entropy, and Infinity branches — each with unique upgrades, challenges, and rewards — forming a meta-progression that persists across prestiges. The game feels like exploring a power tree where every choice shapes the kind of mass/scale/efficiency the player can achieve.

---

## 2. Design Language

**Aesthetic:** Dark space theme with high-contrast neon accents per branch. Clean, information-dense UI like AD but with distinct visual identity per branch.

**Color Palette:**
- Background: `#0d0d12`
- Panel: `#16161e`
- Border: `#2a2a3a`
- Text primary: `#e8e8f0`
- Text secondary: `#8888a0`
- Collapse (speed): `#ff6b35`
- Resonance (scaling): `#00d4ff`
- Entropy (efficiency): `#b366ff`
- Infinity (reach): `#39e09b`
- Antimatter: `#c678dd`

**Typography:** Monospace-inspired numeric displays for large values; clean sans-serif for UI labels.

**Spatial System:** Compact cards per branch, central display, expandable tree panels on click.

**Motion:** Subtle pulse on dimension production ticks; branch color glow on purchase; smooth number transitions.

---

## 3. Layout & Structure

```
┌─────────────────────────────────────────────────┐
│  TopBar: Antimatter | IP | Big Crunch | Settings │
├─────────────────────────────────────────────────┤
│  ┌─────────┐                                     │
│  │ Collapse│  ← Branch cards (4 total)           │
│  └─────────┘  Click → expands branch tree panel  │
│  ┌─────────┐                                     │
│  │Resonance│                                     │
│  └─────────┘                                     │
│  ┌─────────┐                                     │
│  │  Entropy│                                     │
│  └─────────┘                                     │
│  ┌─────────┐                                     │
│  │ Infinity │                                     │
│  └─────────┘                                     │
├─────────────────────────────────────────────────┤
│  Main display: current production, active         │
│  dimension tabs, challenge progress              │
└─────────────────────────────────────────────────┘
```

- **TopBar** — always visible
- **BranchSidebar** — left 4 branch cards; each expands inline or opens a panel
- **MainArea** — dimension list, production stats, active challenge
- **BranchTree** (expandable) — shows branch-specific upgrades and unlocks

---

## 4. Features & Interactions

### Core Mechanics

- **Dimensions 1–8** — bought with antimatter, generate antimatter per second
- **Autobuyers** — toggle per dimension, can be configured per branch bonus
- **Galaxies** — purchasable with antimatter, boost production
- **Dimension Boosts** — multiply all dimensions, unlock at thresholds
- **Big Crunch (Infinity prestige)** — resets all run progress, grants Infinity Points + branch memory fragments

### Branch System

Each branch has its own:
- **Upgrade tree** — 8–12 upgrades with branch-themed effects
- **Challenges** — 3 per branch, repeatable for shard rewards
- **Memory Fragments** — persist across prestige as permanent multipliers

**Collapse (orange)**
- Speed/efficiency upgrades: faster production ticks, reduced tick intervals
- Unlocks: Velocity Shards, "rush" mode that doubles tick speed temporarily

**Resonance (cyan)**
- Multiplier/synergy upgrades: cross-dimension bonuses, cascading production
- Unlocks: Harmony Shards, "resonance mode" that stacks multiply with each purchase

**Entropy (purple)**
- Cost reduction, free purchases, automation
- Unlocks: Order Shards, "equilibrium mode" that slows production but caps costs

**Infinity (green)**
- New dimension tiers, cross-branch effects
- Unlocks: Dimension Cores, "infinity mode" that lets you exceed the normal dimension cap

### Branch Memory Fragments

On prestige:
- Each branch awards a "shard" currency based on total branch investment
- Shards convert to Memory Fragments (MF) — permanent, non-resetting bonuses
- MF types: Collapse→Velocity MF, Resonance→Harmony MF, Entropy→Order MF, Infinity→Core MF
- MF bonuses are small but stack additively and drive meta-progression

### Challenges

Per branch: 3 challenges each.
- Complete challenge → earn branch-specific reward currency
- Reward currency can be spent on powerful branch upgrades

### Interactions

- **Click dimension** — buy 1
- **Shift+Click** — buy 10
- **Ctrl+Click** — buy max
- **Keyboard shortcut hints** — shown on UI
- **Hover** — tooltip with full breakdown
- **Branch card click** — expands branch upgrade panel
- **Big Crunch button** — confirms, then resets + shows summary

### State Persistence

- Auto-save to localStorage every 30 seconds
- Manual save button
- Export/import save as base64 string

---

## 5. Component Inventory

### TopBar
- Displays: Antimatter (formatted), Infinity Points, Big Crunch button, Settings icon
- States: normal, crunching (animation), settings open

### BranchCard
- Shows: branch name, color accent, shard count, MF count
- States: default, active (expanded), locked (prereq not met)
- Click → expands BranchTree

### BranchTree
- Shows: branch name + icon, upgrade list, challenge list, shard rewards spent
- States: open panel, scrollable

### DimensionRow
- Shows: dimension tier, count, production/sec, cost, autobuyer toggle
- States: normal, maxed, locked, autobuyer on/off

### UpgradeNode
- Shows: name, cost, effect description, purchased indicator
- States: locked, available, purchased, maxed

### ChallengeCard
- Shows: name, goal description, reward, complete button
- States: in-progress, completed, locked

### NumberDisplay
- Formats large numbers: e-notation, K/M/B/T/Q/U/D scaling
- Animates value changes smoothly

### SettingsPanel
- Tabs: General, Keybindings, Save/Export
- Auto-save toggle, tick speed slider, theme options, export/import

---

## 6. Technical Approach

**Stack:** React 18 + Vite + Vitest + Zustand + Immer + ESLint + TypeScript + tsgo

**Architecture:**
```
src/
  components/    # UI components (React)
  store/         # Zustand + Immer game state
  game/          # Game logic (tick loop, calculations, prestige)
  data/          # Branch/upgrade/challenge definitions (static data)
  utils/         # Number formatting, save/load, constants
  types/         # TypeScript interfaces
```

**State (Zustand + Immer):**
- `game` slice: antimatter, dimensions, galaxies, dimensionBoosts, ticks
- `branch` slice: per-branch upgrades, shards, memory fragments, challenge progress
- `meta` slice: infinity points, total play time, settings

**Game Loop:**
- `requestAnimationFrame` driving a game tick (60fps target)
- Accumulator for fixed-timestep logic (production calculated per tick)
- Pause on tab unfocus to prevent runaway ticks

**Save Format:**
```json
{
  "version": 1,
  "timestamp": 1234567890,
  "game": { ... },
  "branch": { ... },
  "meta": { ... }
}
```
Serialized to base64 for export/import.

**Testing:**
- Vitest unit tests for game calculations (production formulas, prestige math, challenge completion)
- Component tests for core UI interactions
- Integration test for save/load round-trip
