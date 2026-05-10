import { useMemo } from 'react'
import { useBudget as useBudgetCtx } from '../context/BudgetContext'
import { useExpenses } from './useExpenses'
import { getMonthlyTotal, getWeekTotal } from '../services/analytics'
import { endOfMonth, startOfMonth } from 'date-fns'

const STORAGE_KEY = 'expense-tracker'

export function useBudget() {
  const { budget } = useBudgetCtx()
  const { expenses } = useExpenses(STORAGE_KEY)

  const totals = useMemo(() => {
    const monthStart = startOfMonth(new Date())
    const monthEnd = endOfMonth(new Date())
    const monthlyTotal = getMonthlyTotal(expenses, monthStart)
    const safeToSpend = budget.monthlyIncome - budget.savingsGoal
    const remaining = safeToSpend - monthlyTotal
    const today = new Date()
    const daysLeft = Math.max(1, Math.ceil((monthEnd - today) / 86400000))
    const dailyLimit = remaining / daysLeft
    const weekTotal = getWeekTotal(expenses)
    const weekRemaining = budget.weeklyBudget - weekTotal

    return {
      monthlyTotal,
      safeToSpend,
      remaining,
      dailyLimit,
      daysLeft,
      weekTotal,
      weekRemaining,
    }
  }, [expenses, budget])

  return { budget, ...totals }
}
