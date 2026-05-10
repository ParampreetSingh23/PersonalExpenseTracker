import { memo, useState, useCallback } from 'react'
import { useBudget as useBudgetCtx } from '../../context/BudgetContext'

const BudgetSettings = memo(() => {
  const { budget, updateBudget } = useBudgetCtx()
  const [open, setOpen] = useState(false)

  const handleIncome = useCallback(
    (e) => updateBudget({ monthlyIncome: parseFloat(e.target.value) || 0 }),
    [updateBudget],
  )
  const handleSavings = useCallback(
    (e) => updateBudget({ savingsGoal: parseFloat(e.target.value) || 0 }),
    [updateBudget],
  )
  const handleWeekly = useCallback(
    (e) => updateBudget({ weeklyBudget: parseFloat(e.target.value) || 0 }),
    [updateBudget],
  )

  return (
    <div className="overflow-hidden rounded-2xl" style={{ background: 'var(--bg-secondary)' }}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold"
        style={{ color: 'var(--text-primary)' }}
      >
        Budget Settings
        <span className="text-xs transition-transform" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)' }}>
          ▼
        </span>
      </button>
      {open && (
        <div className="px-4 pb-4">
          <div className="mb-3">
            <label className="mb-1 block text-xs" style={{ color: 'var(--text-secondary)' }}>
              Monthly Income
            </label>
            <input
              type="number"
              value={budget.monthlyIncome}
              onChange={handleIncome}
              className="w-full rounded-xl px-3 py-2 text-sm outline-none"
              style={{
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border)',
              }}
            />
          </div>
          <div className="mb-3">
            <label className="mb-1 block text-xs" style={{ color: 'var(--text-secondary)' }}>
              Savings Goal
            </label>
            <input
              type="number"
              value={budget.savingsGoal}
              onChange={handleSavings}
              className="w-full rounded-xl px-3 py-2 text-sm outline-none"
              style={{
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border)',
              }}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs" style={{ color: 'var(--text-secondary)' }}>
              Weekly Budget
            </label>
            <input
              type="number"
              value={budget.weeklyBudget}
              onChange={handleWeekly}
              className="w-full rounded-xl px-3 py-2 text-sm outline-none"
              style={{
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border)',
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
})

export default BudgetSettings
