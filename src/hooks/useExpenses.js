import { useState, useCallback, useEffect } from 'react'
import { LS } from '../utils/storage'

const MAX_EXPENSES = 500

export function useExpenses(storageKey) {
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [syncCount, setSyncCount] = useState(0)

  useEffect(() => {
    try {
      const data = LS.getJSON(storageKey)
      if (data && Array.isArray(data)) {
        const sorted = data.sort(byDateDesc).slice(0, MAX_EXPENSES)
        setExpenses(sorted)
        setSyncCount(sorted.filter((e) => !e.synced).length)
      }
    } catch (err) {
      console.error('Failed to load expenses:', err)
      setError(err)
    } finally {
      setLoading(false)
    }
  }, [storageKey])

  useEffect(() => {
    LS.setJSON(storageKey, expenses)
  }, [storageKey, expenses])

  const addExpenseLocal = useCallback(
    (expense) => {
      setExpenses((prev) => {
        const next = [expense, ...prev].slice(0, MAX_EXPENSES)
        LS.setJSON(storageKey, next)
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
        LS.setJSON(storageKey, next)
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
        LS.setJSON(storageKey, next)
        return next
      })
    },
    [storageKey],
  )

  const markAllSynced = useCallback(() => {
    setExpenses((prev) => {
      const next = prev.map((e) => ({ ...e, synced: true }))
      LS.setJSON(storageKey, next)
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
