import { NavLink, useLocation } from 'react-router-dom'

// Nav icons from evelian's Figma (Components > nav icons: home, play, card, user), filled 24px paths.
const items = [
  { to: '/', label: 'Home', icon: 'M6 19H9V13H15V19H18V10L12 5.5L6 10V19ZM4 21V9L12 3L20 9V21H13V15H11V21H4Z' },
  { to: '/reels', label: 'Inspiration', icon: 'M8 19V5L19 12L8 19ZM10 15.35L15.25 12L10 8.65V15.35Z' },
  { to: '/membership', label: 'Membership', icon: 'M22 6V18C22 18.55 21.8042 19.0208 21.4125 19.4125C21.0208 19.8042 20.55 20 20 20H4C3.45 20 2.97917 19.8042 2.5875 19.4125C2.19583 19.0208 2 18.55 2 18V6C2 5.45 2.19583 4.97917 2.5875 4.5875C2.97917 4.19583 3.45 4 4 4H20C20.55 4 21.0208 4.19583 21.4125 4.5875C21.8042 4.97917 22 5.45 22 6ZM4 8H20V6H4V8ZM4 12V18H20V12H4Z' },
  { to: '/profile', label: 'Profile', icon: 'M12 13C14.0619 13 15.9547 13.2548 17.3711 13.8213C18.7583 14.3762 20 15.3811 20 17V21H18V17C18 16.6189 17.7414 16.1238 16.6289 15.6787C15.5453 15.2453 13.938 15 12 15C10.062 15 8.45466 15.2453 7.37109 15.6787C6.2586 16.1238 6 16.6189 6 17V21H4V17C4 15.3811 5.24168 14.3762 6.62891 13.8213C8.0453 13.2548 9.93812 13 12 13ZM12 3C14.2091 3 16 4.79086 16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3ZM12 5C10.8954 5 10 5.89543 10 7C10 8.10457 10.8954 9 12 9C13.1046 9 14 8.10457 14 7C14 5.89543 13.1046 5 12 5Z' },
]

export function BottomNav() {
  const path = useLocation().pathname
  // Over the full-screen videos the bar is dark glass, like before.
  const dark = path === '/reels'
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
                  <svg viewBox="0 0 24 24" className={'h-6 w-6 ' + (isActive && !dark ? 'text-brand' : '')} fill="currentColor" aria-hidden="true">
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
