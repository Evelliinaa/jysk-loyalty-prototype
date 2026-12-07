import { NavLink, useLocation } from 'react-router-dom'

// Thin 1.5px outline icons on a floating glass bar.
const items = [
  { to: '/', label: 'Home', icon: 'M4 10.5L12 4l8 6.5V20h-5.5v-5.5h-5V20H4z' },
  { to: '/reels', label: 'Reels', icon: 'M6 3.5h12A2.5 2.5 0 0120.5 6v12a2.5 2.5 0 01-2.5 2.5H6A2.5 2.5 0 013.5 18V6A2.5 2.5 0 016 3.5zm4 5v7l5.5-3.5z' },
  { to: '/membership', label: 'Membership', icon: 'M5 5.5h14A1.5 1.5 0 0120.5 7v10a1.5 1.5 0 01-1.5 1.5H5A1.5 1.5 0 013.5 17V7A1.5 1.5 0 015 5.5zm-1.5 4h17' },
  { to: '/profile', label: 'Profile', icon: 'M12 11.5a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5zM4.5 20.5a7.5 7.5 0 0115 0' },
]

export function BottomNav() {
  // Over the full-screen video the bar turns to dark glass so labels stay readable.
  const dark = useLocation().pathname === '/reels'
  return (
    <nav aria-label="Main" className={(dark ? 'glass-dark' : 'glass bg-white/85') + ' absolute inset-x-4 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-20 rounded-[28px]'}>
      <ul className="grid grid-cols-4">
        {items.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                'flex min-h-16 flex-col items-center justify-center gap-1 rounded-[28px] text-[11px] tracking-wide transition-colors duration-150 ' +
                (dark ? (isActive ? 'font-medium text-white' : 'text-white/85') : isActive ? 'font-medium text-ink-deep' : 'text-ink-muted')
              }
            >
              {({ isActive }) => (
                <>
                  <svg viewBox="0 0 24 24" className={'h-6 w-6 ' + (isActive && !dark ? 'text-brand' : '')} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                  {item.label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
