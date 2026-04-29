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