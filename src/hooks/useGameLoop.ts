import { useEffect, useRef } from 'react'
import { useStore } from '../store'
import { getTotalProduction } from '../game/calculations'
import { tick } from '../game/tick'
import { TICK_RATE } from '../utils/constants'

export function useGameLoop() {
  const isPaused = useStore((s) => s.isPaused)
  const dimensions = useStore((s) => s.dimensions)

  const pausedRef = useRef(isPaused)
  pausedRef.current = isPaused

  useEffect(() => {
    if (isPaused) return

    let lastTime = performance.now()
    let accumulated = 0

    const interval = setInterval(() => {
      const now = performance.now()
      const delta = now - lastTime
      lastTime = now
      accumulated += delta

      while (accumulated >= TICK_RATE) {
        const production = getTotalProduction(dimensions)
        if (production > 0) {
          const newAM = tick({ antimatter: 0, isPaused: false }, production)
          useStore.setState((s) => ({ antimatter: s.antimatter + newAM }))
        }
        accumulated -= TICK_RATE
      }
    }, TICK_RATE)

    return () => clearInterval(interval)
  }, [isPaused, dimensions])

  // Auto-save effect
  useEffect(() => {
    const interval = setInterval(() => {
      try {
        const state = useStore.getState()
        const save = {
          version: 1,
          timestamp: Date.now(),
          game: {
            antimatter: state.antimatter,
            dimensions: state.dimensions,
            galaxies: state.galaxies,
            dimensionBoosts: state.dimensionBoosts,
            tick: state.tick,
            isPaused: state.isPaused,
            lastTickTime: state.lastTickTime,
          },
          branch: {
            collapse: state.collapse,
            resonance: state.resonance,
            entropy: state.entropy,
            infinity: state.infinity,
          },
          meta: {
            infinityPoints: state.infinityPoints,
            totalPlayTime: state.totalPlayTime,
            totalBigCrunches: state.totalBigCrunches,
            autoSaveInterval: state.autoSaveInterval,
            lastSaveTime: Date.now(),
          },
        }
        localStorage.setItem('antimatter-twist-save', btoa(JSON.stringify(save)))
      } catch {
        // Silently fail save
      }
    }, 30000)
    return () => clearInterval(interval)
  }, [])
}