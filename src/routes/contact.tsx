import { createFileRoute } from '@tanstack/react-router'
import ContactComponent from '../components/routes/ContactComponent'

export const Route = createFileRoute('/contact')({
  validateSearch: (search: Record<string, unknown>): { email?: string } =>
    typeof search.email === 'string' && search.email.length > 0
      ? { email: search.email }
      : {},
  component: ContactComponent,
})
