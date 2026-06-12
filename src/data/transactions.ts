import { mulberry32 } from '@/lib/rand'

export interface FeedTx {
  id: number
  city: string
  method: 'fast' | 'qr' | 'card'
  amount: string
}

const cities = [
  'İstanbul',
  'Ankara',
  'İzmir',
  'Bursa',
  'Antalya',
  'Adana',
  'Gaziantep',
  'Konya',
  'Eskişehir',
  'Trabzon',
]

const methods: FeedTx['method'][] = ['fast', 'qr', 'card', 'fast', 'qr']

const fmt = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** Deterministic endless transaction stream */
export function makeTxStream(seed = 42): () => FeedTx {
  const rand = mulberry32(seed)
  let id = 0
  return () => {
    const amount = 40 + Math.floor(rand() * 240) * 12.5 + (rand() < 0.4 ? 0.5 : 0)
    return {
      id: id++,
      city: cities[Math.floor(rand() * cities.length)],
      method: methods[Math.floor(rand() * methods.length)],
      amount: `₺${fmt.format(amount)}`,
    }
  }
}
