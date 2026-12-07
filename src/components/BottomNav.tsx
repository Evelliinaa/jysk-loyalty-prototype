import { NavLink, useLocation } from 'react-router-dom'

// Thin 1.5px outline icons on a floating glass bar.
const items = [
  { to: '/', label: 'Home', icon: 'M4 10.5L12 4l8 6.5V20h-5.5v-5.5h-5V20H4z' },
  { to: '/reels', label: 'Inspiration', icon: 'M6 3.5h12A2.5 2.5 0 0120.5 6v12a2.5 2.5 0 01-2.5 2.5H6A2.5 2.5 0 013.5 18V6A2.5 2.5 0 016 3.5zm4 5v7l5.5-3.5z' },
  { to: '/membership', label: 'Membership', icon: 'M5 5.5h14A1.5 1.5 0 0120.5 7v10a1.5 1.5 0 01-1.5 1.5H5A1.5 1.5 0 013.5 17V7A1.5 1.5 0 015 5.5zm-1.5 4h17' },
  { to: '/profile', label: 'Profile', icon: 'M12 11.5a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5zM4.5 20.5a7.5 7.5 0 0115 0' },
]

export function BottomNav() {
  // Solid white bar on every tab, including over the Inspiration videos (per Figma).
  const dark = false
  const path = useLocation().pathname
  // The quiz is a focused full-screen flow without the bar (per Figma).
  if (path === '/quiz') return null
  // Atelier is opened from Home, so Home stays highlighted there.
  const homeChild = path === '/atelier'
  return (
    <nav aria-label="Main" className={(dark ? 'glass-dark' : 'nav-light') + ' absolute inset-x-4 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-20 rounded-[28px]'}>
      <ul className="grid grid-cols-4">
        {items.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.to === '/'}
              className={({ isActive: a }) => { const isActive = a || (homeChild && item.to === '/'); return (
                'flex min-h-16 flex-col items-center justify-center gap-1 rounded-[28px] text-xs transition-colors duration-150 ' +
                (dark ? (isActive ? 'font-semibold text-white' : 'text-white/85') : isActive ? 'font-semibold text-ink-deep' : 'text-ink-muted')) }}
            >
              {({ isActive: a }) => { const isActive = a || (homeChild && item.to === '/'); return (
                <>
                  <svg viewBox="0 0 24 24" className={'h-6 w-6 ' + (isActive && !dark ? 'text-brand' : '')} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                  {item.label}
                </>
              ) }}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
