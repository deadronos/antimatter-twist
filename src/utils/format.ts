const SUFFIXES = ['', 'K', 'M', 'B', 'T', 'Q', 'U', 'D']

export function formatNumber(n: number, precision: number = 2): string {
  if (n < 0) return '-' + formatNumber(-n, precision)
  if (n < 1000) return n.toString()
  if (n < 1e12) {
    const tier = Math.floor(Math.log10(n) / 3)
    const scaled = n / Math.pow(1000, tier)
    return scaled.toFixed(precision) + SUFFIXES[tier]
  }
  return n.toExponential(precision)
}