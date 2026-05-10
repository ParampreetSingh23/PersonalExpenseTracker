// Google Apps Script webhook URL
const WEBHOOK_URL =
  typeof import.meta.env.VITE_WEBHOOK_URL !== 'undefined'
    ? import.meta.env.VITE_WEBHOOK_URL
    : 'https://script.google.com/macros/s/AKfycbwf-C66xOIPK4zA0_ATtjFTjXfDDl0oi7OTfexBvtOZkkQvez0eUe8mMIKISbtk7VfEZQ/exec'

const FETCH_TIMEOUT_MS = 15_000

export async function submitExpense(expense) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS)

  try {
    const res = await fetch(WEBHOOK_URL, {
      method: 'POST',
      mode: 'cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(expense),
      signal: ctrl.signal,
    })

    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: `HTTP ${res.status}` }))
      throw new Error(err.error || 'Failed to submit')
    }

    return res.json()
  } finally {
    clearTimeout(timer)
  }
}

export async function syncPendingExpenses(expenses) {
  const pending = expenses.filter((e) => !e.synced)
  return Promise.allSettled(pending.map(submitExpense))
}
