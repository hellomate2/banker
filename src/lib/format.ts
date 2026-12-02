export const fmt = (n: number, digits = 0) => {
  if (!Number.isFinite(n)) return 'n/a'
  const abs = Math.abs(n).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
  return n < 0 ? `(${abs})` : abs
}

export const money = (n: number, digits = 0) => {
  if (!Number.isFinite(n)) return 'n/a'
  const abs = Math.abs(n).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
  return n < 0 ? `($${abs})` : `$${abs}`
}

export const signed = (n: number, digits = 0) => {
  if (Math.abs(n) < 1e-9) return '0'
  const abs = Math.abs(n).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
  return n > 0 ? `+${abs}` : `-${abs}`
}

export const pct = (n: number, digits = 1) => (Number.isFinite(n) ? `${(n * 100).toFixed(digits)}%` : 'n/a')

export const mult = (n: number, digits = 1) => (Number.isFinite(n) ? `${n.toFixed(digits)}x` : 'n/a')

export const deltaClass = (n: number) =>
  Math.abs(n) < 1e-9 ? 'text-zinc-500' : n > 0 ? 'text-emerald-400' : 'text-rose-400'
