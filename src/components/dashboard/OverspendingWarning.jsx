import { memo } from 'react'
import { useBudget } from '../../hooks/useBudget'
import { formatAmount } from '../../constants/currency'

const OverspendingWarning = memo(() => {
  const { remaining, dailyLimit, weekTotal, weekRemaining, monthlyTotal } = useBudget()

  const warnings = []

  if (remaining < 0) {
    warnings.push({
      id: 'overspent',
      color: '#ef4444',
      bg: 'rgba(239,68,68,0.1)',
      text: `You've overspent by ${formatAmount(Math.abs(remaining))} this month`,
    })
  }

  if (dailyLimit < 0) {
    warnings.push({
      id: 'daily-over',
      color: '#f97316',
      bg: 'rgba(249,115,22,0.1)',
      text: `Daily limit is negative — spend ₹${formatAmount(Math.abs(dailyLimit))} less each day`,
    })
  }

  if (weekRemaining < 0) {
    warnings.push({
      id: 'weekly-over',
      color: '#f59e0b',
      bg: 'rgba(245,158,11,0.1)',
      text: `Weekly budget exceeded by ${formatAmount(Math.abs(weekRemaining))}`,
    })
  }

  if (warnings.length === 0) return null

  return (
    <div className="space-y-2">
      {warnings.map((w) => (
        <div
          key={w.id}
          className="rounded-xl border-l-4 px-4 py-3 text-sm font-medium"
          style={{
            background: w.bg,
            borderLeftColor: w.color,
            color: w.color,
          }}
        >
          ⚠ {w.text}
        </div>
      ))}
    </div>
  )
})

export default OverspendingWarning
