import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useSession } from '../lib/session'
import { OnboardingLayout, PrimaryButton } from './OnboardingLayout'

export function PhoneStep() {
  const [params] = useSearchParams()
  const mode = params.get('mode') === 'login' ? 'login' : 'signup'
  const { startVerification } = useSession()
  const navigate = useNavigate()
  const [number, setNumber] = useState('')
  const digits = number.replace(/\D/g, '')
  const valid = digits.length === 8

  const submit = () => {
    if (!valid) return
    startVerification(`+45 ${digits.replace(/(\d{2})(?=\d)/g, '$1 ')}`, mode)
    navigate('/login/code')
  }

  return (
    <OnboardingLayout
      title={mode === 'login' ? 'Welcome back' : 'Your mobile number'}
      intro="We'll text you a code."
      footer={<PrimaryButton disabled={!valid} onClick={submit}>Send code</PrimaryButton>}
    >
      <form onSubmit={(e) => { e.preventDefault(); submit() }}>
        <label htmlFor="phone" className="text-sm font-semibold text-ink-deep">Mobile number</label>
        <div className="mt-2 flex overflow-hidden rounded-control border border-line-control bg-white focus-within:border-navy focus-within:ring-2 focus-within:ring-navy/20">
          <span className="flex items-center border-r border-hairline bg-sand px-3 text-base text-ink-deep">+45</span>
          <input
            id="phone"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="12 34 56 78"
            value={number}
            onChange={(e) => setNumber(e.target.value.replace(/[^\d ]/g, '').slice(0, 11))}
            className="w-full px-3 py-3 text-base outline-none"
          />
        </div>
      </form>
    </OnboardingLayout>
  )
}
