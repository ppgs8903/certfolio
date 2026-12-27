import { Link, createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { ArrowRight, ArrowUpRight, BookOpenText, ChevronRight, GraduationCap, Sparkles } from 'lucide-react'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { Card, CardDescription, CardTitle } from '../components/ui/card'
import { Carousel, CarouselItem, CarouselNext, CarouselPrevious } from '../components/ui/carousel'
import { BlurFade } from '../components/magicui/blur-fade'
import { DotPattern } from '../components/magicui/dot-pattern'
import { Marquee } from '../components/magicui/marquee'
import { siteData } from '../data/site'
import { sites } from '../lib/sites'
import { jsonLd, seo } from '../lib/seo'
import BlurText from '../components/reactbits/blur-text'

// Layout follows same-type sites, no invented structure:
// - Magic UI SaaS template section order: Hero -> Logos (Marquee) ->
//   Features/Projects -> Blog -> CTA (pro.magicui.design/docs/templates/saas)
// - Magic UI Portfolio template (dillionverma/magicuidesign, MIT):
//   About, resume-style lists, Skills badges, ProjectsSection cards,
//   Contact. Colors: Vercel DESIGN.md tokens only.
// Container is constant: max-w-6xl px-6, identical to header/footer,
// so left/right edges align on every section.
export const Route = createFileRoute('/')({
  head: () => ({
    ...seo(
      '/',
      'Certfolio — Certificates, Websites & Blog',
      'Certfolio collects a Tohoku University gacco certificate (85%), published websites like POW! ARCADE, LogicOracly and PostLingo, and a learning blog.',
    ),
    scripts: jsonLd({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Certfolio highlights',
      itemListElement: sites.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: s.url })),
    }),
  }),
  component: Home,
})

const BLUR_FADE_DELAY = 0.04
const marqueeItems = [
  'Tohoku University',
  'gacco / JMOOC',
  'AI in Society',
  '85% score',
  'POW! ARCADE',
  'LogicOracly',
  'PostLingo',
  'TanStack Start',
  'Magic UI',
  'shadcn/ui',
]

