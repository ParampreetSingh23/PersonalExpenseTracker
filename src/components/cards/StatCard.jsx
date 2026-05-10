import { motion } from 'framer-motion'
import { memo } from 'react'
import { formatAmount } from '../../constants/currency'

const StatCard = memo(({ label, value, sublabel, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="overflow-hidden rounded-2xl p-4"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
      }}
    >
      <div className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>
        {label}
      </div>
      <div className="mt-1 text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
        {typeof value === 'number' ? formatAmount(value) : value}
      </div>
      {sublabel && (
        <div className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
          {sublabel}
        </div>
      )}
    </motion.div>
  )
})

export default StatCard
