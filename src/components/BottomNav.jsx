import { memo, useCallback } from 'react'
import { useHashRoute } from '../hooks/useHashRoute'

const TABS = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
  { id: 'add', label: 'Add', icon: AddIcon },
]

const BottomNav = memo(() => {
  const { route, navigate } = useHashRoute()

  const handleNav = useCallback((id) => {
    navigate(id)
  }, [navigate])

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around px-2 pt-1"
      style={{
        background: 'var(--bg-card)',
        borderTop: '1px solid var(--border)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {TABS.map((tab) => {
        const active = route === `#${tab.id}`
        return (
          <button
            key={tab.id}
            onClick={() => handleNav(tab.id)}
            className="flex flex-col items-center gap-0.5 px-4 py-2 text-xs font-medium transition"
            style={{ color: active ? 'var(--accent)' : 'var(--text-secondary)' }}
          >
            <tab.icon active={active} />
            {tab.label}
          </button>
        )
      })}
    </nav>
  )
})

function HomeIcon({ active }) {
  return (
    <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 2.5 : 1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v8a1 1 0 001 1h3m10-11l2 2m-2-2v8a1 1 0 01-1 1h-3M15 21v-4a1 1 0 00-1-1h-4a1 1 0 00-1 1v4m4-11h-4" />
    </svg>
  )
}

function DashboardIcon({ active }) {
  return (
    <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 2.5 : 1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6m6-11v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4m6 4v-2a2 2 0 00-2-2H5a2 2 0 00-2 2v2m6-9V5a2 2 0 012-2h2a2 2 0 012 2v2m0 11v-4a2 2 0 012-2h2a2 2 0 012 2v4m-6-9v-2a2 2 0 012-2h2a2 2 0 012 2v2" />
    </svg>
  )
}

function AddIcon({ active }) {
  return (
    <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 2.5 : 1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  )
}

export default BottomNav
