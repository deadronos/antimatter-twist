import React from 'react'
import { NumberDisplay } from './NumberDisplay'
import type { ChallengeDef } from '../data/challenges'

interface ChallengeCardProps {
  challenge: ChallengeDef
  completed: boolean
}

export const ChallengeCard: React.FC<ChallengeCardProps> = ({ challenge, completed }) => {
  return (
    <div style={{
      padding: '0.75rem',
      background: completed ? 'var(--infinity)22' : 'transparent',
      border: `1px solid ${completed ? 'var(--infinity)' : 'var(--border)'}`,
      borderRadius: '6px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.25rem' }}>
        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text)' }}>{challenge.name}</span>
        {completed && <span style={{ fontSize: '0.75rem', color: 'var(--infinity)' }}>✓</span>}
      </div>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginBottom: '0.5rem' }}>
        {challenge.description}
      </div>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
        Goal: <NumberDisplay value={challenge.goal} size="sm" /> AM | Reward: {challenge.reward} shards
      </div>
    </div>
  )
}