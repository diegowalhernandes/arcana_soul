import { Button } from '../components/ui/Button.tsx'
import { Container } from '../components/ui/Container.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { useI18n } from '../i18n/useI18n.ts'

export function NotFoundPage() {
  const { messages } = useI18n()
  usePageMeta(messages.meta.notFoundTitle, messages.meta.notFoundDescription, 'noindex,follow')

  return (
    <Container className="pt-36 pb-24">
      <p className="text-xs font-medium tracking-[0.22em] text-plum uppercase">404</p>
      <h1 className="mt-4 max-w-xl text-5xl text-ink sm:text-6xl">{messages.notFound.title}</h1>
      <p className="mt-5 max-w-lg text-lg text-ink-soft">{messages.notFound.body}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button to="/">{messages.nav.home}</Button>
        <Button to="/servicos" variant="secondary" className="text-ink">
          {messages.cta.viewServices}
        </Button>
      </div>
    </Container>
  )
}
