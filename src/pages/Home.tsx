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
      className="block overflow-hidden rounded-card border border-hairline bg-white transition-opacity duration-150 active:opacity-90"
    >
      <img src={image} alt="" className={imageClass + ' w-full object-cover'} />
      <div className="flex items-center gap-4 p-5">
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
      <div className="pointer-events-none absolute -left-[70px] -top-[108px] h-[364px] w-[600px] rounded-full bg-glow-cool blur-[45px]" aria-hidden="true" />
      <div className="relative space-y-[34px] px-5 pb-4 pt-6">
        <header className="flex h-[117px] flex-col justify-end gap-2">
          <h1 className="text-3xl leading-[1.2] text-ink-deep">Hello, {member.name}</h1>
          <p className="text-sm text-ink-muted">A little inspiration. A lot to look forward to.</p>
        </header>

        <MemberCard member={member} />

        {chair && discount ? (
          <PhotoCard to="/quiz" image={chair.image} imageClass="h-[159px]" eyebrow="Your chair match" title={chair.name} headingId="quiz-heading">
            <span className="font-bold">{discount.percent}% off</span> with code <span className="font-bold">{discount.code}</span>. Tap to take the quiz again.
          </PhotoCard>
        ) : (
          <PhotoCard to="/quiz" image="./img/chair-lounger.jpg" imageClass="h-[159px]" eyebrow="JYSK quiz" title="Meet your chair match!" headingId="quiz-heading">
            Take a quiz to see which JYSK chair you are and get <span className="font-bold">1 free stamp</span> plus <span className="font-bold">15% off</span> your match.
          </PhotoCard>
        )}

        <PhotoCard to="/atelier" image={ATELIER.image} imageClass="h-72" eyebrow="JYSK Atelier · Members only" title={ATELIER.artist} headingId="atelier-heading">
          Limited edition ceramics, Aarhus
        </PhotoCard>
      </div>
    </div>
  )
}