function Home() {
  const { t } = useTranslation()
  type Slide = {
    key: string
    to?: '/certificates' | '/blog/gacco-ga149'
    href?: string
    img?: string
    alt?: string
    badge?: string
    icon?: typeof BookOpenText
    title: string
    desc: string
    tags: string[]
  }
  const slides: Slide[] = [
    {
      key: 'cert',
      to: '/certificates',
      img: '/certfolio/certificates/gacco-ga149-masked.jpg',
      alt: t('cert.alt'),
      badge: '85%',
      title: t('cards.certTitle'),
      desc: t('cards.certDesc'),
      tags: ['gacco', 'JMOOC', 'AI'],
    },
    ...sites.slice(0, 3).map((s) => ({
      key: s.key,
      href: s.url,
      icon: s.icon,
      title: s.name,
      desc: t(`websites.${s.key}`),
      tags: ['website', 'live'],
    })),
    {
      key: 'blog',
      to: '/blog/gacco-ga149',
      icon: BookOpenText,
      title: t('cards.blogTitle'),
      desc: t('blog.postDesc'),
      tags: ['gacco', 'course-review', 'practice'],
    },
  ]
  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-6">
      {/* Hero — SaaS template: headline, sub, two CTAs, DotPattern */}
      <section id="hero" className="relative overflow-hidden py-16 text-center sm:py-24">
        <DotPattern className="[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center">
          <BlurFade delay={BLUR_FADE_DELAY}>
            <h1 className="text-4xl font-bold tracking-tighter text-balance sm:text-6xl">{t('hero.title')}</h1>
          </BlurFade>
          {/* React Bits BlurText (official), words resolve from blur; full text kept sr-only */}
          <BlurText
            key={t('hero.sub')}
            text={t('hero.sub')}
            animateBy="words"
            direction="top"
            delay={25}
            className="mt-5 max-w-2xl justify-center text-base text-balance text-slate sm:text-lg"
          />
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link to="/certificates">
                  {t('hero.ctaCert')} <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/blog">
                  {t('hero.ctaBlog')} <BookOpenText />
                </Link>
              </Button>
            </div>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <dl className="mt-12 grid grid-cols-3 gap-8 sm:gap-16">
              {[
                ['85%', t('hero.statScore')],
                ['4', t('hero.statSites')],
                ['9', t('hero.statPages')],
              ].map(([value, label]) => (
                <div key={label} className="flex flex-col">
                  <dd className="order-1 text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">{value}</dd>
                  <dt className="order-2 mt-1 text-xs text-steel">{label}</dt>
                </div>
              ))}
            </dl>
          </BlurFade>
        </div>
      </section>

      {/* Logos — Magic UI Marquee, official mask fade */}
      <section aria-label="Highlights" className="border-y py-5">
        <Marquee
          pauseOnHover
          className="[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [--duration:28s]"
        >
          {marqueeItems.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 rounded-full border bg-surface px-4 py-1.5 text-sm font-medium whitespace-nowrap text-charcoal"
            >
              <Sparkles className="size-3.5 text-steel" /> {item}
            </li>
          ))}
        </Marquee>
      </section>

      {/* Featured — shadcn Carousel (embla), official card style */}
      <section id="projects" aria-labelledby="featured-heading" className="py-16">
        <BlurFade delay={BLUR_FADE_DELAY}>
          {/* Section heading pattern: Magic UI Portfolio ProjectsSection */}
          <div className="mx-auto max-w-2xl space-y-4 text-center">
            <h2 id="featured-heading" className="text-3xl font-bold tracking-tighter text-balance sm:text-5xl">
              {t('sections.featuredSub')}
            </h2>
            <p className="mx-auto max-w-[600px] text-balance text-slate md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {t('sections.featuredDesc')}
            </p>
          </div>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <Carousel className="mt-12 w-full">
            {slides.map((s) => {
              const card = (
                <Card className="flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-md">
                  {s.img ? (
                    <div className="relative">
                      <img
                        src={s.img}
                        alt={s.alt}
                        width={2339}
                        height={1654}
                        loading="lazy"
                        decoding="async"
                        className="block h-44 w-full object-cover object-top"
                      />
                      <Badge className="absolute top-2 right-2 px-2 py-0 text-[10px]">{s.badge}</Badge>
                    </div>
                  ) : (
                    <div className="flex h-44 items-center justify-center bg-surface">
                      {s.icon ? <s.icon className="size-10 text-primary-pressed" strokeWidth={1.5} /> : null}
                    </div>
                  )}
                  <div className="flex flex-1 flex-col px-5 py-4">
                    <CardTitle className="text-base">{s.title}</CardTitle>
                    <CardDescription className="mt-2 flex-1 text-sm text-slate">{s.desc}</CardDescription>
                    <ul className="mt-4 flex flex-wrap gap-1" aria-label="Tags">
                      {s.tags.map((tag) => (
                        <li key={tag}>
                          <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">
                            {tag}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              )
              return (
                <CarouselItem key={s.key} className="pb-1">
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="block h-full">
                      {card}
                    </a>
                  ) : (
                    <Link to={s.to ?? '/'} className="block h-full">
                      {card}
                    </Link>
                  )}
                </CarouselItem>
              )
            })}
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </BlurFade>
      </section>

      {/* About + Skills — Portfolio template, two equal columns */}
      <section className="grid grid-cols-1 gap-12 border-t py-16 lg:grid-cols-2">
        <section id="about" aria-labelledby="about-heading" className="min-w-0">
          <BlurFade delay={BLUR_FADE_DELAY}>
            <h2 id="about-heading" className="text-xl font-bold">
              {t('sections.about')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">{t('cert.desc')}</p>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 2}>
            <Link
              to="/certificates"
              className="group mt-4 flex items-center gap-x-3 rounded-xl px-2 py-3 transition-colors duration-200 hover:bg-surface"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full border bg-surface">
                <GraduationCap className="size-5 text-primary-pressed" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1 text-sm font-semibold">
                  {t('cert.course')}
                  <ChevronRight className="size-4 shrink-0 text-steel" />
                </span>
                <span className="block truncate text-xs text-slate">Tohoku University · gacco ga149</span>
              </span>
              <span className="shrink-0 text-right">
                <span className="block text-sm font-semibold">85%</span>
                <time dateTime="2026-12-27" className="block text-xs text-steel tabular-nums">
                  2026-12-27
                </time>
              </span>
            </Link>
          </BlurFade>
        </section>
        <section aria-labelledby="works-heading" className="min-w-0">
          <BlurFade delay={BLUR_FADE_DELAY}>
            <h2 id="works-heading" className="text-xl font-bold">
              {t('sections.works')}
            </h2>
          </BlurFade>
          <ul className="mt-1">
            {sites.slice(0, 3).map((s, i) => (
              <BlurFade key={s.key} delay={BLUR_FADE_DELAY * (2 + i)}>
                <li>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-x-3 rounded-xl px-2 py-3 transition-colors duration-200 hover:bg-surface"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full border bg-surface">
                      <s.icon className="size-5 text-primary-pressed" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1 text-sm font-semibold">
                        {s.name}
                        <ArrowUpRight className="size-3.5 shrink-0 text-steel" />
                      </span>
                      <span className="block truncate text-xs text-slate">{t(`websites.${s.key}`)}</span>
                    </span>
                  </a>
                </li>
              </BlurFade>
            ))}
          </ul>
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 id="skills-heading" className="mt-8 text-xl font-bold">
              {t('sections.skills')}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-labelledby="skills-heading">
              {siteData.skills.map((skill) => (
                <li key={skill}>
                  <Badge variant="outline" className="px-2 py-0.5 text-xs">
                    {skill}
                  </Badge>
                </li>
              ))}
            </ul>
          </BlurFade>
        </section>
      </section>


      {/* CTA — SaaS template closing section */}
      <section id="contact" aria-labelledby="contact-heading" className="border-t py-16 pb-24 text-center">
        <BlurFade delay={BLUR_FADE_DELAY}>
          <div className="mx-auto max-w-2xl space-y-4 text-center">
            <h2 id="contact-heading" className="text-3xl font-bold tracking-tighter text-balance sm:text-5xl">
              {t('sections.ctaTitle')}
            </h2>
            <p className="mx-auto max-w-[600px] text-balance text-slate md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {t('sections.ctaSub')}
            </p>
          </div>
          <Button asChild size="lg" className="mt-8">
            <Link to="/certificates">
              {t('sections.ctaButton')} <ArrowRight />
            </Link>
          </Button>
        </BlurFade>
      </section>
    </main>
  )
}
