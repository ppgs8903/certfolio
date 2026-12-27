import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import dayjs from 'dayjs'
import uniq from 'lodash/uniq'
import { ArrowRight } from 'lucide-react'
import { Badge } from '../../components/ui/badge'
import { BlurFade } from '../../components/magicui/blur-fade'
import { MagicCard } from '../../components/magicui/magic-card'
import { siteData } from '../../data/site'
import { breadcrumbLd, jsonLd, seo, SITE } from '../../lib/seo'
import { Breadcrumbs } from '../../components/breadcrumbs'

export const Route = createFileRoute('/blog/')({
  head: () => ({
    ...seo(
      '/blog/',
      'Blog — Certfolio',
      'Learning blog: course reviews in website + difficulty + practice questions format, starting with Tohoku University gacco ga149.',
    ),
    scripts: [
      ...jsonLd({
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Certfolio blog',
        url: `${SITE}/blog/`,
        blogPost: siteData.posts.map((p) => ({
          '@type': 'BlogPosting',
          headline: 'gacco ga149 “AI in Society”: difficulty review & final-assignment practice',
          url: `${SITE}/blog/${p.slug}/`,
          datePublished: p.date,
        })),
      }),
      ...breadcrumbLd([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog/' },
      ]),
    ],
  }),
  component: BlogIndex,
})

// Minimal list + featured card + tag filter, inspired by magicuidesign/blog-template (MIT)
function BlogIndex() {
  const { t } = useTranslation()
  const [tag, setTag] = useState<string | null>(null)
  const tags = uniq(siteData.posts.flatMap((p) => [...p.tags]))
  const posts = siteData.posts.filter((p) => !tag || (p.tags as readonly string[]).includes(tag))
  const featured = posts.find((p) => p.featured)
  return (
    <main id="main" className="mx-auto max-w-3xl px-6 py-14 pb-20">
      <Breadcrumbs items={[{ name: 'Home', to: '/' }, { name: t('blog.title') }]} />
      <BlurFade>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{t('blog.title')}</h1>
        <p className="mt-3.5 max-w-xl text-lg text-slate">{t('blog.sub')}</p>
      </BlurFade>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
        <button
          type="button"
          onClick={() => setTag(null)}
          aria-pressed={tag === null}
          className={`rounded-full border px-3.5 py-1.5 text-sm font-medium ${tag === null ? 'bg-primary text-white' : 'bg-surface hover:bg-accent'}`}
        >
          All
        </button>
        {tags.map((tg) => (
          <button
            key={tg}
            type="button"
            onClick={() => setTag(tg)}
            aria-pressed={tag === tg}
            className={`rounded-full border px-3.5 py-1.5 text-sm font-medium ${tag === tg ? 'bg-primary text-white' : 'bg-surface hover:bg-accent'}`}
          >
            #{tg}
          </button>
        ))}
      </div>
      {featured && (
        <BlurFade delay={0.08}>
          <article>
            <Link to="/blog/gacco-ga149" className="mt-8 block">
              <MagicCard className="bg-tint-yellow p-7 transition-shadow duration-300 hover:shadow-md">
                <h2 className="text-2xl leading-snug font-semibold">{t(featured.titleKey)}</h2>
                <p className="mt-2 text-slate">{t(featured.descKey)}</p>
                <p className="mt-4 flex items-center gap-2 text-sm font-medium">
                  <time dateTime={featured.date}>{dayjs(featured.date).format('MMM D, YYYY')}</time> ·{' '}
                  {featured.tags.map((x) => `#${x}`).join(' ')}
                  <ArrowRight className="size-4 text-primary" />
                </p>
              </MagicCard>
            </Link>
          </article>
        </BlurFade>
      )}
      <ul className="mt-10 divide-y">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link to="/blog/gacco-ga149" className="group flex items-baseline gap-4 py-5">
              <time dateTime={p.date} className="shrink-0 text-sm text-steel tabular-nums">
                {dayjs(p.date).format('YYYY-MM-DD')}
              </time>
              <span className="font-semibold group-hover:text-primary">{t(p.titleKey)}</span>
              <span className="ml-auto hidden shrink-0 gap-1.5 sm:flex">
                {p.tags.map((x) => (
                  <Badge key={x} variant="secondary">
                    #{x}
                  </Badge>
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {posts.length === 0 && <p className="mt-8 text-slate">No posts with this tag yet.</p>}
    </main>
  )
}
