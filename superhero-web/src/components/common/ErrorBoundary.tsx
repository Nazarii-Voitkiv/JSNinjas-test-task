import { Component } from 'react'
import type { ReactNode } from 'react'

type Props = { fallback?: (error: Error) => ReactNode; children: ReactNode }
type State = { error: Error | null }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: any) {
    console.error('ErrorBoundary caught:', error, info)
  }

  render() {
    if (this.state.error) {
      if (this.props.fallback) return this.props.fallback(this.state.error)
      return (
        <div className="mx-auto max-w-3xl p-4">
          <h2 className="mb-2 text-lg font-semibold text-red-700">Something went wrong</h2>
          <pre className="whitespace-pre-wrap rounded bg-red-50 p-3 text-xs text-red-800">
            {this.state.error.message}
          </pre>
        </div>
      )
    }
    return this.props.children
  }
}

export default ErrorBoundary
