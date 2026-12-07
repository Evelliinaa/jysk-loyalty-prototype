import { Link } from 'react-router-dom'
import { MemberCard } from '../components/MemberCard'
import { MugIllustration } from '../components/MugIllustration'
import { ATELIER, CHAIRS } from '../data/home'
import { useSession } from '../lib/session'

export function Home() {
  const member = useSession().member!
  const chair = member.quizResult ? CHAIRS[member.quizResult] : null
  const discount = member.discounts.find((d) => d.code.startsWith('CHAIR'))

  return (
    <div className="space-y-6 px-5 pb-8 pt-4">
      <header>
        <h1 className="text-[26px] font-semibold leading-tight text-ink-deep">Hello, {member.name}</h1>
        <p className="mt-1 text-sm text-ink-muted">A little inspiration. A lot to look forward to.</p>
      </header>

      <MemberCard member={member} />

      {/* Quiz: earn stamp 2 and a discount, no purchase needed */}
      <section aria-labelledby="quiz-heading" className="rounded-card bg-sage p-4">
        {chair && discount ? (
          <>
            <p className="text-xs font-semibold uppercase tracking-widest text-navy">Your chair</p>
            <h2 id="quiz-heading" className="mt-1 text-lg font-semibold text-ink-deep">{chair.name}</h2>
            <p className="mt-1 text-sm text-ink-deep">
              {discount.percent}% off with code <strong className="font-mono">{discount.code}</strong>
            </p>
            <Link to="/quiz" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-navy underline underline-offset-2">
              Take the quiz again
            </Link>
          </>
        ) : (
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 id="quiz-heading" className="text-lg font-semibold text-ink-deep">Which chair are you?</h2>
              <p className="mt-1 text-sm text-ink-deep">3 quick questions. Get a stamp and a discount on your chair.</p>
            </div>
            <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy">+1 stamp</span>
          </div>
        )}
        {!chair && (
          <Link
            to="/quiz"
            className="mt-4 flex min-h-12 items-center justify-center rounded-control bg-navy text-sm font-bold uppercase tracking-wide text-white transition-opacity duration-150 active:opacity-80"
          >
            Start the quiz
          </Link>
        )}
      </section>

      {/* JYSK Atelier: member-only limited editions */}
      <Link
        to="/atelier"
        aria-labelledby="atelier-heading"
        className="block overflow-hidden rounded-card bg-sand transition-opacity duration-150 active:opacity-90"
      >
        <div className="flex h-36 items-end justify-center gap-1 bg-gradient-to-b from-[#efe9dd] to-sand px-4 pt-4">
          {ATELIER.mugs.slice(0, 3).map((m) => <MugIllustration key={m.id} glaze={m.glaze} className="h-28 w-28" />)}
        </div>
        <div className="p-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-navy">Members only · JYSK Atelier</p>
          <h2 id="atelier-heading" className="mt-1 text-xl font-semibold text-ink-deep">{ATELIER.collection} by {ATELIER.artist}</h2>
          <p className="mt-1 text-sm text-ink-deep">Hand-thrown mugs from a Danish ceramic artist.</p>
          <p className="mt-3 flex min-h-11 items-center text-sm font-semibold text-navy">
            See the collection <span aria-hidden="true" className="ml-1">→</span>
          </p>
        </div>
      </Link>
    </div>
  )
}
