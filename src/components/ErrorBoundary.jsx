import { Component } from 'react'

class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
          <h1 className="mb-2 text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Something went wrong
          </h1>
          <p className="mb-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {this.state.error.message}
          </p>
          <button
            onClick={() => {
              this.setState({ error: null })
              window.location.reload()
            }}
            className="rounded-xl px-6 py-3 font-semibold text-white transition"
            style={{ background: 'var(--accent)' }}
          >
            Reload
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
