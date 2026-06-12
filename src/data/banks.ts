/** Turkish banks shown as styled text wordmarks (trademark-safe). */
export interface BankMark {
  name: string
  weight: number
  tracking?: string
  uppercase?: boolean
}

export const banks: BankMark[] = [
  { name: 'Ziraat Bankası', weight: 800 },
  { name: 'İş Bankası', weight: 700, tracking: '0.04em' },
  { name: 'Garanti BBVA', weight: 800, tracking: '-0.02em' },
  { name: 'Akbank', weight: 900 },
  { name: 'Yapı Kredi', weight: 700 },
  { name: 'VakıfBank', weight: 800, uppercase: true, tracking: '0.06em' },
  { name: 'Halkbank', weight: 800 },
  { name: 'QNB', weight: 900, tracking: '0.14em' },
  { name: 'DenizBank', weight: 700 },
  { name: 'Kuveyt Türk', weight: 600 },
  { name: 'Papara', weight: 800 },
  { name: 'Enpara.com', weight: 600 },
]
