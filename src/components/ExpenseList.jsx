import { memo, useCallback } from 'react'

const ExpenseItem = memo(({ expense, category, onDelete }) => {
  const handleDelete = useCallback(() => onDelete(expense.id), [expense.id, onDelete])

  return (
    <div
      className="flex items-center rounded-xl p-3 transition"
      style={{ background: 'var(--bg-card)' }}
    >
      <span className="text-2xl">{category?.emoji ?? '📌'}</span>
      <div className="ml-3 flex-1">
        <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
          {expense.note || category?.label}
        </div>
        <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
          {new Date(expense.createdAt).toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
          ${expense.amount.toFixed(2)}
        </span>
        {!expense.synced && (
          <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>*</span>
        )}
        <button
          onClick={handleDelete}
          className="ml-1 rounded-full p-2 text-sm transition"
          style={{ color: 'var(--text-secondary)' }}
          aria-label="Delete expense"
        >
          ✕
        </button>
      </div>
    </div>
  )
})

const ExpenseList = memo(({ expenses, categories, onDelete }) => {
  return (
    <div className="mt-4">
      <h2 className="mb-3 text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
        Recent Expenses
      </h2>
      <div className="flex flex-col gap-2">
        {expenses.map((exp) => (
          <ExpenseItem
            key={exp.id}
            expense={exp}
            category={categories.find((c) => c.id === exp.category)}
            onDelete={onDelete}
          />
        ))}
      </div>
      <p className="mt-3 text-center text-xs" style={{ color: 'var(--text-secondary)' }}>
        * Not synced yet
      </p>
    </div>
  )
})

export default ExpenseList
