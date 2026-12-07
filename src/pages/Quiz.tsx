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
      <div className="px-5 pb-8 pt-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-navy">You are</p>
        <h1 className="mt-1 text-[26px] font-semibold leading-tight text-ink-deep">{chair.name}</h1>
        <p className="mt-2 text-sm text-ink-deep">{chair.description}</p>

        <div className="mt-6 rounded-card bg-navy p-5 text-white">
          {result.newStamp && (
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-12 w-12 animate-[pop_600ms_ease-out] items-center justify-center rounded-full bg-white text-navy">
                <GooseIcon className="h-8 w-auto" />
              </span>
              <p className="font-semibold">You earned a stamp!</p>
            </div>
          )}
          <p className="text-sm">Your reward</p>
          <p className="text-2xl font-semibold">{chair.discountPct}% off {chair.name.replace('The ', 'the ')}</p>
          <p className="mt-1 text-sm text-white/85">
            <span className="line-through">{formatKr(chair.price)}</span> <strong className="text-white">{formatKr(price)}</strong> · applied automatically at checkout
          </p>
        </div>

        <button
          onClick={() => navigate('/', { replace: true })}
          className="mt-6 min-h-12 w-full rounded-control bg-navy text-sm font-bold uppercase tracking-wide text-white transition-opacity duration-150 active:opacity-80"
        >
          Back to home
        </button>
      </div>
    )
  }

  const q = QUIZ[step]
  return (
    <div className="px-5 pb-8 pt-4">
      <div className="flex items-center justify-between">
        <Link to="/" className="-ml-3 flex min-h-11 items-center px-3 text-sm font-semibold text-navy">Close</Link>
        <p className="text-sm text-ink-muted" aria-live="polite">Question {step + 1} of {QUIZ.length}</p>
      </div>
      <div className="mt-2 flex gap-1.5" aria-hidden="true">
        {QUIZ.map((_, i) => <span key={i} className={'h-1 flex-1 rounded-full ' + (i <= step ? 'bg-navy' : 'bg-hairline')} />)}
      </div>

      <h1 className="mt-6 text-[26px] font-semibold leading-tight text-ink-deep">{q.question}</h1>
      <ul className="mt-6 space-y-3">
        {q.options.map((o) => (
          <li key={o.label}>
            <button
              onClick={() => answer(o.chair)}
              className="min-h-14 w-full rounded-card border border-hairline bg-white px-4 text-left text-base font-semibold text-ink-deep transition-colors duration-150 active:border-navy active:bg-brand-secondary"
            >
              {o.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
