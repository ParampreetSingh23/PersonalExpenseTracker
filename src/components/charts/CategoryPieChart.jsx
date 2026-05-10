import { memo } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { CATEGORIES } from '../../constants/categories'
import { useAnalytics } from '../../hooks/useAnalytics'

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#22c55e', '#06b6d4', '#6b7280']

const CategoryPieChart = memo(() => {
  const { categoryTotals, monthlyTotal } = useAnalytics()

  const data = CATEGORIES.filter((c) => categoryTotals[c.id])
    .map((c) => ({ name: c.label, value: categoryTotals[c.id] || 0 }))

  if (data.length === 0) return null

  return (
    <div className="overflow-hidden rounded-2xl p-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
      <h3 className="mb-3 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>
        Spending by Category
      </h3>
      <div style={{ height: 240 }}>
        <ResponsiveContainer width="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={3}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                color: 'var(--text-primary)',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        {data.map((d, i) => (
          <span key={d.name} className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
            {d.name}
          </span>
        ))}
      </div>
    </div>
  )
})

export default CategoryPieChart
