import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { LS } from '../utils/storage'
import { submitExpense } from '../utils/api'

const SyncContext = createContext(null)
const STORAGE_KEY = 'expense-tracker-sync-queue'

export function SyncProvider({ children }) {
  const [pendingCount, setPendingCount] = useState(0)
  const [isSyncing, setIsSyncing] = useState(false)
  const [online, setOnline] = useState(navigator.onLine)

  useEffect(() => {
    const queue = LS.getJSON(STORAGE_KEY) || []
    setPendingCount(queue.length)
  }, [])

  useEffect(() => {
    const onOnline = () => { setOnline(true); retryQueue() }
    const onOffline = () => setOnline(false)
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)
    return () => {
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [])

  const enqueue = useCallback((expense) => {
    const queue = LS.getJSON(STORAGE_KEY) || []
    queue.push({ ...expense, retryCount: 0 })
    LS.setJSON(STORAGE_KEY, queue)
    setPendingCount(queue.length)
  }, [])

  const retryQueue = useCallback(async () => {
    const queue = LS.getJSON(STORAGE_KEY) || []
    if (queue.length === 0 || isSyncing) return
    setIsSyncing(true)
    let remaining = [...queue]
    for (const item of queue) {
      try {
        await submitExpense(item)
        remaining = remaining.filter((e) => e.id !== item.id)
      } catch {
        // Keep failed items in queue
      }
    }
    LS.setJSON(STORAGE_KEY, remaining)
    setPendingCount(remaining.length)
    setIsSyncing(false)
  }, [isSyncing])

  return (
    <SyncContext.Provider value={{ pendingCount, isSyncing, online, enqueue, retryQueue }}>
      {children}
    </SyncContext.Provider>
  )
}

export function useSync() {
  return useContext(SyncContext)
}
