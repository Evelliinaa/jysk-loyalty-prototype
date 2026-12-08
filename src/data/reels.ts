// Reels: evelian's 4 videos. Products are PLACEHOLDERS picked to match what is in each video;
// names and prices are made up. Thumbnails are crops from the videos themselves.

export type Product = { id: string; name: string; price: number; image: string }
export type Reel = { id: string; title: string; caption: string; video: string; poster: string; products: Product[] }

const p = (id: string, name: string, price: number): Product => ({ id, name, price, image: `./reels/products/${id}.jpg` })

export const REELS: Reel[] = [
  {
    id: 'bedroom',
    title: 'Calm sage bedroom',
    caption: 'Soft linen tones, oak and a bench at the foot of the bed.',
    video: './reels/bedroom.mp4',
    poster: './reels/bedroom.jpg',
    products: [
      p('bed', 'Upholstered bed 160x200, beige', 2999),
      p('bench', 'Round storage bench, beige', 899),
      p('rug', 'Vintage-look runner 70x200', 249),
      p('dresser', 'Oak-look chest of 6 drawers', 1299),
    ],
  },
  {
    id: 'balcony',
    title: 'Slow summer balcony',
    caption: 'Shade, sheer curtains and something cold to drink.',
    video: './reels/balcony.mp4',
    poster: './reels/balcony.jpg',
    products: [
      p('pergola', 'Pergola 3x3 m, anthracite', 2499),
      p('curtain', 'Outdoor sheer curtain, white', 99),
      p('table', 'Round bistro table, grey', 399),
      p('pitcher', 'Glass pitcher 1.5 L', 59),
    ],
  },
  {
    id: 'bathroom',
    title: 'Spa day bathroom',
    caption: 'A round mirror, warm wood and a candle that smells like holiday.',
    video: './reels/bathroom.mp4',
    poster: './reels/bathroom.jpg',
    products: [
      p('mirror', 'Round wall mirror 60 cm', 249),
      p('washstand', 'Metal washstand, dark grey', 899),
      p('ladder', 'Bamboo towel ladder', 199),
      p('candle', 'Scented candle in glass', 39),
    ],
  },
  {
    id: 'living',
    title: 'Soft living corner',
    caption: 'Bouclé, fluted oak and fresh flowers. Cosy without clutter.',
    video: './reels/living.mp4',
    poster: './reels/living.jpg',
    products: [
      p('sofa', 'Bouclé 2.5-seater sofa, off-white', 3999),
      p('coffeetable', 'Fluted coffee table, oak look', 699),
      p('pouf', 'Bouclé pouf, off-white', 349),
      p('vase', 'Glass vase, clear', 79),
    ],
  },
]

/** Every product that appears in a reel, by id (the basket stores ids). */
export const PRODUCTS: Record<string, Product> = Object.fromEntries(REELS.flatMap((r) => r.products).map((x) => [x.id, x]))
