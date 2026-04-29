import React from 'react'
import { useStore } from '../store'
import { UpgradeNode } from './UpgradeNode'
import { ChallengeCard } from './ChallengeCard'
import { getUpgradesForBranch } from '../data/upgrades'
import { getChallengesForBranch } from '../data/challenges'
import type { BranchId } from '../types'

interface BranchTreeProps {
  branchId: BranchId
  onClose: () => void
}

export const BranchTree: React.FC<BranchTreeProps> = ({ branchId, onClose }) => {
  const branch = useStore((s) => s[branchId])
  const purchaseUpgrade = useStore((s) => s.purchaseUpgrade)
  const upgrades = getUpgradesForBranch(branchId)
  const challenges = getChallengesForBranch(branchId)

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 90,
    }}>
      <div style={{
        background: 'var(--panel)', border: `2px solid ${branch.color}`,
        borderRadius: '12px', width: 560, maxHeight: '85vh',
        overflow: 'hidden', display: 'flex', flexDirection: 'column',
      }}>
        <div style={{
          padding: '1rem', borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', gap: '0.75rem',
        }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: branch.color }} />
          <h2 style={{ fontWeight: 700, color: branch.color, fontSize: '1.125rem', flex: 1 }}>{branch.name} Branch</h2>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-dim)' }}>
            {branch.shards} shards | {branch.memoryFragments} MF
          </div>
          <button onClick={onClose} style={{
            padding: '0.25rem 0.75rem', background: 'var(--border)', border: 'none',
            borderRadius: '4px', color: 'var(--text)', cursor: 'pointer',
          }}>
            Close
          </button>
        </div>

        <div style={{ padding: '1rem', overflow: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <h3 style={{ marginBottom: '0.75rem', color: 'var(--text-dim)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Upgrades
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {upgrades.map((u) => (
                <UpgradeNode
                  key={u.id}
                  upgrade={u}
                  purchased={!!branch.upgrades[u.id]?.purchased}
                  onPurchase={() => purchaseUpgrade(branchId, u.id)}
                />
              ))}
            </div>
          </div>
          <div>
            <h3 style={{ marginBottom: '0.75rem', color: 'var(--text-dim)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Challenges
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {challenges.map((c) => (
                <ChallengeCard
                  key={c.id}
                  challenge={c}
                  completed={!!branch.challenges[c.id]?.completed}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}