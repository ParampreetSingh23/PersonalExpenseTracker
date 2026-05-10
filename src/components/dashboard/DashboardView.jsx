import { memo, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { useBudget } from '../../hooks/useBudget'
import { useAnalytics } from '../../hooks/useAnalytics'
import { formatAmount } from '../../constants/currency'
import StatCard from '../cards/StatCard'
import BudgetSettings from './BudgetSettings'
import OverspendingWarning from './OverspendingWarning'
import CategoryAnalytics from './CategoryAnalytics'
import StreakCounter from './StreakCounter'
import InsightsPanel from './InsightsPanel'

const MonthlyTrendChart = lazy(() => import('../charts/MonthlyTrendChart'))
const CategoryPieChart = lazy(() => import('../charts/CategoryPieChart'))
const WeeklyComparisonChart = lazy(() => import('../charts/WeeklyComparisonChart'))

const ChartSuspense = ({ children }) => (
  <Suspense fallback={<div className="h-48 rounded-2xl animate-pulse" style={{ background: 'var(--bg-secondary)' }} />}>
    {children}
  </Suspense>
)

const DashboardView = memo(() => {
  const { safeToSpend, remaining, dailyLimit, daysLeft, weekRemaining, monthTotal } = useBudget()
  const { todayTotal } = useAnalytics()

  return (
    <div className="flex flex-col gap-4">
      <motion.h1
        className="text-2xl font-bold tracking-tight"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        Dashboard
      </motion.h1>

      <BudgetSettings />
      <OverspendingWarning />

      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Safe to Spend" value={safeToSpend} sublabel={`Income - ${formatAmount(Math.abs(safeToSpend - remaining))}`} delay={0.05} />
        <StatCard label="Today" value={todayTotal} sublabel="Spent today" delay={0.1} />
        <StatCard label="Daily Limit" value={dailyLimit} sublabel={`₹${dailyLimit.toFixed(0)}/day for ${daysLeft} days`} delay={0.15} />
        <StatCard label="This Week" value={monthTotal > 0 ? monthTotal : 0} sublabel={`${remaining >= 0 ? '+' : ''}₹${remaining.toFixed(0)} left`} delay={0.2} />
      </div>

      <StreakCounter />
      <CategoryAnalytics />

      <ChartSuspense><CategoryPieChart /></ChartSuspense>
      <ChartSuspense><MonthlyTrendChart /></ChartSuspense>
      <ChartSuspense><WeeklyComparisonChart /></ChartSuspense>

      <InsightsPanel />
    </div>
  )
})

export default DashboardView
