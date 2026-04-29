import { create } from 'zustand'
import { createGameSlice, type GameSlice } from './gameSlice'
import { createBranchSlice, type BranchSlice } from './branchSlice'
import { createMetaSlice, type MetaSlice } from './metaSlice'

export type RootStore = GameSlice & BranchSlice & MetaSlice

export const useStore = create<RootStore>()((set, get, store) => ({
  ...createGameSlice(set, get, store),
  ...createBranchSlice(set, get, store),
  ...createMetaSlice(set, get, store),
}))