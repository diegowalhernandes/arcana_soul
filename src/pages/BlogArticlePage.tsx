import { Link, useParams } from 'react-router'
import { lookup } from '../content/lookup.ts'
import { articles } from '../data/blog.ts'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { useI18n } from '../i18n/useI18n.ts'
import { fill } from '../lib/text.ts'
import { Breadcrumb } from '../components/ui/Breadcrumb.tsx'
import { Button } from '../components/ui/Button.tsx'
import { Container } from '../components/ui/Container.tsx'
import { Longform } from '../components/ui/Longform.tsx'
import { ProvisionalNotice } from '../components/ui/ProvisionalNotice.tsx'

export function BlogArticlePage() {
  const { slug } = useParams()
  const { messages } = useI18n()
  const meta = articles.find((article) => article.slug === slug)
  const copy = slug ? lookup(messages.blog.articles, slug) : undefined
  const found = Boolean(meta && copy)

  usePageMeta(
    found && copy ? fill(messages.meta.articleTitle, { title: copy.title }) : messages.meta.blogTitle,
    found && copy ? copy.description : messages.meta.blogDescription,
    'noindex,follow',
  )

  if (!found || !meta || !copy) {
    return (
      <Container className="pt-32 pb-20">
        <h1 className="text-5xl text-ink">{messages.blog.notFoundTitle}</h1>
        <p className="mt-4 text-ink-soft">{messages.blog.notFoundBody}</p>
        <Button to="/blog" className="mt-8">
          {messages.blog.back}
        </Button>
      </Container>
    )
  }

  return (
    <Container className="pt-28 pb-20 sm:pt-36">
      <Breadcrumb
        items={[
          { label: messages.nav.home, to: '/' },
          { label: messages.nav.blog, to: '/blog' },
          { label: copy.title },
        ]}
      />
      <p className="mt-8 text-xs font-medium tracking-[0.16em] text-plum uppercase">
        {messages.blog.draft} · {fill(messages.blog.reading, { count: meta.readingMinutes })}
      </p>
      <h1 className="mt-4 max-w-3xl text-5xl text-ink sm:text-6xl">{copy.title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{copy.excerpt}</p>
      <div className="mt-8 max-w-3xl">
        <ProvisionalNotice title={messages.flags.draft}>{messages.blog.notice}</ProvisionalNotice>
      </div>
      <div className="mt-12">
        <Longform sections={copy.sections} />
      </div>
      <Link to="/blog" className="mt-12 inline-flex text-sm text-plum underline decoration-gold/70 underline-offset-4">
        {messages.blog.back}
      </Link>
    </Container>
  )
}
