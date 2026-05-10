import { memo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { CATEGORIES } from '../../constants/categories'
import { useExpenses } from '../../hooks/useExpenses'
import { startOfWeek, endOfWeek, subWeeks, isSameWeek } from 'date-fns'

const STORAGE_KEY = 'expense-tracker'

const WeeklyComparisonChart = memo(() => {
  const { expenses } = useExpenses(STORAGE_KEY)
  const thisWeekStart = startOfWeek(new Date())
  const thisWeekEnd = endOfWeek(new Date())
  const lastWeekStart = subWeeks(thisWeekStart, 1)
  const lastWeekEnd = subWeeks(thisWeekEnd, 1)

  const data = CATEGORIES.map((cat) => {
    const thisWeek = expenses
      .filter((e) => {
        const d = new Date(e.createdAt)
        return d >= thisWeekStart && d <= thisWeekEnd && e.category === cat.id
      })
      .reduce((s, e) => s + e.amount, 0)
    const lastWeek = expenses
      .filter((e) => {
        const d = new Date(e.createdAt)
        return d >= lastWeekStart && d <= lastWeekEnd && e.category === cat.id
      })
      .reduce((s, e) => s + e.amount, 0)
    return { name: cat.emoji + ' ' + cat.label, thisWeek, lastWeek }
  })

  return (
    <div className="overflow-hidden rounded-2xl p-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
      <h3 className="mb-3 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>
        This Week vs Last Week
      </h3>
      <div style={{ height: 240 }}>
        <ResponsiveContainer width="100%">
          <BarChart data={data} margin={{ top: 0, right: 4, left: 4, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke="var(--text-secondary)" />
            <YAxis tick={{ fontSize: 9 }} stroke="var(--text-secondary)" />
            <Tooltip
              contentStyle={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                color: 'var(--text-primary)',
              }}
            />
            <Legend />
            <Bar dataKey="thisWeek" fill="var(--accent)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="lastWeek" fill="var(--text-secondary)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
})

export default WeeklyComparisonChart
