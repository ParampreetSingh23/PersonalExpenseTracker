import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BudgetProvider } from './context/BudgetContext'
import { SyncProvider } from './context/SyncContext'

// Initialize theme
const stored = localStorage.getItem('theme')
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
if (stored === 'dark' || (!stored && prefersDark)) {
  document.documentElement.setAttribute('data-theme', 'dark')
}

// PWA install prompt
let installPrompt = null
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  installPrompt = e
  const banner = document.createElement('div')
  banner.className = 'fixed top-4 left-4 right-4 z-50 rounded-2xl p-4 text-center shadow-lg'
  banner.style.background = 'var(--bg-card)'
  banner.style.border = '1px solid var(--border)'
  banner.innerHTML = `
    <p class="text-sm font-semibold" style="color: var(--text-primary)">Install Expense Tracker</p>
    <p class="mt-1 mb-3 text-xs" style="color: var(--text-secondary)">Add to home screen for the best experience</p>
    <div class="flex gap-2 justify-center">
      <button id="install-btn" class="rounded-xl px-5 py-2 text-sm font-semibold text-white" style="background: var(--accent)">Install</button>
      <button id="dismiss-btn" class="rounded-xl px-5 py-2 text-sm font-medium" style="border: 1px solid var(--border); color: var(--text-secondary)">Not now</button>
    </div>
  `
  document.body.appendChild(banner)
  banner.querySelector('#install-btn').addEventListener('click', async () => {
    if (installPrompt) {
      installPrompt.prompt()
      installPrompt = null
    }
    banner.remove()
    localStorage.setItem('pwa-dismissed', 'true')
  })
  banner.querySelector('#dismiss-btn').addEventListener('click', () => {
    banner.remove()
    localStorage.setItem('pwa-dismissed', 'true')
  })
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BudgetProvider>
      <SyncProvider>
        <App />
      </SyncProvider>
    </BudgetProvider>
  </StrictMode>,
)
