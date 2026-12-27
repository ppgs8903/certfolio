import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Award, Info } from 'lucide-react'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { BlurFade } from '../components/magicui/blur-fade'
import { MagicCard } from '../components/magicui/magic-card'
import { breadcrumbLd, jsonLd, seo } from '../lib/seo'
import { Breadcrumbs } from '../components/breadcrumbs'

type Item = {
  name: string
  org: string
  desc: string
  url: string
  tint: string
  badge: string
}

const gacco: Item[] = [
  {
    name: '放射線安全社会入門 (ga151)',
    org: 'Tohoku University · gacco',
    desc: 'Introduction to radiation safety and society. Score 60% or more to earn the Tohoku University certificate and an open badge — same format as ga149.',
    url: 'https://lms.gacco.org/courses/course-v1:gacco+ga151+2026_06/about',
    tint: 'bg-tint-lavender',
    badge: '60% = certificate',
  },
  {
    name: 'DX変革リーダー・エッセンシャルズ',
    org: 'Rikkyo University · gacco',
    desc: 'DX transformation leader essentials, supervised by Rikkyo University Business Design Institute. Free enrollment, certificate on completion. Runs until 2027-01-20.',
    url: 'https://www.rikkyo.ac.jp/news/2026/08/mknpps0000059zgd.html',
    tint: 'bg-tint-sky',
    badge: 'Until 2027-01-20',
  },
  {
    name: 'Tohoku University MOOC series',
    org: 'Tohoku University · gacco',
    desc: 'More Tohoku courses — food studies (SHOKU-gaku), marine toxins, disaster resilience (BOSAI) and more. Completion earns the university certificate and an open badge.',
    url: 'https://gacco.org/tohoku/',
    tint: 'bg-tint-mint',
    badge: 'Open badge',
  },
]

const intl: Item[] = [
  {
    name: 'Elements of AI',
    org: 'University of Helsinki',
    desc: 'A free, no-code introduction to AI concepts, capabilities and ethics. The digital certificate is genuinely free — finish the exercises and get it.',
    url: 'https://www.elementsofai.com/',
    tint: 'bg-tint-peach',
    badge: 'Free certificate',
  },
  {
    name: 'freeCodeCamp Certifications',
    org: 'freeCodeCamp',
    desc: 'Completely free, project-based certifications: responsive web design, JavaScript, Python data analysis and more. No audit track, no aid form — just free.',
    url: 'https://www.freecodecamp.org/',
    tint: 'bg-tint-mint',
    badge: '100% free',
  },
  {
    name: 'Harvard CS50',
    org: 'Harvard University',
    desc: 'The famous introduction to computer science. Score at least 70% on every problem set, lab and the final project to earn a free CS50 certificate.',
    url: 'https://cs50.harvard.edu/',
    tint: 'bg-tint-rose',
    badge: '70% = certificate',
  },
  {
    name: 'HubSpot Academy',
    org: 'HubSpot',
    desc: 'Free online certifications in marketing, sales and service. 100% free and online, with a shareable certificate at the end.',
    url: 'https://academy.hubspot.com/',
    tint: 'bg-tint-yellow',
    badge: 'Free certification',
  },
  {
    name: 'Google Analytics Certification',
    org: 'Google Skillshop',
    desc: 'Google’s own analytics certification on Skillshop — free course, free exam, free certificate.',
    url: 'https://skillshop.withgoogle.com/',
    tint: 'bg-tint-sky',
    badge: 'Free exam',
  },
  {
    name: 'IBM SkillsBuild',
    org: 'IBM',
    desc: 'Free digital credentials in data, AI and cybersecurity from IBM, with verifiable badges for your profile.',
    url: 'https://skillsbuild.org/',
    tint: 'bg-tint-lavender',
    badge: 'Free badge',
  },
]

const all = [...gacco, ...intl]

export const Route = createFileRoute('/free-certificates')({
  head: () => ({
    ...seo(
      '/free-certificates/',
      'Free Certificates — Certfolio',
      'Free courses with free certificates: gacco Tohoku/Rikkyo, Elements of AI, freeCodeCamp, Harvard CS50, HubSpot, Google Skillshop, IBM SkillsBuild.',
    ),
    scripts: [
      ...jsonLd({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Free online courses with free certificates',
        itemListElement: all.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: s.url })),
      }),
      ...breadcrumbLd([
        { name: 'Home', path: '/' },
        { name: 'Free Certificates', path: '/free-certificates/' },
      ]),
    ],
  }),
  component: FreeCertificates,
})

function ItemCard({ item, visit, delay }: { item: Item; visit: string; delay: number }) {
  return (
    <li>
      <BlurFade delay={delay} className="h-full">
        <MagicCard className={`${item.tint} h-full transition-shadow duration-300 hover:shadow-md`}>
          <CardHeader className="p-7">
            <div className="mb-3 flex items-start justify-between gap-3">
              <Award className="size-8 text-primary-pressed" strokeWidth={1.75} />
              <Badge variant="secondary">{item.badge}</Badge>
            </div>
            <CardTitle>{item.name}</CardTitle>
            <p className="text-sm font-medium text-steel">{item.org}</p>
            <CardDescription className="text-[15px] text-slate">{item.desc}</CardDescription>
            <div className="pt-4">
              <Button asChild className="rounded-full">
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  {visit} <ArrowUpRight />
                </a>
              </Button>
            </div>
          </CardHeader>
        </MagicCard>
      </BlurFade>
    </li>
  )
}

function FreeCertificates() {
  const { t } = useTranslation()
  return (
    <main id="main" className="mx-auto max-w-6xl px-6 py-14 pb-20">
      <Breadcrumbs items={[{ name: 'Home', to: '/' }, { name: t('free.title') }]} />
      <BlurFade>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{t('free.title')}</h1>
        <p className="mt-3.5 max-w-2xl text-lg text-slate">{t('free.sub')}</p>
      </BlurFade>

      <section aria-labelledby="free-gacco-heading">
        <h2 id="free-gacco-heading" className="mt-12 text-2xl font-semibold tracking-tight">
          {t('free.gaccoTitle')}
        </h2>
        <p className="mt-1.5 text-slate">{t('free.gaccoSub')}</p>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gacco.map((item, i) => (
            <ItemCard key={item.url} item={item} visit={t('free.visit')} delay={0.08 + i * 0.06} />
          ))}
        </ul>
      </section>
      <section aria-labelledby="free-intl-heading">
        <h2 id="free-intl-heading" className="mt-14 text-2xl font-semibold tracking-tight">
          {t('free.intlTitle')}
        </h2>
        <p className="mt-1.5 text-slate">{t('free.intlSub')}</p>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {intl.map((item, i) => (
            <ItemCard key={item.url} item={item} visit={t('free.visit')} delay={0.08 + i * 0.06} />
          ))}
        </ul>
      </section>
      <aside aria-label="Note" className="mt-12">
        <Card className="rounded-2xl bg-tint-yellow px-6 py-5 shadow-none">
          <p className="flex gap-2.5 text-charcoal">
            <Info className="mt-0.5 size-5 shrink-0 text-primary-pressed" />
            <span>{t('free.note')}</span>
          </p>
        </Card>
      </aside>
    </main>
  )
}
