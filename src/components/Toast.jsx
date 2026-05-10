import { memo } from 'react'

const Toast = memo(({ message }) => {
  if (!message) return null
  return (
    <div
      className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 animate-fade-in rounded-full px-5 py-2 text-sm font-medium text-white"
      style={{ background: 'var(--accent)' }}
    >
      {message}
    </div>
  )
})

export default Toast
