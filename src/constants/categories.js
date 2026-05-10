export const CATEGORIES = [
  { id: 'food', label: 'Food', emoji: '🍔' },
  { id: 'transport', label: 'Transport', emoji: '🚗' },
  { id: 'shopping', label: 'Shopping', emoji: '🛍️' },
  { id: 'bills', label: 'Bills', emoji: '📄' },
  { id: 'entertainment', label: 'Fun', emoji: '🎬' },
  { id: 'health', label: 'Health', emoji: '🏥' },
  { id: 'other', label: 'Other', emoji: '📌' },
]

export const VALID_CATEGORIES = new Set(CATEGORIES.map((c) => c.id))
