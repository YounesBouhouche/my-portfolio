import { createRootRoute } from '@tanstack/react-router'
import App from '../App'
import NotFoundPage from '../components/routes/NotFoundPage'

export const Route = createRootRoute({
  component: App,
  notFoundComponent: () => <NotFoundPage />,
  errorComponent: ({ error }) => (
    <div className="min-h-[calc(100vh-72px)] bg-background flex flex-col pt-32 pb-20 px-6 items-center">
      <div className="max-w-2xl mx-auto w-full text-center mb-10">
        <span className="section-eyebrow mb-3">Application Error</span>
        <h1 className="font-heading text-4xl md:text-6xl font-light text-ink leading-tight">
          Something went <strong className="font-bold">wrong</strong>.
        </h1>
      </div>
      <div className="max-w-2xl mx-auto w-full bg-surface border border-border">
        <div className="border-b border-border px-4 py-3 flex items-center justify-between">
          <span className="font-mono text-xs text-red-500 uppercase tracking-wider">Error Trace</span>
          <span className="font-mono text-xs text-ink-muted">younes-portfolio</span>
        </div>
        <div className="p-6 font-mono text-sm leading-relaxed text-ink-secondary break-words">
          {error instanceof Error ? error.message : 'An unexpected error occurred.'}
        </div>
      </div>
    </div>
  ),
})
