import { describe, it, expect } from 'vitest'
import { exportSave, importSave } from '../../src/utils/save'
import type { SaveData } from '../../src/types'

describe('exportSave / importSave', () => {
  it('round-trips a save object', () => {
    const save: SaveData = {
      version: 1,
      timestamp: 1234567890,
      game: {
        antimatter: 100,
        dimensions: [],
        galaxies: 0,
        dimensionBoosts: 0,
        tick: 0,
        isPaused: false,
        lastTickTime: 0,
      },
      branch: {
        collapse: { id: 'collapse', name: 'Collapse', color: '#ff6b35', shards: 0, memoryFragments: 0, upgrades: {}, challenges: {} },
        resonance: { id: 'resonance', name: 'Resonance', color: '#00d4ff', shards: 0, memoryFragments: 0, upgrades: {}, challenges: {} },
        entropy: { id: 'entropy', name: 'Entropy', color: '#b366ff', shards: 0, memoryFragments: 0, upgrades: {}, challenges: {} },
        infinity: { id: 'infinity', name: 'Infinity', color: '#39e09b', shards: 0, memoryFragments: 0, upgrades: {}, challenges: {} },
      },
      meta: {
        infinityPoints: 50,
        totalPlayTime: 0,
        totalBigCrunches: 1,
        autoSaveInterval: 30000,
        lastSaveTime: 1234567890,
      },
    }
    const exported = exportSave(save)
    const imported = importSave(exported)
    expect(imported.version).toBe(save.version)
    expect(imported.timestamp).toBe(save.timestamp)
    expect(imported.meta.infinityPoints).toBe(save.meta.infinityPoints)
  })
  it('throws on invalid base64', () => {
    expect(() => importSave('not-valid!!!')).toThrow()
  })
})