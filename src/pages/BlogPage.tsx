import { Link } from 'react-router'
import { lookup } from '../content/lookup.ts'
import { articles } from '../data/blog.ts'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { useI18n } from '../i18n/useI18n.ts'
import { fill } from '../lib/text.ts'
import { Container } from '../components/ui/Container.tsx'
import { PageHeader } from '../components/ui/PageHeader.tsx'
import { ProvisionalNotice } from '../components/ui/ProvisionalNotice.tsx'
import { EmptyBlock } from '../components/ui/StateMessage.tsx'

export function BlogPage() {
  const { messages } = useI18n()
  usePageMeta(messages.meta.blogTitle, messages.meta.blogDescription, 'noindex,follow')
  const visible = articles.flatMap((article) => {
    const copy = lookup(messages.blog.articles, article.slug)
    return copy ? [{ article, copy }] : []
  })

  return (
    <>
      <PageHeader eyebrow={messages.blog.eyebrow} title={messages.blog.title} lede={messages.blog.lede} />
      <Container className="space-y-8 py-12 sm:py-16">
        <ProvisionalNotice title={messages.flags.draft}>{messages.blog.notice}</ProvisionalNotice>
        {visible.length === 0 ? <EmptyBlock title={messages.blog.empty} /> : null}
        <div className="grid gap-4 md:grid-cols-2">
          {visible.map(({ article, copy }) => (
            <article key={article.slug} className="flex h-full flex-col border border-line p-6 sm:p-8">
              <p className="text-xs font-medium tracking-[0.16em] text-plum uppercase">
                {messages.blog.draft} · {fill(messages.blog.reading, { count: article.readingMinutes })}
              </p>
              <h2 className="mt-4 text-4xl text-ink">{copy.title}</h2>
              <p className="mt-4 flex-1 leading-relaxed text-ink-soft">{copy.excerpt}</p>
              <Link
                to={`/blog/${article.slug}`}
                className="mt-6 text-sm text-plum underline decoration-gold/70 underline-offset-4"
              >
                {messages.cta.readMore}
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </>
  )
}
