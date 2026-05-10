import { memo } from 'react'

const MAX_AMOUNT = 999999.99

const AmountInput = memo(({ value, onChange }) => {
  return (
    <input
      type="text"
      inputMode="decimal"
      value={value}
      onChange={(e) => {
        let v = e.target.value.replace(/[^0-9.]/g, '')
        const parts = v.split('.')
        if (parts.length > 2) parts[1] = parts.slice(1).join('')
        if (parts[1] && parts[1].length > 2) parts[1] = parts[1].slice(0, 2)
        v = parts.join('.')
        const num = parseFloat(v)
        if (num > MAX_AMOUNT) {
          e.target.value = MAX_AMOUNT.toString()
          onChange(MAX_AMOUNT.toString())
          return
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
