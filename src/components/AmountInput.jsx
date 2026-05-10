import { memo } from 'react'

const AmountInput = memo(({ value, onChange }) => {
  return (
    <input
      type="text"
      inputMode="decimal"
      value={value}
      onChange={(e) => {
        const v = e.target.value.replace(/[^0-9.]/g, '')
        const parts = v.split('.')
        if (parts.length > 2) {
          parts[1] = parts.slice(1).join('')
          e.target.value = parts.join('.')
        }
        onChange(e.target.value)
      }}
      placeholder="0"
      className="input-amount pl-10"
      aria-label="Amount"
    />
  )
})

export default AmountInput
