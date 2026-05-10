import { useMemo } from 'react'
import {
  getCategoryTotals,
  getMonthlyTotal,
  getTodayTotal,
  getWeekTotal,
  getTopCategory,
  getInsights,
} from '../services/analytics'
import { useExpenses } from './useExpenses'
import { useBudget as useBudgetCtx } from '../context/BudgetContext'

const STORAGE_KEY = 'expense-tracker'

export function useAnalytics() {
  const { expenses } = useExpenses(STORAGE_KEY)
  const { budget } = useBudgetCtx()

  return useMemo(() => {
    return {
      categoryTotals: getCategoryTotals(expenses),
      monthlyTotal: getMonthlyTotal(expenses),
      todayTotal: getTodayTotal(expenses),
      weekTotal: getWeekTotal(expenses),
      topCategory: getTopCategory(expenses),
      insights: getInsights(expenses, budget),
    }
  }, [expenses, budget])
}
