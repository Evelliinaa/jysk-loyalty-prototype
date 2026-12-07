// Home page content. The artist, mugs and chairs are made-up placeholders for the prototype.

export type ChairId = 'armchair' | 'dining' | 'lounger' | 'rocking'

export const CHAIRS: Record<ChairId, { name: string; description: string; price: number; discountPct: number }> = {
  armchair: { name: 'The cosy armchair', description: "You're all about slow evenings, a blanket and a good book.", price: 1299, discountPct: 15 },
  dining: { name: 'The Nordic dining chair', description: 'You love clean lines and long dinners with friends.', price: 499, discountPct: 15 },
  lounger: { name: 'The rattan lounger', description: 'Sun, plants and a slow coffee outside. That is your happy place.', price: 899, discountPct: 15 },
  rocking: { name: 'The rocking chair', description: 'Classic, calm and a little nostalgic. You take time to enjoy things.', price: 1099, discountPct: 15 },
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
      { label: 'Knitting and old films', chair: 'rocking' },
    ],
  },
  {
    question: 'Pick a colour palette',
    options: [
      { label: 'Warm wool and caramel', chair: 'armchair' },
      { label: 'White oak and black', chair: 'dining' },
      { label: 'Sand and green', chair: 'lounger' },
      { label: 'Dark wood and cream', chair: 'rocking' },
    ],
  },
  {
    question: 'What do you notice first in a room?',
    options: [
      { label: 'Soft textiles', chair: 'armchair' },
      { label: 'The table', chair: 'dining' },
      { label: 'Plants and light', chair: 'lounger' },
      { label: 'Old, loved pieces', chair: 'rocking' },
    ],
  },
]

export function resultFor(answers: ChairId[]): ChairId {
  const counts = new Map<ChairId, number>()
  answers.forEach((a) => counts.set(a, (counts.get(a) ?? 0) + 1))
  // Ties go to the first answer, so the result always feels like "your" pick.
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || answers.indexOf(a[0]) - answers.indexOf(b[0]))[0][0]
}

export const ATELIER = {
  artist: 'Maja Lerke',
  studio: 'Studio Lerke, Bornholm',
  collection: 'Tidevand',
  intro: 'Hand-thrown stoneware mugs inspired by the Baltic coast. 300 of each, for members first.',
  mugs: [
    { id: 'sand', name: 'Tidevand mug, sand', price: 129, glaze: '#d8c3a5' },
    { id: 'sea', name: 'Tidevand mug, sea', price: 129, glaze: '#5f7f8c' },
    { id: 'moss', name: 'Tidevand mug, moss', price: 129, glaze: '#7d8a64' },
    { id: 'clay', name: 'Tidevand mug, clay', price: 139, glaze: '#b0644a' },
  ],
}
