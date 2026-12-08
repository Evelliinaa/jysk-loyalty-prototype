import { LevelUpBanner } from '../components/LevelUpBanner'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRightIcon } from '../components/Icons'
import { MemberCard } from '../components/MemberCard'
import { ATELIER, CHAIRS } from '../data/home'
import { useSession } from '../lib/session'

// Matches evelian's Figma frame "02 Home": cool blue glow, member card, and two matching photo cards with a chevron.
function PhotoCard({ to, image, imageClass, eyebrow, title, headingId, children }: {
  to: string; image: string; imageClass: string; eyebrow: string; title: string; headingId: string; children: ReactNode
}) {
  return (
    <Link
      to={to}
      aria-labelledby={headingId}
      className="block overflow-hidden rounded-card border border-hairline bg-tint transition-opacity duration-150 active:opacity-90"
    >
      <img src={image} alt="" className={imageClass + ' w-full object-cover'} />
      <div className="flex items-center py-5 pl-5">
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-xs font-semibold uppercase text-ink-muted">{eyebrow}</p>
          <h2 id={headingId} className="text-xl font-semibold text-ink-deep">{title}</h2>
          <p className="text-sm text-ink-muted">{children}</p>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center text-ink-deep" aria-hidden="true">
          <ChevronRightIcon className="h-6 w-6" />
        </span>
      </div>
    </Link>
  )
}

export function Home() {
  const member = useSession().member!
  const chair = member.quizResult ? CHAIRS[member.quizResult] : null
  const discount = member.discounts.find((d) => d.code.startsWith('CHAIR'))

  return (
    <div className="relative">
      {/* The glow is wider than the screen, so it sits in a clipping box: otherwise the page could be dragged sideways. */}
      <div className="pointer-events-none absolute inset-x-0 -top-[150px] h-[600px] overflow-hidden" aria-hidden="true">
        <div className="absolute -left-[121px] top-[52px] h-[391px] w-[638px] rounded-full bg-glow-cool/35 blur-[45px]" />
      </div>
      <div className="relative space-y-3.5 px-5 pb-4 pt-6">
        <header>
          <h1 className="text-3xl leading-[1.2] text-ink-deep">Hello, {member.name}</h1>
          <p className="text-sm text-ink-muted">A lot to look forward to.</p>
        </header>

        <LevelUpBanner />
        <MemberCard member={member} />

        {chair && discount ? (
          <PhotoCard to="/quiz" image="./img/quiz-card.jpg" imageClass="h-[159px]" eyebrow="Your chair match" title={chair.name} headingId="quiz-heading">
            <span className="font-bold">{discount.percent}% off</span> with code <span className="font-bold">{discount.code}</span>. Tap to take the quiz again.
          </PhotoCard>
        ) : (
          <PhotoCard to="/quiz" image="./img/quiz-card.jpg" imageClass="h-[159px]" eyebrow="JYSK quiz" title="Meet your chair match!" headingId="quiz-heading">
            Take a quiz to see which JYSK chair you are and get <span className="font-bold">1 free stamp</span> plus <span className="font-bold">15% off</span> your match.
          </PhotoCard>
        )}

        <PhotoCard to="/atelier" image={ATELIER.image} imageClass="h-72" eyebrow="JYSK Atelier · Members only collection" title={ATELIER.artist} headingId="atelier-heading">
          Limited edition ceramics
        </PhotoCard>
      </div>
    </div>
  )
}
