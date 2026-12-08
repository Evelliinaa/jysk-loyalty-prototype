import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { PhoneFrame } from './components/PhoneFrame'
import { BottomNav } from './components/BottomNav'
import { Membership } from './pages/Membership'
import { Profile } from './pages/Profile'
import { SavedLooks } from './pages/profile/SavedLooks'
import { Receipts } from './pages/profile/Receipts'
import { Personalisation } from './pages/profile/Personalisation'
import { Messages } from './pages/profile/Messages'
import { Account } from './pages/profile/Account'
import { JyskPlusLogo } from './components/JyskPlusLogo'
import { Home } from './pages/Home'
import { Quiz } from './pages/Quiz'
import { Atelier } from './pages/Atelier'
import { Reels } from './pages/Reels'
import { Basket } from './pages/Basket'
import { BagIcon } from './components/Icons'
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
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  // New page starts at the top (the scroll container is <main>, not the window).
  // The JYSK+ bar stays fixed at the top. Once the page scrolls under it, it turns solid so content doesn't show through.
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => { mainRef.current?.scrollTo(0, 0); setScrolled(false) }, [pathname])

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
              {pathname !== '/reels' && <header className={'absolute inset-x-0 top-0 z-20 flex items-center gap-4 px-5 ' + (scrolled ? 'bg-white/90 shadow-[0_1px_0_rgb(20_21_24/0.06)]' : pathname === '/' ? 'bg-white/[0.11]' : pathname === '/profile' || pathname === '/atelier' ? 'bg-transparent' : 'bg-white/[0.62]') + ' transition-colors duration-200 pt-[max(0.25rem,env(safe-area-inset-top))] ' + (pathname === '/atelier' && !scrolled ? '' : 'backdrop-blur-xl')}>
                <Link
                  to="/"
                  aria-label="JYSK+ home"
                  onClick={() => mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="-mx-2 flex min-h-11 items-center rounded-control px-2 focus-visible:outline-2 focus-visible:outline-navy"
                >
                  <JyskPlusLogo className="h-6" />
                </Link>
                <Link
                  to="/basket"
                  aria-label={`Basket, ${member.basket.length} ${member.basket.length === 1 ? 'item' : 'items'}`}
                  className={'relative -mr-2 ml-auto flex h-11 w-11 items-center justify-center rounded-full text-ink-deep active:bg-ink-deep/5 ' + (pathname === '/atelier' && !scrolled ? 'bg-white/75 backdrop-blur-md' : '')}
                >
                  <BagIcon className="h-6 w-6" />
                  {member.basket.length > 0 && (
                    <span className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold leading-none text-white" aria-hidden="true">{member.basket.length}</span>
                  )}
                </Link>
              </header>}
              <main ref={mainRef} onScroll={(e) => { const el = e.currentTarget; if (el.scrollLeft) el.scrollLeft = 0; setScrolled(el.scrollTop > 8) }} className={'relative min-h-0 flex-1 bg-cream ' + (pathname === '/reels' ? 'overflow-hidden' : 'overflow-y-auto overflow-x-hidden touch-pan-y overscroll-contain pt-[calc(max(0.25rem,env(safe-area-inset-top))+2.75rem)] pb-28')}>
                {/* Nothing inside may widen the page: content is clipped sideways, so it can only scroll up and down. */}
                <div className="overflow-x-clip">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/quiz" element={<Quiz />} />
                  <Route path="/atelier" element={<Atelier />} />
                  <Route path="/basket" element={<Basket />} />
                  <Route path="/reels" element={<Reels />} />
                  <Route path="/membership" element={<Membership />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/profile/looks" element={<SavedLooks />} />
                  <Route path="/profile/receipts" element={<Receipts />} />
                  <Route path="/profile/personalisation" element={<Personalisation />} />
                  <Route path="/profile/messages" element={<Messages />} />
                  <Route path="/profile/account" element={<Account />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
                </div>
              </main>
              <BottomNav />
            </>
          }
        />
      </Routes>
    </PhoneFrame>
  )
}
