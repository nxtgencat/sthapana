import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Button } from '@/ui/Button'

interface Props {
  children: ReactNode
}

interface State {
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) console.error('Route error', error, info)
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="flex min-h-[80svh] items-center justify-center bg-ink-950 px-6">
        <div className="max-w-md">
          <p className="font-display text-[clamp(28px,4vw,40px)] leading-tight text-bone">
            Something broke on this page.
          </p>
          <p className="mt-3 text-[14px] leading-relaxed text-bone-muted">
            The rest of the shop is still here. Try again, or go back to the beginning.
          </p>
          <div className="mt-6 flex gap-3">
            <Button size="sm" onClick={() => this.setState({ error: null })}>
              Try again
            </Button>
            <Button size="sm" variant="outline" onClick={() => window.location.assign('/')}>
              Home
            </Button>
          </div>
          {import.meta.env.DEV ? (
            <pre className="mt-6 overflow-auto rounded-[8px] border border-hairline-dark bg-ink-900 p-3 text-[12px] text-bone-muted">
              {this.state.error.message}
            </pre>
          ) : null}
        </div>
      </div>
    )
  }
}
