import { useState, useCallback } from 'react'
import { CATEGORIES } from '../constants/categories'
import { formatAmount } from '../constants/currency'
import { useExpenses } from '../hooks/useExpenses'
import { useSync } from '../context/SyncContext'
import { uid } from '../utils/storage'
import AmountInput from './AmountInput'
import CategoryChips from './CategoryChips'
import ImpulseConfirmModal from './modals/ImpulseConfirmModal'

const STORAGE_KEY = 'expense-tracker'

const AddView = ({ onToast }) => {
  const { addExpenseLocal, markSynced } = useExpenses(STORAGE_KEY)
  const { enqueue } = useSync()
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [impulseModal, setImpulseModal] = useState(false)

  const handleSelect = useCallback((id) => {
    setSelectedCategory((prev) => (prev === id ? '' : id))
  }, [])

  const handleSubmit = useCallback(() => {
    const num = parseFloat(amount)
    if (!num || num <= 0) return onToast('Enter a valid amount')
    if (!selectedCategory) return onToast('Select a category')

    // Shopping → impulse modal
    if (selectedCategory === 'shopping') {
      setImpulseModal(true)
      return
    }

    doAdd(num)
  }, [amount, selectedCategory, onToast])

  const doAdd = useCallback(
    (num) => {
      setSubmitting(true)
      const expense = addExpenseLocal({
        id: uid(),
        amount: num,
        note: note.trim(),
        category: selectedCategory,
        createdAt: new Date().toISOString(),
        synced: false,
      })
      enqueue(expense)
      markSynced(expense.id)
      setAmount('')
      setNote('')
      setSelectedCategory('')
      setSubmitting(false)
      onToast('Expense saved')
    },
    [note, selectedCategory, addExpenseLocal, enqueue, markSynced, onToast],
  )

  const handleImpulseBuy = useCallback(() => {
    setImpulseModal(false)
    const num = parseFloat(amount)
    if (num > 0) doAdd(num)
  }, [amount, doAdd])

  const handleImpulseWait = useCallback(() => {
    setImpulseModal(false)
    onToast('Purchase postponed for 24 hours')
    setAmount('')
    setNote('')
    setSelectedCategory('')
  }, [onToast])

  return (
    <div className="flex flex-col gap-5 pt-2">
      <h1 className="text-2xl font-bold tracking-tight">Add Expense</h1>

      <div>
        <label className="mb-2 block text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
          Amount
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold" style={{ color: 'var(--text-secondary)' }}>
            ₹
          </span>
          <AmountInput value={amount} onChange={setAmount} />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
          Category
        </label>
        <CategoryChips categories={CATEGORIES} selected={selectedCategory} onSelect={handleSelect} />
      </div>

      <div>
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
        onClick={handleSubmit}
        disabled={submitting || !amount || !selectedCategory}
        className="mt-2 w-full rounded-2xl py-4 text-lg font-semibold text-white transition disabled:opacity-50"
        style={{ background: 'var(--accent)' }}
      >
        {submitting ? 'Adding…' : 'Add Expense'}
      </button>

      <ImpulseConfirmModal
        open={impulseModal}
        amount={amount}
        onBuy={handleImpulseBuy}
        onWait={handleImpulseWait}
      />
    </div>
  )
}

export default AddView
