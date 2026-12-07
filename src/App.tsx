import { Navigate, Route, Routes } from 'react-router-dom'
import { PhoneFrame } from './components/PhoneFrame'
import { BottomNav } from './components/BottomNav'
import { Placeholder } from './components/Placeholder'
import { Membership } from './pages/Membership'
import { Profile } from './pages/Profile'
import { JyskLogo } from './components/JyskLogo'
import { useSession } from './lib/session'
import { Welcome } from './onboarding/Welcome'
import { PhoneStep } from './onboarding/PhoneStep'
import { CodeStep } from './onboarding/CodeStep'
import { AboutStep } from './onboarding/AboutStep'
import { InterestsStep } from './onboarding/InterestsStep'
import { ContactStep } from './onboarding/ContactStep'
import { DoneStep } from './onboarding/DoneStep'

export default function App() {
  const { member, onboarded } = useSession()

  // Logged out: welcome, phone number and SMS code only.
  if (!member) {
    return (
      <PhoneFrame>
        <Routes>
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/login/phone" element={<PhoneStep />} />
          <Route path="/login/code" element={<CodeStep />} />
          <Route path="*" element={<Navigate to="/welcome" replace />} />
        </Routes>
      </PhoneFrame>
    )
  }

  // New member who hasn't finished onboarding yet.
  if (!onboarded) {
    return (
      <PhoneFrame>
        <Routes>
          <Route path="/onboarding/about" element={<AboutStep />} />
          <Route path="/onboarding/interests" element={<InterestsStep />} />
          <Route path="/onboarding/contact" element={<ContactStep />} />
          <Route path="/onboarding/done" element={<DoneStep />} />
          <Route path="*" element={<Navigate to="/onboarding/about" replace />} />
        </Routes>
      </PhoneFrame>
    )
  }

  return (
    <PhoneFrame>
      <Routes>
        <Route
          path="*"
          element={
            <>
              <header className="flex items-center justify-between border-b border-line bg-surface px-5 py-3">
                <JyskLogo className="h-7" />
                <span className="text-xs font-semibold uppercase tracking-wide text-brand">Member</span>
              </header>
              <main className="flex-1 overflow-y-auto">
                <Routes>
                  <Route path="/" element={<Placeholder title={`Hello, ${member.name}`} coming="step 3" />} />
                  <Route path="/reels" element={<Placeholder title="Reels" coming="step 4" />} />
                  <Route path="/membership" element={<Membership />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
              <BottomNav />
            </>
          }
        />
      </Routes>
    </PhoneFrame>
  )
}
