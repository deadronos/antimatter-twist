import React from 'react'
import { useStore } from '../store'
import { NumberDisplay } from './NumberDisplay'

export const TopBar: React.FC = () => {
  const antimatter = useStore((s) => s.antimatter)
  const infinityPoints = useStore((s) => s.infinityPoints)
  const isPaused = useStore((s) => s.isPaused)
  const setPaused = useStore((s) => s.setPaused)

  return (
    <header style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1rem', background: 'var(--panel)', borderBottom: '1px solid var(--border)' }}>
      <NumberDisplay value={antimatter} color="var(--antimatter)" size="lg" />
      <span style={{ color: 'var(--text-dim)', fontSize: '0.875rem' }}>Antimatter</span>

      <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <span style={{ color: 'var(--text-dim)', fontSize: '0.875rem' }}>
          IP: <NumberDisplay value={infinityPoints} size="sm" />
        </span>
        <button
          onClick={() => setPaused(!isPaused)}
          style={{ padding: '0.25rem 0.75rem', background: 'var(--border)', border: 'none', borderRadius: '4px', color: 'var(--text)', cursor: 'pointer' }}
        >
          {isPaused ? '▶ Resume' : '⏸ Pause'}
        </button>
      </div>
    </header>
  )
}
