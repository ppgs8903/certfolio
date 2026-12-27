import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import { CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { BlurFade } from '../components/magicui/blur-fade'
import { MagicCard } from '../components/magicui/magic-card'
import { SafariFrame } from '../components/magicui/extra'
import { sites } from '../lib/sites'
import { breadcrumbLd, jsonLd, seo } from '../lib/seo'
import { Breadcrumbs } from '../components/breadcrumbs'

export const Route = createFileRoute('/websites')({
  head: () => ({
    ...seo(
      '/websites/',
      'Websites — Certfolio',
      'Published websites: POW! ARCADE mini-games, LogicOracly official site, PostLingo Reddit translator, and Certfolio itself.',
    ),
    scripts: [
      ...jsonLd({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Published websites',
        itemListElement: sites.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: s.url })),
      }),
      ...breadcrumbLd([
        { name: 'Home', path: '/' },
        { name: 'Websites', path: '/websites/' },
      ]),
    ],
  }),
  component: Websites,
})

function Websites() {
  const { t } = useTranslation()
  return (
    <main id="main" className="mx-auto max-w-6xl px-6 py-14 pb-20">
      <Breadcrumbs items={[{ name: 'Home', to: '/' }, { name: t('websites.title') }]} />
      <BlurFade>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{t('websites.title')}</h1>
        <p className="mt-3.5 max-w-xl text-lg text-slate">{t('websites.sub')}</p>
      </BlurFade>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {sites.map((s, i) => (
          <li key={s.url}>
            <BlurFade delay={0.08 + i * 0.06} className="h-full">
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="block h-full">
                <SafariFrame url={s.url.replace('https://', '')}>
                  <MagicCard className={`${s.tint} h-full transition-shadow duration-300 hover:shadow-md`}>
                    <CardHeader className="p-7">
                      <div className="mb-3 flex items-start justify-between">
                        <s.icon className="size-8 text-primary-pressed" strokeWidth={1.75} />
                        <ArrowUpRight className="size-5 text-steel" />
                      </div>
                      <CardTitle as="h2">{s.key === 'self' ? t('websites.selfName') : s.name}</CardTitle>
                      <CardDescription className="text-[15px] text-slate">{t(`websites.${s.key}`)}</CardDescription>
                    </CardHeader>
                  </MagicCard>
                </SafariFrame>
              </a>
            </BlurFade>
          </li>
        ))}
      </ul>
    </main>
  )
}
