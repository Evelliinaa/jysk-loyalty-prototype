import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { GooseIcon } from '../components/GooseIcon'
import { CHAIRS, QUIZ, resultFor, type ChairId } from '../data/home'
import { formatKr } from '../lib/loyalty'
import { useSession } from '../lib/session'

export function Quiz() {
  const { completeQuiz } = useSession()
  const navigate = useNavigate()
  const [answers, setAnswers] = useState<ChairId[]>([])
  const [result, setResult] = useState<{ chair: ChairId; newStamp: boolean } | null>(null)
  const step = answers.length

  const answer = (chair: ChairId) => {
    const next = [...answers, chair]
    if (next.length < QUIZ.length) return setAnswers(next)
    const c = resultFor(next)
    setAnswers(next)
    setResult({ chair: c, ...completeQuiz(c) })
  }

  if (result) {
    const chair = CHAIRS[result.chair]
    const price = Math.round(chair.price * (1 - chair.discountPct / 100))
    return (
      <div className="px-5 pb-4 pt-4">
        <div className="relative overflow-hidden rounded-card">
          <img src={chair.image} alt="" className="h-72 w-full object-cover" />
          {result.newStamp && (
            <p className="glass absolute left-3 top-3 flex items-center gap-2 rounded-full py-1 pl-1 pr-3 text-sm font-medium text-ink-deep">
              <span className="flex h-7 w-7 animate-[pop_600ms_ease-out] items-center justify-center rounded-full bg-brand text-white">
                <GooseIcon className="h-4 w-auto" />
              </span>
              You earned a stamp
            </p>
          )}
        </div>
        <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">You are</p>
        <h1 className="mt-1 text-[32px] leading-tight text-ink-deep">{chair.name}</h1>
        <p className="mt-2 text-sm text-ink-muted">{chair.description}</p>

        <div className="mt-6 flex items-end justify-between border-y border-hairline py-5">
          <div>
            <p className="text-sm text-ink-muted">Your reward</p>
            <p className="mt-1 text-sm text-ink-deep">
              <span className="text-ink-muted line-through">{formatKr(chair.price)}</span> {formatKr(price)}
            </p>
            <p className="mt-1 text-xs text-ink-muted">Applied automatically at checkout</p>
          </div>
          <p className="text-5xl font-light leading-none tracking-tight text-ink-deep">−{chair.discountPct}%</p>
        </div>

        <button
          onClick={() => navigate('/', { replace: true })}
          className="mt-6 min-h-12 w-full rounded-full bg-navy text-sm font-medium text-white transition-opacity duration-150 active:opacity-80"
        >
          Back to home
        </button>
      </div>
    )
  }

  const q = QUIZ[step]
  return (
    <div className="px-5 pb-4 pt-2">
      <div className="flex items-center justify-between">
        <Link to="/" className="-ml-3 flex min-h-11 items-center px-3 text-sm text-ink-deep">Close</Link>
        <p className="text-sm text-ink-muted" aria-live="polite">Question {step + 1} of {QUIZ.length}</p>
      </div>
      <div className="mt-1 flex gap-1.5" aria-hidden="true">
        {QUIZ.map((_, i) => <span key={i} className={'h-px flex-1 ' + (i <= step ? 'bg-ink-deep' : 'bg-hairline')} />)}
      </div>

      <img src={q.image} alt="" className="mt-5 h-44 w-full rounded-card object-cover" />
      <h1 className="mt-5 text-[30px] leading-tight text-ink-deep">{q.question}</h1>
      <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
        {q.options.map((o) => (
          <li key={o.label}>
            <button
              onClick={() => answer(o.chair)}
              className="flex min-h-14 w-full items-center justify-between text-left text-base text-ink-deep transition-colors duration-150 active:bg-sand"
            >
              {o.label}
              <span aria-hidden="true" className="text-ink-muted">→</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
