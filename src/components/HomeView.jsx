import { memo } from 'react'
import { useExpenses } from '../hooks/useExpenses'
import { formatAmount } from '../constants/currency'
import { ExpenseList } from './ExpenseList'
import { useSync } from '../context/SyncContext'

const STORAGE_KEY = 'expense-tracker'

const HomeView = () => {
  const { expenses, clearExpense } = useExpenses(STORAGE_KEY)
  const { pendingCount, isSyncing, online, retryQueue } = useSync()
  const total = expenses.reduce((sum, e) => sum + e.amount, 0)

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">My Expenses</h1>
        <div className="flex items-center gap-2">
          {!online && (
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              Offline
            </span>
          )}
          <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            {expenses.length} items
          </span>
        </div>
      </div>

      {expenses.length > 0 && (
        <div
          className="mb-4 mt-4 rounded-2xl p-4 text-center"
          style={{ background: 'var(--accent-light)' }}
        >
          <span className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
            Total Spent
          </span>
          <div className="text-3xl font-bold" style={{ color: 'var(--accent)' }}>
            {formatAmount(total)}
          </div>
          {!online && pendingCount > 0 && (
            <button
              onClick={retryQueue}
              disabled={isSyncing}
              className="mt-2 text-xs font-medium underline"
              style={{ color: 'var(--accent)' }}
            >
              {isSyncing ? 'Syncing…' : `${pendingCount} unsynced — tap to retry`}
            </button>
          )}
        </div>
      )}

      {expenses.length > 0 ? (
        <ExpenseList expenses={expenses} onDelete={clearExpense} />
      ) : (
        <div className="mt-16 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
          <div className="text-4xl mb-3">📊</div>
          No expenses yet. Tap the <strong>Add</strong> tab to start tracking.
        </div>
      )}
    </div>
  )
}

export default HomeView
