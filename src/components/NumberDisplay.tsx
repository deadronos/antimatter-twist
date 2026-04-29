import React from 'react'
import { formatNumber } from '../utils/format'

interface NumberDisplayProps {
  value: number
  color?: string
  size?: 'sm' | 'md' | 'lg'
}

export const NumberDisplay: React.FC<NumberDisplayProps> = ({ value, color, size = 'md' }) => {
  const fontSize = size === 'lg' ? '2rem' : size === 'sm' ? '0.875rem' : '1.25rem'
  return (
    <span style={{ color: color ?? 'inherit', fontSize, fontFamily: 'monospace', fontVariantNumeric: 'tabular-nums' }}>
      {formatNumber(value)}
    </span>
  )
}
