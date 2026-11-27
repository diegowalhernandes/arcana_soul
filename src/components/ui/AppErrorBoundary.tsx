import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = { children: ReactNode }
type State = { hasError: boolean }

export class AppErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error)
    console.error(info.componentStack)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div className="flex min-h-svh items-center bg-ivory px-6 text-ink">
        <div className="max-w-md">
          <p className="text-xs font-medium tracking-[0.22em] text-plum uppercase">Arcana Soul</p>
          <h1 className="mt-4 text-4xl">Algo saiu do esperado.</h1>
          <p className="mt-3 text-ink-soft">Something unexpected happened. Recarregue a página para continuar.</p>
          <button
            type="button"
            className="mt-6 inline-flex min-h-11 items-center bg-plum px-5 text-sm text-ivory"
            onClick={() => window.location.reload()}
          >
            Recarregar / Reload
          </button>
        </div>
      </div>
    )
  }
}
