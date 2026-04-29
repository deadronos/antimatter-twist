import { BIG_CRUNCH_THRESHOLD } from '../utils/constants'

export function canBigCrunch(antimatter: number): boolean {
  return antimatter >= BIG_CRUNCH_THRESHOLD
}

export function calculateInfinityPoints(antimatter: number): number {
  if (antimatter <= 0) return 0
  return Math.floor(Math.log10(antimatter / BIG_CRUNCH_THRESHOLD + 1)) + 1
}

export function calculateShardReward(antimatter: number): number {
  if (antimatter <= 0) return 0
  return Math.floor(Math.sqrt(antimatter) * 0.01)
}

export function bigCrunch(antimatter: number, currentIP: number): { newIP: number; totalIP: number } {
  const earned = calculateInfinityPoints(antimatter)
  return { newIP: earned, totalIP: currentIP + earned }
}