import { useState, useCallback, useEffect, lazy, Suspense } from 'react'
import ErrorBoundary from './components/ErrorBoundary'
import BottomNav from './components/BottomNav'
import Toast from './components/Toast'
import HomeView from './components/HomeView'
import AddView from './components/AddView'
import { useHashRoute } from './hooks/useHashRoute'

const DashboardView = lazy(() => import('./components/dashboard/DashboardView'))

function App() {
  const { route } = useHashRoute()
  const [toast, setToast] = useState('')
  const [online, setOnline] = useState(navigator.onLine)
  const [darkMode, setDarkMode] = useState(
    document.documentElement.getAttribute('data-theme') === 'dark',
  )

  useEffect(() => {
    const attr = document.documentElement.getAttribute('data-theme')
    setDarkMode(attr === 'dark')
  }, [])

  useEffect(() => {
    const onOnline = () => setOnline(true)
    const onOffline = () => setOnline(false)
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)
    return () => {
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [])

  const showToast = useCallback((msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }, [])

  const toggleDark = useCallback(() => {
    const next = !darkMode
    document.documentElement.setAttribute('data-theme', next ? 'dark' : '')
    localStorage.setItem('theme', next ? 'dark' : 'light')
    setDarkMode(next)
  }, [darkMode])

  const renderRoute = () => {
    switch (route) {
      case '#dashboard':
        return (
          <Suspense fallback={
            <div className="space-y-3">
              <div className="h-8 rounded-xl animate-pulse" style={{ background: 'var(--bg-secondary)' }} />
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-24 rounded-2xl animate-pulse" style={{ background: 'var(--bg-secondary)' }} />
              ))}
            </div>
          }>
            <DashboardView />
          </Suspense>
        )
      case '#add':
        return <AddView onToast={showToast} />
      default:
        return <HomeView />
    }
  }

  return (
    <>
      <div className="mx-auto flex min-h-screen w-full max-w-lg flex-col px-4 pt-6 pb-24">
        <header className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Expense Tracker</h1>
          <div className="flex items-center gap-2">
            {!online && (
              <span className="rounded-full bg-orange-400 px-2 py-0.5 text-xs font-medium text-white">
                Offline
              </span>
            )}
            <button
              onClick={toggleDark}
              className="flex h-10 w-10 items-center justify-center rounded-full text-xl transition"
              style={{ background: 'var(--bg-secondary)' }}
              aria-label="Toggle dark mode"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </header>

        <main>{renderRoute()}</main>
      </div>

      <BottomNav />
      <Toast message={toast} />
    </>
  )
}

export default function AppWithBoundary() {
  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  )
}
