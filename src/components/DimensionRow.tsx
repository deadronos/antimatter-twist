import React, { useState } from 'react'
import { useStore } from '../store'
import { NumberDisplay } from './NumberDisplay'
import { getDimensionCost, getAntimatterPerTick } from '../game/calculations'
import { formatNumber } from '../utils/format'

interface DimensionRowProps {
  tier: number
}

export const DimensionRow: React.FC<DimensionRowProps> = ({ tier }) => {
  const dim = useStore((s) => s.dimensions[tier - 1])
  const allDimensions = useStore((s) => s.dimensions)
  const antimatter = useStore((s) => s.antimatter)
  const buyDimension = useStore((s) => s.buyDimension)
  const toggleAutobuyer = useStore((s) => s.toggleAutobuyer)
  const [hovered, setHovered] = useState(false)

  const cost = getDimensionCost(tier, dim.count)
  const canAfford = antimatter >= cost

  // Tier N rate = dimN_count × dim(N-1)_count × ... × dim1_count × baseProduction
  const lowerCounts = allDimensions.slice(0, tier - 1).reduce((acc, d) => acc * (d.count > 0 ? d.count : 0), 1)
  const chainProduct = tier === 1 ? 1 : lowerCounts
  const ownProduction = dim.count * chainProduct * dim.baseProduction * dim.productionMultiplier
  const tierLabel = tier === 1 ? 'AM' : `Dim${tier - 1}`

  const tooltipLines = tier === 1
    ? [
        `Produces: ${formatNumber(ownProduction)} AM/tick`,
        `Chain: Dim1 × Dim2 × ... × Dim8`,
      ]
    : [
        `Produces ${tierLabel}: ${formatNumber(ownProduction)}/tick`,
        tier < 8 ? `Chain: Dim${tier} × Dim${tier-1} × ... × Dim1 = ${formatNumber(chainProduct)}` : 'Top of chain',
      ]

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '0.75rem',
        padding: '0.5rem 0.75rem', borderBottom: '1px solid var(--border)',
        background: hovered ? 'rgba(255,255,255,0.03)' : 'transparent',
        transition: 'background 0.15s',
      }}
      title={tooltipLines.join('\n')}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', minWidth: 28 }}>
        <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontFamily: 'monospace' }}>{tier}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
          <span style={{
            fontSize: '0.6rem', color: tier === 8 ? 'var(--infinity)' : 'var(--text-dim)',
            fontFamily: 'monospace',
          }}>
            {tierLabel}
          </span>
          {tier >= 2 && (
            <span style={{ fontSize: '0.6rem', color: 'var(--text-dim)' }}>←</span>
          )}
          {tier === 1 && (
            <span style={{ fontSize: '0.6rem', color: 'var(--antimatter)' }}>✦</span>
          )}
        </div>
      </div>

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
        {tier === 1 && (
          <span style={{ fontSize: '0.7rem', color: 'var(--antimatter)', fontFamily: 'monospace' }}>
            {formatNumber(getAntimatterPerTick(allDimensions) / 0.05)}/s
          </span>
        )}
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-dim)', cursor: 'pointer' }}>
          <input type="checkbox" checked={dim.autobuyer} onChange={() => toggleAutobuyer(tier)} />
          Auto
        </label>
      </div>
    </div>
  )
}
