import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  isSameMonth,
  isSameWeek,
  isToday,
  format,
  differenceInDays,
} from 'date-fns'

export function getCategoryTotals(expenses, monthStart = startOfMonth(new Date())) {
  const totals = {}
  for (const e of expenses) {
    if (!isSameMonth(new Date(e.createdAt), monthStart)) continue
    const cat = e.category || 'other'
    totals[cat] = (totals[cat] || 0) + e.amount
  }
  return totals
}

export function getMonthlyTotal(expenses, monthStart = startOfMonth(new Date())) {
  return Object.values(getCategoryTotals(expenses, monthStart)).reduce((sum, v) => sum + v, 0)
}

export function getTodayTotal(expenses) {
  return expenses
    .filter((e) => isToday(new Date(e.createdAt)))
    .reduce((sum, e) => sum + e.amount, 0)
}

export function getWeekTotal(expenses, weekStart = startOfWeek(new Date())) {
  const weekEnd = endOfWeek(new Date())
  return expenses
    .filter((e) => {
      const d = new Date(e.createdAt)
      return d >= weekStart && d <= weekEnd
    })
    .reduce((sum, e) => sum + e.amount, 0)
}

export function getLastWeekTotal(expenses) {
  const now = new Date()
  const weekStart = startOfWeek(now, { weekStartsOn: 0 })
  const lastWeekStart = new Date(weekStart)
  lastWeekStart.setDate(lastWeekStart.getDate() - 7)
  return getWeekTotal(expenses, lastWeekStart)
}

export function getTopCategory(expenses, monthStart = startOfMonth(new Date())) {
  const totals = getCategoryTotals(expenses, monthStart)
  let top = null
  let max = 0
  for (const [cat, total] of Object.entries(totals)) {
    if (total > max) { max = total; top = cat }
  }
  return top ? { category: top, amount: max } : null
}

export function getInsights(expenses, budget) {
  const monthStart = startOfMonth(new Date())
  const totals = getCategoryTotals(expenses, monthStart)
  const total = Object.values(totals).reduce((s, v) => s + v, 0)
  const top = getTopCategory(expenses, monthStart)

  const thisWeek = getWeekTotal(expenses)
  const lastWeek = getLastWeekTotal(expenses)

  const safeToSpend = budget.monthlyIncome - budget.savingsGoal
  const remaining = safeToSpend - total

  const insights = []

  if (top) {
    insights.push({
      type: 'top-category',
      text: `"${top.category}" is your highest spend at ₹${top.amount.toFixed(0)} (${((total ? top.amount / total : 0) * 100).toFixed(0)}%)`,
    })
  }

  if (thisWeek > lastWeek && lastWeek > 0) {
    const pct = ((thisWeek - lastWeek) / lastWeek) * 100
    insights.push({
      type: 'trend-up',
      text: `Spending is ${pct.toFixed(0)}% higher this week (${thisWeek.toFixed(0)} vs ${lastWeek.toFixed(0)})`,
    })
  }

  if (remaining < 0) {
    insights.push({
      type: 'over-budget',
      text: `You've overspent by ₹${Math.abs(remaining).toFixed(0)} this month`,
    })
  }

  if (budget.monthlyIncome > 0) {
    const daysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate()
    const day = new Date().getDate()
    const daysLeft = daysInMonth - day
    const dailyPace = total / day
    const projected = dailyPace * daysInMonth
    if (projected > budget.monthlyIncome) {
      insights.push({
        type: 'pace-warning',
        text: `At this pace you'll spend ₹${projected.toFixed(0)}, ₹${(projected - budget.monthlyIncome).toFixed(0)} over budget`,
      })
    }
  }

  return insights
}
