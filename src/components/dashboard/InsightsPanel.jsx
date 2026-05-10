import { memo, useState, useCallback } from 'react'
import { useAnalytics } from '../../hooks/useAnalytics'

const InsightsPanel = memo(() => {
  const { insights } = useAnalytics()
  const [open, setOpen] = useState(false)

  const toggle = useCallback(() => setOpen((o) => !o), [])

  if (!insights.length && !open) {
    return (
      <button
        onClick={toggle}
        className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
      >
        Monthly Insights
        <span className="text-xs">▼</span>
      </button>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
      <button
        onClick={toggle}
        className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold"
        style={{ color: 'var(--text-primary)' }}
      >
        Monthly Insights
        <span className="text-xs" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 200ms' }}>
          ▼
        </span>
      </button>
      {open && (
        <div className="px-4 pb-4">
          {insights.length === 0 ? (
            <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Not enough data yet. Add expenses to see insights.
            </div>
          ) : (
            <div className="space-y-2">
              {insights.map((insight, i) => (
                <div
                  key={i}
                  className="rounded-xl p-3 text-sm"
                  style={{
                    background: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                  }}
                >
                  💡 {insight.text}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
})

export default InsightsPanel
