// Mock purchase history for the demo member (log in as an existing member to see it).
export type Receipt = {
  id: string
  date: string
  store: string
  items: { name: string; qty: number; price: number }[]
  stampsEarned: number
}

export const MOCK_RECEIPTS: Receipt[] = [
  {
    id: 'r-1042',
    date: '2026-11-28',
    store: 'JYSK Nørrebro',
    items: [
      { name: 'Duvet cover 140x200, sage', qty: 1, price: 199 },
      { name: 'Scented candle, linen', qty: 2, price: 39 },
    ],
    stampsEarned: 0,
  },
  {
    id: 'r-0977',
    date: '2026-11-14',
    store: 'jysk.dk',
    items: [
      { name: 'Oak-look side table', qty: 1, price: 399 },
      { name: 'Cushion cover 45x45', qty: 2, price: 59 },
    ],
    stampsEarned: 1,
  },
  {
    id: 'r-0911',
    date: '2026-11-03',
    store: 'JYSK Fisketorvet',
    items: [{ name: 'Bath towel, white', qty: 3, price: 49 }],
    stampsEarned: 0,
  },
]

export const receiptTotal = (r: Receipt) => r.items.reduce((s, x) => s + x.qty * x.price, 0)
