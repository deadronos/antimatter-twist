import React, { useState } from 'react'
import { useStore } from '../store'
import type { BranchId } from '../types'

interface BranchCardProps {
  branchId: BranchId
  onExpand: (branchId: BranchId) => void
  isExpanded: boolean
}

export const BranchCard: React.FC<BranchCardProps> = ({ branchId, onExpand, isExpanded }) => {
  const branch = useStore((s) => s[branchId])
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onClick={() => onExpand(branchId)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '1rem',
        background: 'var(--panel)',
        border: `2px solid ${isExpanded ? branch.color : hovered ? branch.color + '88' : 'var(--border)'}`,
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        boxShadow: hovered || isExpanded ? `0 0 16px ${branch.color}44` : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
        <div style={{ width: 10, height: 10, borderRadius: '50%', background: branch.color }} />
        <span style={{ fontWeight: 700, color: branch.color, fontSize: '1rem' }}>{branch.name}</span>
      </div>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginBottom: '0.25rem' }}>
        {branch.shards} {branch.color === '#ff6b35' ? 'Velocity' : branch.color === '#00d4ff' ? 'Harmony' : branch.color === '#b366ff' ? 'Order' : 'Core'} Shards
      </div>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
        {branch.memoryFragments} MF
      </div>
    </div>
  )
}
