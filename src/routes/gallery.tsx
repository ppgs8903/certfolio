import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Expand } from 'lucide-react'
import { Badge } from '../components/ui/badge'
import { CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { BlurFade } from '../components/magicui/blur-fade'
import { MagicCard } from '../components/magicui/magic-card'
import { sites } from '../lib/sites'
import { Suspense, lazy } from 'react'
const GallerySorter = lazy(() => import('../components/gallery-extras').then((m) => ({ default: m.GallerySorter })))
const VirtualIndex = lazy(() => import('../components/gallery-extras').then((m) => ({ default: m.VirtualIndex })))
import { breadcrumbLd, jsonLd, seo, SITE } from '../lib/seo'
import { Breadcrumbs } from '../components/breadcrumbs'

export const Route = createFileRoute('/gallery')({
  head: () => ({
    ...seo(
      '/gallery/',
      'Gallery — Certfolio',
      'Gallery of the masked Tohoku University gacco certificate and website showcase cards for POW! ARCADE, LogicOracly, PostLingo and Certfolio.',
    ),
    scripts: [
      ...jsonLd({
        '@context': 'https://schema.org',
        '@type': 'ImageGallery',
        name: 'Certfolio gallery',
        url: `${SITE}/gallery/`,
        image: `${SITE}/certificates/gacco-ga149-masked.jpg`,
      }),
      ...breadcrumbLd([
        { name: 'Home', path: '/' },
        { name: 'Gallery', path: '/gallery/' },
      ]),
    ],
  }),
  component: Gallery,
})

function Gallery() {
  const { t } = useTranslation()
  return (
    <main id="main" className="mx-auto max-w-6xl px-6 py-14 pb-20">
      <Breadcrumbs items={[{ name: 'Home', to: '/' }, { name: t('gallery.title') }]} />
      <BlurFade>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{t('gallery.title')}</h1>
        <p className="mt-3.5 max-w-xl text-lg text-slate">{t('gallery.sub')}</p>
      </BlurFade>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <li className="sm:col-span-2">
          <BlurFade className="h-full">
            <Dialog>
              <DialogTrigger asChild>
                <button type="button" className="group block h-full w-full text-left">
                  <MagicCard className="h-full overflow-hidden bg-tint-lavender">
                    <div className="relative">
                      <img
                        src="/certfolio/certificates/gacco-ga149-masked.jpg"
                        alt={t('cert.alt')}
                        width={2339}
                        height={1654}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full"
                      />
                      <span className="absolute top-3 right-3 rounded-full bg-background/90 p-2 shadow">
                        <Expand className="size-4" />
                      </span>
                    </div>
                    <CardHeader className="p-6">
                      <Badge variant="secondary" className="mb-2 w-fit bg-background/70">
                        gacco / JMOOC · 85%
                      </Badge>
                      <CardTitle as="h2">{t('gallery.certCaption')}</CardTitle>
                      <CardDescription className="text-[15px] text-slate">{t('cert.course')}</CardDescription>
                    </CardHeader>
                  </MagicCard>
                </button>
              </DialogTrigger>
              <DialogContent>
                <DialogTitle>{t('gallery.certCaption')}</DialogTitle>
                <DialogDescription className="mt-1 text-sm text-slate">
                  {t('cert.course')} · <time dateTime="2026-12-27">2026-12-27</time> · 85%
                </DialogDescription>
                <img
                  src="/certfolio/certificates/gacco-ga149-masked.jpg"
                  alt={t('cert.alt')}
                  width={2339}
                  height={1654}
                  loading="lazy"
                  decoding="async"
                  className="mt-4 block h-auto w-full rounded-xl"
                />
              </DialogContent>
            </Dialog>
          </BlurFade>
        </li>
        {sites.map((s, i) => (
          <li key={s.url}>
            <BlurFade delay={0.08 + i * 0.06} className="h-full">
              <Dialog>
                <DialogTrigger asChild>
                  <button type="button" className="group block h-full w-full text-left">
                    <MagicCard className={`${s.tint} h-full transition-shadow duration-300 hover:shadow-md`}>
                      <CardHeader className="p-7">
                        <div className="mb-3 flex items-start justify-between">
                          <s.icon className="size-10 text-primary-pressed" strokeWidth={1.5} />
                          <Expand className="size-4 text-steel" />
                        </div>
                        <CardTitle as="h2" className="text-2xl">
                          {s.key === 'self' ? t('websites.selfName') : s.name}
                        </CardTitle>
                        <CardDescription className="text-[15px] text-slate">{t(`websites.${s.key}`)}</CardDescription>
                      </CardHeader>
                    </MagicCard>
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-lg">
                  <DialogTitle className="flex items-center gap-3">
                    <s.icon className="size-7 text-primary" /> {s.key === 'self' ? t('websites.selfName') : s.name}
                  </DialogTitle>
                  <DialogDescription className="mt-3 text-base text-charcoal">
                    {t(`websites.${s.key}`)}
                  </DialogDescription>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
                  >
                    {t('sections.visit')} <ArrowUpRight className="size-4" />
                  </a>
                  <p className="mt-2 text-sm break-all text-steel">{s.url}</p>
                </DialogContent>
              </Dialog>
            </BlurFade>
          </li>
        ))}
      </ul>
      <Suspense fallback={null}>
        <GallerySorter />
      </Suspense>
      <Suspense fallback={null}>
        <VirtualIndex />
      </Suspense>
    </main>
  )
}
