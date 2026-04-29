import React from 'react'
import { useStore } from '../store'
import { NumberDisplay } from './NumberDisplay'
import { canBigCrunch, bigCrunch } from '../game/prestige'
import { calculateShardReward } from '../game/prestige'

interface TopBarProps {
  onOpenSettings: () => void
}

export const TopBar: React.FC<TopBarProps> = ({ onOpenSettings }) => {
  const antimatter = useStore((s) => s.antimatter)
  const infinityPoints = useStore((s) => s.infinityPoints)
  const isPaused = useStore((s) => s.isPaused)
  const setPaused = useStore((s) => s.setPaused)
  const addInfinityPoints = useStore((s) => s.addInfinityPoints)
  const incrementCrunches = useStore((s) => s.incrementCrunches)
  const addShard = useStore((s) => s.addShard)
  const resetRun = useStore((s) => s.resetRun)
  
  const handleBigCrunch = () => {
    if (!canBigCrunch(antimatter)) return
    const result = bigCrunch(antimatter, infinityPoints)
    addInfinityPoints(result.newIP)
    incrementCrunches()

    // Reward shards per branch based on investment
    const shardCollapse = calculateShardReward(antimatter)
    addShard('collapse', shardCollapse)
    addShard('resonance', calculateShardReward(antimatter))
    addShard('entropy', calculateShardReward(antimatter))
    addShard('infinity', calculateShardReward(antimatter))

    resetRun()
  }

  return (
    <header style={{
      display: 'flex', alignItems: 'center', gap: '1rem',
      padding: '0.75rem 1rem', background: 'var(--panel)',
      borderBottom: '1px solid var(--border)',
    }}>
      <NumberDisplay value={antimatter} color="var(--antimatter)" size="lg" />
      <span style={{ color: 'var(--text-dim)', fontSize: '0.875rem' }}>Antimatter</span>

      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <span style={{ color: 'var(--text-dim)', fontSize: '0.875rem' }}>
          IP: <NumberDisplay value={infinityPoints} size="sm" />
        </span>
      </div>

      <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <button
          onClick={onOpenSettings}
          style={{
            padding: '0.25rem 0.75rem', background: 'var(--border)', border: 'none',
            borderRadius: '4px', color: 'var(--text)', cursor: 'pointer',
          }}
        >
          ⚙ Settings
        </button>
        <button
          onClick={() => setPaused(!isPaused)}
          style={{
            padding: '0.25rem 0.75rem', background: 'var(--border)', border: 'none',
            borderRadius: '4px', color: 'var(--text)', cursor: 'pointer',
          }}
        >
          {isPaused ? '▶ Resume' : '⏸ Pause'}
        </button>
        <button
          onClick={handleBigCrunch}
          disabled={!canBigCrunch(antimatter)}
          title={canBigCrunch(antimatter) ? 'Big Crunch!' : `Need ${(BIG_CRUNCH_THRESHOLD / 1e6).toFixed(0)}M antimatter to Crunch`}
          style={{
            padding: '0.25rem 0.75rem',
            background: canBigCrunch(antimatter) ? 'var(--antimatter)' : 'transparent',
            border: `1px solid ${canBigCrunch(antimatter) ? 'var(--antimatter)' : 'var(--border)'}`,
            borderRadius: '4px',
            color: canBigCrunch(antimatter) ? '#000' : 'var(--text-dim)',
            cursor: canBigCrunch(antimatter) ? 'pointer' : 'not-allowed',
            fontWeight: 700,
          }}
        >
          Big Crunch
        </button>
      </div>
    </header>
  )
}

const BIG_CRUNCH_THRESHOLD = 1e8