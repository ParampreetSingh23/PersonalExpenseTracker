import { useState, useEffect, useCallback } from 'react'

const DEFAULT_ROUTE = '#home'

export function useHashRoute() {
  const [route, setRoute] = useState(window.location.hash || DEFAULT_ROUTE)

  useEffect(() => {
    if (!window.location.hash) {
      window.location.hash = DEFAULT_ROUTE
    }
    const handler = () => setRoute(window.location.hash)
    window.addEventListener('hashchange', handler)
    return () => window.removeEventListener('hashchange', handler)
  }, [])

  const navigate = useCallback((tab) => {
    const hash = `#${tab}`
    window.location.hash = hash
  }, [])

  return { route, navigate }
}
