import { useState, useCallback, useEffect } from 'react'
import { LS } from '../utils/storage'
import { useExpenses } from './useExpenses'
import { calculateStreak, getCurrentDayHasExpense, getLastExpenseDate } from '../services/streakService'
import { differenceInDays } from 'date-fns'

const STORAGE_KEY = 'expense-tracker'
const STREAK_KEY = 'expense-tracker-streak'

export function useStreak() {
  const { expenses } = useExpenses(STORAGE_KEY)
  const [longestStreak, setLongestStreak] = useState(() => LS.getJSON(STREAK_KEY)?.longest ?? 0)

  const hasExpenseToday = getCurrentDayHasExpense(expenses)
  const currentStreak = calculateStreak(expenses)

  useEffect(() => {
    if (currentStreak > longestStreak && currentStreak > 0) {
      setLongestStreak(currentStreak)
      LS.setJSON(STREAK_KEY, { longest: currentStreak })
    }
  }, [currentStreak, longestStreak])

  const lastExpense = getLastExpenseDate(expenses)
  const daysSinceExpense = lastExpense ? differenceInDays(new Date(), lastExpense) : 0

  const status = hasExpenseToday ? 'active' : currentStreak > 0 ? 'growing' : 'idle'

  return { currentStreak, longestStreak, daysSinceExpense, status }
}
