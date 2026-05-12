import { NavLink, Outlet } from 'react-router-dom'

function PattyMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="20" r="11" fill="#0a0a0a" />
      <ellipse cx="16" cy="11" rx="13" ry="6" fill="#f4b400" />
      <circle cx="12" cy="10" r="0.8" fill="#0a0a0a" />
      <circle cx="18" cy="9" r="0.8" fill="#0a0a0a" />
      <circle cx="22" cy="11" r="0.8" fill="#0a0a0a" />
      <rect y="15" width="32" height="2" fill="#ff7a1a" />
      <rect y="18" width="32" height="1.5" fill="#7eb845" />
    </svg>
  )
}

export function Layout() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    [
      'px-3 py-1.5 rounded-md text-sm font-semibold transition-colors',
      isActive
        ? 'bg-char text-cream'
        : 'text-char hover:bg-char hover:text-cream',
    ].join(' ')

  return (
    <div className="min-h-full flex flex-col">
      <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b-2 border-char">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2">
            <PattyMark className="w-8 h-8" />
            <span className="font-display text-2xl tracking-wide text-char">
              PATTY
            </span>
            <span className="hidden sm:inline font-data text-[10px] uppercase tracking-[0.25em] text-char/60 ml-2">
              Interview Insights
            </span>
          </NavLink>
          <nav className="flex items-center gap-1">
            <NavLink to="/" end className={linkClass}>
              Dashboard
            </NavLink>
            <NavLink to="/interviews" className={linkClass}>
              Interviews
            </NavLink>
            <NavLink to="/trends" className={linkClass}>
              Trends
            </NavLink>
            <a
              href="/pitch.html"
              className="px-3 py-1.5 rounded-md text-sm font-semibold text-char/70 hover:bg-mustard hover:text-char transition-colors"
            >
              Brand pitch ↗
            </a>
            <NavLink
              to="/new"
              className="ml-2 inline-flex items-center rounded-md bg-char hover:bg-honey text-cream hover:text-char text-sm font-bold uppercase tracking-wide px-3 py-1.5 transition-colors"
            >
              + New interview
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8">
        <Outlet />
      </main>
      <footer className="border-t-2 border-char bg-cream-deep">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between text-xs text-char/60">
          <div className="font-data uppercase tracking-widest">
            PATTY · interview synthesis · v0.1
          </div>
          <div className="font-data">Made with grease.</div>
        </div>
      </footer>
    </div>
  )
}
