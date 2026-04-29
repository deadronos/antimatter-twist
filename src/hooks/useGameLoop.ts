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
}