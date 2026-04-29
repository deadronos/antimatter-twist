import React from 'react'
import { useStore } from '../store'
import type { UpgradeDef } from '../data/upgrades'

interface UpgradeNodeProps {
  upgrade: UpgradeDef
  purchased: boolean
  onPurchase: () => void
}

export const UpgradeNode: React.FC<UpgradeNodeProps> = ({ upgrade, purchased, onPurchase }) => {
  const canAfford = useStore((s) => s.antimatter) >= upgrade.cost

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.5rem',
      background: purchased ? 'var(--border)' : 'transparent',
      border: '1px solid var(--border)',
      borderRadius: '6px',
      opacity: purchased ? 0.6 : 1,
    }}>
      <button
        onClick={onPurchase}
        disabled={purchased || !canAfford}
        style={{
          padding: '0.25rem 0.75rem',
          background: purchased ? 'transparent' : canAfford ? 'var(--infinity)' : 'transparent',
          border: `1px solid ${purchased ? 'var(--text-dim)' : canAfford ? 'var(--infinity)' : 'var(--border)'}`,
          borderRadius: '4px',
          color: purchased ? 'var(--text-dim)' : canAfford ? '#000' : 'var(--text-dim)',
          cursor: purchased || !canAfford ? 'not-allowed' : 'pointer',
          fontSize: '0.75rem',
          fontWeight: 600,
        }}
      >
        {purchased ? ' Owned ' : `Buy (${upgrade.cost})`}
      </button>
      <div>
        <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text)' }}>{upgrade.name}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{upgrade.description}</div>
      </div>
    </div>
  )
}