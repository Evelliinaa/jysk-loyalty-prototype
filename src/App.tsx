import { Navigate, Route, Routes } from 'react-router-dom'
import { PhoneFrame } from './components/PhoneFrame'
import { BottomNav } from './components/BottomNav'
import { Placeholder } from './components/Placeholder'
import { Membership } from './pages/Membership'

export default function App() {
  return (
    <PhoneFrame>
      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Placeholder title="Home" coming="step 3" />} />
          <Route path="/reels" element={<Placeholder title="Reels" coming="step 4" />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/profile" element={<Placeholder title="Profile" coming="step 5" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <BottomNav />
    </PhoneFrame>
  )
}
