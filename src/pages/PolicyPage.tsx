import { useParams } from 'react-router'
import { lookup } from '../content/lookup.ts'
import { policies } from '../data/policies.ts'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { useI18n } from '../i18n/useI18n.ts'
import { fill } from '../lib/text.ts'
import { Breadcrumb } from '../components/ui/Breadcrumb.tsx'
import { Button } from '../components/ui/Button.tsx'
import { Container } from '../components/ui/Container.tsx'
import { Longform } from '../components/ui/Longform.tsx'
import { ProvisionalNotice } from '../components/ui/ProvisionalNotice.tsx'

export function PolicyPage() {
  const { slug } = useParams()
  const { messages } = useI18n()
  const known = policies.some((policy) => policy.slug === slug)
  const copy = slug ? lookup(messages.policies.entries, slug) : undefined
  const found = Boolean(known && copy)

  usePageMeta(
    found && copy ? fill(messages.meta.policyTitle, { title: copy.title }) : messages.meta.homeTitle,
    found && copy ? fill(messages.meta.policyDescription, { description: copy.description }) : messages.meta.homeDescription,
    'noindex,follow',
  )

  if (!found || !copy) {
    return (
      <Container className="pt-32 pb-20">
        <h1 className="text-5xl text-ink">{messages.policies.notFoundTitle}</h1>
        <p className="mt-4 text-ink-soft">{messages.policies.notFoundBody}</p>
        <Button to="/" className="mt-8">
          {messages.nav.home}
        </Button>
      </Container>
    )
  }

  return (
    <Container className="pt-28 pb-20 sm:pt-36">
      <Breadcrumb
        items={[
          { label: messages.nav.home, to: '/' },
          { label: copy.title },
        ]}
      />
      <p className="mt-8 text-xs font-medium tracking-[0.16em] text-plum uppercase">{messages.policies.undated}</p>
      <h1 className="mt-4 text-5xl text-ink sm:text-6xl">{copy.title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{copy.description}</p>
      <div className="mt-8 max-w-3xl">
        <ProvisionalNotice title={messages.flags.provisional}>{messages.policies.notice}</ProvisionalNotice>
      </div>
      <div className="mt-12">
        <Longform sections={copy.sections} />
      </div>
    </Container>
  )
}
