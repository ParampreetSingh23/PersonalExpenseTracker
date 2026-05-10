import { memo } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { eachDayOfInterval, startOfMonth, endOfMonth, format, isSameDay } from 'date-fns'
import { useExpenses } from '../../hooks/useExpenses'

const STORAGE_KEY = 'expense-tracker'

const MonthlyTrendChart = memo(() => {
  const { expenses } = useExpenses(STORAGE_KEY)
  const monthStart = startOfMonth(new Date())
  const monthEnd = endOfMonth(new Date())
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const data = days.map((day) => {
    const total = expenses
      .filter((e) => isSameDay(new Date(e.createdAt), day))
      .reduce((s, e) => s + e.amount, 0)
    return { date: format(day, 'dd'), amount: total }
  })

  return (
    <div className="overflow-hidden rounded-2xl p-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
      <h3 className="mb-3 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>
        Monthly Spending Trend
      </h3>
      <div style={{ height: 200 }}>
        <ResponsiveContainer width="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="var(--text-secondary)" />
            <YAxis tick={{ fontSize: 10 }} stroke="var(--text-secondary)" />
            <Tooltip
              contentStyle={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                color: 'var(--text-primary)',
              }}
            />
            <Line
              type="monotone"
              dataKey="amount"
              stroke="var(--accent)"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
})

export default MonthlyTrendChart
