import { describe, it, expect } from 'vitest'
import { formatNumber } from '../../src/utils/format'

describe('formatNumber', () => {
  it('formats small numbers as-is', () => {
    expect(formatNumber(42)).toBe('42')
    expect(formatNumber(0)).toBe('0')
    expect(formatNumber(999)).toBe('999')
  })
  it('uses K suffix', () => {
    expect(formatNumber(1500)).toBe('1.50K')
    expect(formatNumber(100000)).toBe('100.00K')
  })
  it('uses M suffix', () => {
    expect(formatNumber(2000000)).toBe('2.00M')
  })
  it('uses B suffix', () => {
    expect(formatNumber(1500000000)).toBe('1.50B')
  })
  it('uses scientific for very large', () => {
    expect(formatNumber(1e20)).toMatch(/e\+/)
  })
  it('handles negative', () => {
    expect(formatNumber(-42)).toBe('-42')
  })
})