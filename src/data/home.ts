// Home page content. The artist, mugs and chairs are made-up placeholders for the prototype.
// Photos are stills from evelian's own room videos (public/img), so no stock licences are needed.

export type ChairId = 'armchair' | 'dining' | 'lounger'

// Real JYSK chairs chosen by evelian in Figma (Dec 2026). Prices are normal jysk.dk prices; photos from the Figma frames.
export const CHAIRS: Record<ChairId, { name: string; description: string; price: number; discountPct: number; image: string }> = {
  armchair: { name: 'BREUM', description: "You're all about slow evenings, a blanket and a good book.", price: 1299, discountPct: 15, image: './img/chairs/breum.jpg' },
  dining: { name: 'ISLEV', description: 'You love clean lines and long dinners with friends.', price: 849, discountPct: 15, image: './img/chairs/islev.jpg' },
  lounger: { name: 'LISELEJE', description: 'Sun, plants and a slow coffee outside. That is your happy place.', price: 999, discountPct: 15, image: './img/chairs/liseleje.jpg' },
}

export type QuizQuestion = { question: string; options: { label: string; chair: ChairId }[] }

// 3 short questions, 4 answers each, one question per screen (Hick's law).
export const QUIZ: QuizQuestion[] = [
  {
    question: 'Your perfect Sunday?',
        options: [
      { label: 'On the sofa with a book', chair: 'armchair' },
      { label: 'Brunch with friends', chair: 'dining' },
      { label: 'Coffee on the balcony', chair: 'lounger' },
      { label: 'Planning a new project', chair: 'dining' },
    ],
  },
  {
    question: 'Pick a colour palette',
        options: [
      { label: 'Warm wool and caramel', chair: 'armchair' },
      { label: 'White oak and black', chair: 'dining' },
      { label: 'Sand and green', chair: 'lounger' },
      { label: 'Cream and light oak', chair: 'dining' },
    ],
  },
  {
    question: 'What do you notice first in a room?',
        options: [
      { label: 'Soft textiles', chair: 'armchair' },
      { label: 'The table', chair: 'dining' },
      { label: 'Plants and light', chair: 'lounger' },
      { label: 'A tidy, clear desk', chair: 'dining' },
    ],
  },
]

export function resultFor(answers: ChairId[]): ChairId {
  const counts = new Map<ChairId, number>()
  answers.forEach((a) => counts.set(a, (counts.get(a) ?? 0) + 1))
  // Ties go to the first answer, so the result always feels like "your" pick.
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || answers.indexOf(a[0]) - answers.indexOf(b[0]))[0][0]
}

// JYSK Atelier: real collaboration content from evelian (artist, story, products and photos).
export type AtelierProduct = { id: string; name: string; price: number; description: string; image?: string }

export const ATELIER = {
  artist: 'Ninna Gøtzsche',
  studio: 'Jægergårdsgade, Aarhus',
  tagline: 'Limited edition ceramics designed in Aarhus, made for everyday homes.',
  story:
    'In her Jægergårdsgade workshop, Danish ceramicist Ninna Gøtzsche shapes porcelain inspired by shifting Nordic light and the quiet beauty of imperfection. Together with JYSK, she translated her tactile, sculptural style into a limited, accessible collection, bringing local Danish craft to your daily table.',
  portrait: './img/atelier/ninna-studio.jpg',
  image: './img/atelier/pitcher-cups.jpg',
  products: [
    { id: 'tangkrogen', name: 'Tangkrogen Sculptural Vase', price: 249, description: 'Organic stoneware vase with a raw, sand-textured matte glaze inspired by the Aarhus coastline.', image: './img/atelier/tangkrogen-vase.jpg' },
    { id: 'skumring', name: 'Skumring Morning Mug (Set of 2)', price: 179, description: 'Softly asymmetrical silhouette designed to feel handmade in the palm. Dishwasher safe.', image: './img/atelier/skumring-mug.jpg' },
    { id: 'kyst', name: 'Kyst Serving Bowl', price: 299, description: 'Wide, shallow centerpiece bowl with subtle glaze variations. No two look exactly alike.', image: './img/atelier/kyst-bowl.jpg' },
    { id: 'marselis', name: 'Marselis Tea Light Holder', price: 119, description: 'Sculptural stoneware candleholder with a softly rippled surface that catches and reflects warm Nordic light.', image: './img/atelier/marselis-tealight.jpg' },
    { id: 'brise', name: 'Brise Ceramic Pitcher', price: 229, description: 'Minimalist jug with a tactile unglazed base and smooth matte interior, made for both water and fresh branches.', image: './img/atelier/brise-pitcher.jpg' },
  ] as AtelierProduct[],
}
