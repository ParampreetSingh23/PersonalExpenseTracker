import { memo } from 'react'
import { motion } from 'framer-motion'
import { useStreak } from '../../hooks/useStreak'

const MOTIVATIONS = {
  0: 'Start a no-spend streak! 🚀',
  1: 'Day 1 — Great start! 🔥',
  3: '3 days — You\'re getting the hang of it! 💪',
  7: 'A week! That\'s incredible! 🌟',
  14: 'Two weeks! You\'re a spending master! 👑',
  30: 'One month — legendary! 🏆',
}

const StreakCounter = memo(() => {
  const { currentStreak, longestStreak, status } = useStreak()

  const getMessage = () => {
    if (status === 'active') return 'Today you spent — streak paused'
    const keys = Object.keys(MOTIVATIONS).map(Number).reverse()
    for (const k of keys) {
      if (currentStreak >= k) return MOTIVATIONS[k]
    }
    return `${currentStreak} day${currentStreak !== 1 ? 's' : ''} without spending!`
  }

  const statusColor = status === 'active' ? '#f59e0b' : status === 'growing' ? '#22c55e' : '#9ca3af'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="overflow-hidden rounded-2xl p-5 text-center"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
    >
      <div className="mb-2 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
        No-Spend Streak
      </div>
      <div className="flex items-center justify-center gap-3">
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: status === 'growing' ? Infinity : 0 }}
        >
          {status === 'growing' ? '🔥' : status === 'active' ? '⚡' : '🌱'}
        </motion.span>
        <span
          className="text-4xl font-bold"
          style={{ color: statusColor }}
        >
          {currentStreak}
        </span>
      </div>
      <div className="mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
        {getMessage()}
      </div>
      {longestStreak > 0 && (
        <div className="mt-2 text-xs font-medium" style={{ color: 'var(--accent)' }}>
          Best: {longestStreak} day{longestStreak !== 1 ? 's' : ''}
        </div>
      )}
    </motion.div>
  )
})

export default StreakCounter
