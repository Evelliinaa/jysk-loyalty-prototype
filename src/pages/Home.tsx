import { Link } from 'react-router-dom'
import { MemberCard } from '../components/MemberCard'
import { ATELIER, CHAIRS } from '../data/home'
import { useSession } from '../lib/session'

const Arrow = () => <span aria-hidden="true">→</span>

export function Home() {
  const member = useSession().member!
  const chair = member.quizResult ? CHAIRS[member.quizResult] : null
  const discount = member.discounts.find((d) => d.code.startsWith('CHAIR'))

  return (
    <div className="relative">
      <div className="glow pointer-events-none absolute inset-x-0 -top-24 h-[30rem]" aria-hidden="true" />
      <div className="relative space-y-6 px-5 pb-4 pt-4">
        <header>
          <h1 className="text-[34px] leading-[1.1] text-ink-deep">Hello, {member.name}</h1>
          <p className="mt-2 text-sm text-ink-muted">A little inspiration. A lot to look forward to.</p>
        </header>

        <MemberCard member={member} />

        {/* Quiz: earn stamp 2 and a discount, no purchase needed */}
        <section aria-labelledby="quiz-heading" className="overflow-hidden rounded-card border border-hairline bg-white">
          <div className="relative">
            <img src={chair ? chair.image : './img/chair-lounger.jpg'} alt="" className="h-44 w-full object-cover" />
            {!chair && <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-medium text-ink-deep">+1 stamp</span>}
          </div>
          <div className="p-5">
            {chair && discount ? (
              <>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">Your chair</p>
                <h2 id="quiz-heading" className="mt-1 font-display text-2xl text-ink-deep">{chair.name}</h2>
                <p className="mt-1 text-sm text-ink-muted">
                  {discount.percent}% off with code <span className="font-medium text-ink-deep">{discount.code}</span>
                </p>
                <Link to="/quiz" className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm text-ink-deep">
                  Take the quiz again <Arrow />
                </Link>
              </>
            ) : (
              <>
                <h2 id="quiz-heading" className="font-display text-2xl text-ink-deep">Which chair are you?</h2>
                <p className="mt-1 text-sm text-ink-muted">3 quick questions. Get a stamp and a discount on your chair.</p>
                <Link
                  to="/quiz"
                  className="mt-4 flex min-h-12 items-center justify-between rounded-full bg-navy px-6 text-sm font-medium text-white transition-opacity duration-150 active:opacity-80"
                >
                  Start the quiz <Arrow />
                </Link>
              </>
            )}
          </div>
        </section>

        {/* JYSK Atelier: member-only limited editions */}
        <Link
          to="/atelier"
          aria-labelledby="atelier-heading"
          className="relative block overflow-hidden rounded-card transition-opacity duration-150 active:opacity-90"
        >
          <img src={ATELIER.image} alt="" className="h-72 w-full object-cover" />
          <div className="glass absolute inset-x-3 bottom-3 rounded-[18px] p-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">Members only · JYSK Atelier</p>
            <h2 id="atelier-heading" className="mt-1 font-display text-xl text-ink-deep">{ATELIER.collection} by {ATELIER.artist}</h2>
            <p className="mt-2 flex items-center justify-between text-sm text-ink-deep">
              Hand-thrown Danish ceramics <Arrow />
            </p>
          </div>
        </Link>
      </div>
    </div>
  )
}
