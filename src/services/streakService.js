import { startOfDay, differenceInDays, subDays } from 'date-fns'

export function calculateStreak(expenses) {
  const today = startOfDay(new Date())
  const expenseDates = new Set(
    expenses.map((e) => startOfDay(new Date(e.createdAt)).getTime())
  )

  // Current streak: consecutive days going backward with no expenses
  let streak = 0
  for (let i = 1; i <= 365; i++) {
    const day = startOfDay(subDays(today, i))
    if (!expenseDates.has(day.getTime())) {
      streak = i
    } else {
      break
    }
  }

  // If today has no expenses, streak starts from 1
  if (!expenseDates.has(today.getTime())) {
    streak = 0 // Today has no expenses, so streak can grow
  }

  return streak
}

export function getCurrentDayHasExpense(expenses) {
  return expenses.some((e) => startOfDay(new Date(e.createdAt)).getTime() === startOfDay(new Date()).getTime())
}

export function getLastExpenseDate(expenses) {
  if (expenses.length === 0) return null
  return expenses
    .map((e) => new Date(e.createdAt))
    .sort((a, b) => b - a)[0]
}
