import { useState, useCallback, useEffect } from 'react'

export function useExpenses(storageKey) {
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [syncCount, setSyncCount] = useState(0)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          setExpenses(parsed.sort(byDateDesc))
          setSyncCount(parsed.filter((e) => !e.synced).length)
        }
      }
    } catch (err) {
      console.error('Failed to load expenses from localStorage:', err)
      setError(err)
    } finally {
      setLoading(false)
    }
  }, [storageKey])

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(expenses))
  }, [storageKey, expenses])

  const addExpenseLocal = useCallback(
    (expense) => {
      setExpenses((prev) => {
        const next = [expense, ...prev]
        localStorage.setItem(storageKey, JSON.stringify(next))
        return next
      })
      return expense
    },
    [storageKey],
  )

  const markSynced = useCallback(
    (id) => {
      setExpenses((prev) => {
        const next = prev.map((e) => (e.id === id ? { ...e, synced: true } : e))
        localStorage.setItem(storageKey, JSON.stringify(next))
        return next
      })
      setSyncCount((prev) => Math.max(0, prev - 1))
    },
    [storageKey],
  )

  const clearExpense = useCallback(
    (id) => {
      setExpenses((prev) => {
        const next = prev.filter((e) => e.id !== id)
        localStorage.setItem(storageKey, JSON.stringify(next))
        return next
      })
    },
    [storageKey],
  )

  const markAllSynced = useCallback(() => {
    setExpenses((prev) => {
      const next = prev.map((e) => ({ ...e, synced: true }))
      localStorage.setItem(storageKey, JSON.stringify(next))
      return next
    })
    setSyncCount(0)
  }, [storageKey])

  return {
    expenses,
    loading,
    error,
    addExpenseLocal,
    markSynced,
    clearExpense,
    markAllSynced,
    syncCount,
    setSyncCount: (n) => setSyncCount(typeof n === 'function' ? n(syncCount) : n),
  }
}

function byDateDesc(a, b) {
  return new Date(b.createdAt) - new Date(a.createdAt)
}
