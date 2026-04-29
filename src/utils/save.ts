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