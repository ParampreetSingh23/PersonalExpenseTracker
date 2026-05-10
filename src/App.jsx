import { useState, useCallback, useEffect } from 'react'
import CategoryChips from './components/CategoryChips'
import AmountInput from './components/AmountInput'
import ExpenseList from './components/ExpenseList'
import { useExpenses } from './hooks/useExpenses'
import { submitExpense } from './utils/api'

const CATEGORIES = [
  { id: 'food', label: 'Food', emoji: '🍔' },
  { id: 'transport', label: 'Transport', emoji: '🚗' },
  { id: 'shopping', label: 'Shopping', emoji: '🛍️' },
  { id: 'bills', label: 'Bills', emoji: '📄' },
  { id: 'entertainment', label: 'Fun', emoji: '🎬' },
  { id: 'health', label: 'Health', emoji: '🏥' },
  { id: 'other', label: 'Other', emoji: '📌' },
]

const STORAGE_KEY = 'expense-tracker'

export default function App() {
  const { expenses, loading, error, addExpenseLocal, clearExpense, syncCount, setSyncCount } =
    useExpenses(STORAGE_KEY)
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [darkMode, setDarkMode] = useState(
    document.documentElement.getAttribute('data-theme') === 'dark',
  )

  useEffect(() => {
    const attr = document.documentElement.getAttribute('data-theme')
    setDarkMode(attr === 'dark')
  }, [])

  const toggleDark = useCallback(() => {
    const next = !darkMode
    document.documentElement.setAttribute('data-theme', next ? 'dark' : '')
    localStorage.setItem('theme', next ? 'dark' : 'light')
    setDarkMode(next)
  }, [darkMode])

  const handleAdd = useCallback(async () => {
    const num = parseFloat(amount)
    if (!num || num <= 0 || !selectedCategory) return
    setSubmitting(true)
    try {
      const expense = addExpenseLocal({
        id: crypto.randomUUID(),
        amount: num,
        note: note.trim(),
        category: selectedCategory,
        createdAt: new Date().toISOString(),
      })
      await submitExpense(expense)
    } catch (err) {
      console.error('Failed to sync expense:', err)
    } finally {
      setAmount('')
      setNote('')
      setSelectedCategory('')
      setSubmitting(false)
    }
  }, [amount, selectedCategory, note, addExpenseLocal])

  const handleCategory = useCallback((id) => {
    setSelectedCategory((prev) => (prev === id ? '' : id))
  }, [])

  const total = expenses.reduce((sum, e) => sum + e.amount, 0)

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-lg flex-col px-4 pb-32 pt-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Expense Tracker</h1>
        <button
          onClick={toggleDark}
          className="flex h-10 w-10 items-center justify-center rounded-full text-xl transition"
          style={{ background: 'var(--bg-secondary)' }}
          aria-label="Toggle dark mode"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </header>

      {expenses.length > 0 && (
        <div
          className="mb-4 rounded-2xl p-4 text-center"
          style={{ background: 'var(--accent-light)' }}
        >
          <span className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
            Total
          </span>
          <div className="text-3xl font-bold" style={{ color: 'var(--accent)' }}>
            ${total.toFixed(2)}
          </div>
          {syncCount > 0 && (
            <button
              onClick={() => setSyncCount(0)}
              className="mt-1 text-xs font-medium underline"
              style={{ color: 'var(--accent)' }}
            >
              {syncCount} unsynced — click to re-sync
            </button>
          )}
        </div>
      )}

      <section className="mb-6">
        <div className="mb-3">
          <label className="mb-2 block text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
            Amount
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold" style={{ color: 'var(--text-secondary)' }}>
              $
            </span>
            <AmountInput value={amount} onChange={setAmount} />
          </div>
        </div>

        <div className="mb-3">
          <label className="mb-2 block text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
            Category
          </label>
          <CategoryChips
            categories={CATEGORIES}
            selected={selectedCategory}
            onSelect={handleCategory}
          />
        </div>

        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
            Note (optional)
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Lunch, Uber…"
            className="w-full rounded-xl px-4 py-3 outline-none transition"
            style={{
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              border: '1.5px solid var(--border)',
            }}
            maxLength={100}
          />
        </div>

        <button
          onClick={handleAdd}
          disabled={submitting || !amount || !selectedCategory}
          className="w-full rounded-2xl py-4 text-lg font-semibold text-white transition disabled:opacity-50"
          style={{ background: 'var(--accent)' }}
        >
          {submitting ? 'Adding…' : 'Add Expense'}
        </button>
      </section>

      {error && (
        <div className="mb-4 rounded-xl p-3 text-sm text-red-600" style={{ background: 'var(--bg-secondary)' }}>
          {error.message}
        </div>
      )}

      {loading && <div className="text-center text-sm text-gray-400">Loading…</div>}

      {expenses.length > 0 && (
        <ExpenseList
          expenses={expenses}
          categories={CATEGORIES}
          onDelete={clearExpense}
        />
      )}
    </div>
  )
}
