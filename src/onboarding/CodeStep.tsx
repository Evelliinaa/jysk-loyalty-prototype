import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useSession } from '../lib/session'
import { OnboardingLayout, PrimaryButton } from './OnboardingLayout'

const LENGTH = 6

export function CodeStep() {
  const { pendingPhone, mode, verifyCode } = useSession()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [seconds, setSeconds] = useState(30)
  const [resent, setResent] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (seconds <= 0) return
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [seconds])

  // After a successful code the session has a member; the app guard then picks the right screen.
  if (!pendingPhone) return <Navigate to="/" replace />

  const submit = () => {
    const wasLogin = mode === 'login'
    if (verifyCode(code)) navigate(wasLogin ? '/' : '/onboarding/about', { replace: true })
  }

  return (
    <OnboardingLayout
      title="Enter your code"
      intro={`We sent a 6-digit code by SMS to ${pendingPhone}.`}
      footer={<PrimaryButton disabled={code.length !== LENGTH} onClick={submit}>Confirm</PrimaryButton>}
    >
      <label htmlFor="code" className="sr-only">SMS code</label>
      {/* One real input behind six visual boxes, so paste and SMS autofill work. */}
      <div className="relative" onClick={() => input.current?.focus()}>
        <input
          ref={input}
          id="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, LENGTH))}
          onKeyDown={(e) => e.key === 'Enter' && code.length === LENGTH && submit()}
          className="absolute inset-0 h-full w-full opacity-0"
        />
        <div className="grid grid-cols-6 gap-2" aria-hidden="true">
          {Array.from({ length: LENGTH }, (_, i) => (
            <div
              key={i}
              className={
                'flex h-14 items-center justify-center rounded-control border bg-white text-2xl font-semibold text-ink-deep ' +
                (i === code.length ? 'border-navy ring-2 ring-navy/20' : 'border-line-strong')
              }
            >
              {code[i] ?? ''}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-control bg-sage px-3 py-2 text-xs text-ink-deep">
        Prototype: no SMS is sent. Type any 6 digits.
      </div>

      <p className="mt-6 text-sm text-ink-muted">
        Didn't get it?{' '}
        {seconds > 0 ? (
          <span>Send a new code in {seconds}s</span>
        ) : (
          <button className="font-semibold text-navy underline" onClick={() => { setSeconds(30); setResent(true) }}>
            Send new code
          </button>
        )}
      </p>
      {resent && <p role="status" className="mt-2 text-xs text-success">New code sent.</p>}
    </OnboardingLayout>
  )
}
