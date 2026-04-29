import { describe, it, expect } from 'vitest'
import { createGameSlice } from '../../src/store/gameSlice'

// Helper to create a properly mocked set function
// Returns an object that always reads from the latest currentState
function createMockedSlice() {
  let currentState: ReturnType<typeof createGameSlice>
  const set: Parameters<typeof createGameSlice>[0] = (updater) => {
    if (typeof updater === 'function') {
      const next = updater(currentState)
      currentState = { ...currentState, ...next } as typeof currentState
    } else {
      currentState = { ...currentState, ...updater } as typeof currentState
    }
  }
  currentState = createGameSlice(set)
  // Return a proxy that always accesses currentState directly
  return new Proxy({} as ReturnType<typeof createGameSlice>, {
    get(_target, prop) {
      return (currentState as any)[prop]
    },
    set(_target, prop, value) {
      ;(currentState as any)[prop] = value
      return true
    },
  })
}

describe('gameSlice', () => {
  it('has correct initial antimatter', () => {
    const slice = createGameSlice(() => {})
    expect(slice.antimatter).toBe(10)
  })
  it('has 8 dimensions', () => {
    const slice = createGameSlice(() => {})
    expect(slice.dimensions).toHaveLength(8)
  })
  it('starts not paused', () => {
    const slice = createGameSlice(() => {})
    expect(slice.isPaused).toBe(false)
  })
  it('buyDimension deducts cost', () => {
    const s = createMockedSlice()
    const initialAM = s.antimatter
    s.buyDimension(1, 1)
    expect(s.antimatter).toBeLessThan(initialAM)
  })
  it('buyDimension fails when too expensive', () => {
    const s = createMockedSlice()
    s.antimatter = 0.001
    s.buyDimension(8, 1)
    expect(s.antimatter).toBe(0.001)
  })
  it('toggleAutobuyer flips autobuyer', () => {
    const s = createMockedSlice()
    const initial = s.dimensions[0].autobuyer
    s.toggleAutobuyer(1)
    expect(s.dimensions[0].autobuyer).toBe(!initial)
  })
  it('setPaused works', () => {
    const s = createMockedSlice()
    s.setPaused(true)
    expect(s.isPaused).toBe(true)
  })
  it('resetRun resets antimatter and dimensions', () => {
    const s = createMockedSlice()
    s.antimatter = 1000
    s.buyDimension(1, 5)
    s.resetRun()
    expect(s.antimatter).toBe(10)
    expect(s.dimensions[0].count).toBe(0)
  })
})