const tryFmt = new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatTRY(amount: number): string {
  return tryFmt.format(amount)
}

const numFmtTr = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 })
const numFmtEn = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })

export function formatNumber(n: number, locale: 'tr' | 'en' = 'tr'): string {
  return (locale === 'tr' ? numFmtTr : numFmtEn).format(n)
}
