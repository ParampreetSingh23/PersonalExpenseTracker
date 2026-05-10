import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { LS } from '../utils/storage'

const BudgetContext = createContext(null)
const STORAGE_KEY = 'expense-tracker-budget'
const DEFAULTS = { monthlyIncome: 20000, savingsGoal: 1000, weeklyBudget: 2000 }

export function BudgetProvider({ children }) {
  const [budget, setBudget] = useState(() => {
    const saved = LS.getJSON(STORAGE_KEY)
    return saved || DEFAULTS
  })

  useEffect(() => {
    LS.setJSON(STORAGE_KEY, budget)
  }, [budget])

  const updateBudget = useCallback((updates) => {
    setBudget((prev) => ({ ...prev, ...updates }))
  }, [])

  return (
    <BudgetContext.Provider value={{ budget, updateBudget }}>
      {children}
    </BudgetContext.Provider>
  )
}

export function useBudget() {
  return useContext(BudgetContext)
}
