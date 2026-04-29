import React from 'react'
import { useStore } from '../store'
import { NumberDisplay } from './NumberDisplay'
import { getDimensionCost } from '../game/calculations'
import { formatNumber } from '../utils/format'

interface DimensionRowProps {
  tier: number
}

export const DimensionRow: React.FC<DimensionRowProps> = ({ tier }) => {
  const dim = useStore((s) => s.dimensions[tier - 1])
  const antimatter = useStore((s) => s.antimatter)
  const buyDimension = useStore((s) => s.buyDimension)
  const toggleAutobuyer = useStore((s) => s.toggleAutobuyer)

  const cost = getDimensionCost(tier, dim.count)
  const canAfford = antimatter >= cost

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0.75rem', borderBottom: '1px solid var(--border)' }}>
      <span style={{ width: 28, textAlign: 'center', color: 'var(--text-dim)', fontFamily: 'monospace' }}>{tier}</span>
      <span style={{ width: 80, fontFamily: 'monospace', fontVariantNumeric: 'tabular-nums' }}>
        <NumberDisplay value={dim.count} size="sm" />
      </span>
      <button
        onClick={() => buyDimension(tier, 1)}
        disabled={!canAfford}
        style={{
          padding: '0.25rem 0.75rem',
          background: canAfford ? 'var(--border)' : 'transparent',
          border: `1px solid ${canAfford ? 'var(--border)' : 'var(--text-dim)'}`,
          borderRadius: '4px',
          color: canAfford ? 'var(--text)' : 'var(--text-dim)',
          cursor: canAfford ? 'pointer' : 'not-allowed',
          fontSize: '0.875rem',
        }}
      >
        Buy ({formatNumber(cost)})
      </button>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-dim)', cursor: 'pointer' }}>
          <input type="checkbox" checked={dim.autobuyer} onChange={() => toggleAutobuyer(tier)} />
          Auto
        </label>
      </div>
    </div>
  )
}
