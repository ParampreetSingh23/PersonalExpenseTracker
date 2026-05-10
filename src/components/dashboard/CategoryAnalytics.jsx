import { memo } from 'react'
import { motion } from 'framer-motion'
import { CATEGORIES } from '../../constants/categories'
import { formatAmount } from '../../constants/currency'
import { useAnalytics } from '../../hooks/useAnalytics'

const CategoryAnalytics = memo(() => {
  const { categoryTotals, monthlyTotal, topCategory } = useAnalytics()

  if (monthlyTotal === 0) return null

  const sorted = CATEGORIES.filter((c) => categoryTotals[c.id])
    .sort((a, b) => (categoryTotals[b.id] || 0) - (categoryTotals[a.id] || 0))

  return (
    <div className="overflow-hidden rounded-2xl p-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
      <h3 className="mb-3 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>
        Category Breakdown
      </h3>
      <div className="space-y-3">
        {sorted.map((cat, i) => {
          const total = categoryTotals[cat.id] || 0
          const pct = ((total / monthlyTotal) * 100).toFixed(0)
          const isTop = topCategory?.category === cat.id

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1.5">
                  <span>{cat.emoji}</span>
                  <span style={{ color: 'var(--text-primary)' }}>{cat.label}</span>
                  {isTop && <span className="text-xs" style={{ color: 'var(--accent)' }}>• Top</span>}
                </span>
                <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {formatAmount(total)}
                </span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full" style={{ background: 'var(--bg-secondary)' }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.05 + 0.2 }}
                  className="h-full rounded-full"
                  style={{ background: 'var(--accent)' }}
                />
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
})

export default CategoryAnalytics
