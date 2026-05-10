import { memo } from 'react'
import { formatAmount } from '../../constants/currency'

const ImpulseConfirmModal = memo(({ open, amount, onBuy, onWait }) => {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50">
      <div
        className="w-full rounded-t-3xl p-6 pb-8"
        style={{ background: 'var(--bg-card)' }}
      >
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full" style={{ background: 'var(--border)' }} />
        <h2 className="mb-2 text-lg font-bold">Do you really need this?</h2>
        <p className="mb-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
          Shopping impulse check — spending {formatAmount(parseFloat(amount) || 0)} right now.
        </p>
        <p className="mb-6 text-xs" style={{ color: 'var(--text-secondary)' }}>
          Wait 24 hours and you'll often find you don't need it.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onWait}
            className="flex-1 rounded-xl py-3 text-sm font-medium"
            style={{
              border: '1.5px solid var(--border)',
              color: 'var(--text-primary)',
              background: 'var(--bg-secondary)',
            }}
          >
            Wait 24 Hours
          </button>
          <button
            onClick={onBuy}
            className="flex-1 rounded-xl py-3 text-sm font-semibold text-white"
            style={{ background: 'var(--accent)' }}
          >
            Buy Anyway
          </button>
        </div>
      </div>
    </div>
  )
})

export default ImpulseConfirmModal
