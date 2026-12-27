import { Link, createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card } from '../components/ui/card'
import { BlurFade } from '../components/magicui/blur-fade'
import dayjs from 'dayjs'
import { breadcrumbLd, jsonLd, seo, SITE } from '../lib/seo'
import { Breadcrumbs } from '../components/breadcrumbs'
import { Suspense, lazy } from 'react'
const ScoreChart = lazy(() => import('../components/score-chart').then((m) => ({ default: m.ScoreChart })))
const ScoreTable = lazy(() => import('../components/score-table').then((m) => ({ default: m.ScoreTable })))
import { AnimatedCircularProgressBar, Lens } from '../components/magicui/extra'

export const Route = createFileRoute('/certificates')({
  head: () => ({
    ...seo(
      '/certificates/',
      'Certificates — Certfolio',
      'Tohoku University gacco ga149 “AI in Society” certificate, completed 2026-12-27 with an overall score of 85%. Recipient name masked for privacy.',
    ),
    scripts: [
      ...jsonLd({
        '@context': 'https://schema.org',
        '@type': 'EducationalOccupationalCredential',
        name: 'AI in Society (ga149) certificate',
        credentialCategory: 'certificate',
        dateCreated: '2026-12-27',
        recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Tohoku University' },
        url: `${SITE}/certificates/`,
      }),
      ...breadcrumbLd([
        { name: 'Home', path: '/' },
        { name: 'Certificates', path: '/certificates/' },
      ]),
    ],
  }),
  component: Certificates,
})

function Certificates() {
  const { t } = useTranslation()
  const meta = [
    { label: t('cert.provider'), value: t('cert.providerValue') },
    { label: t('cert.code'), value: 'ga149' },
    { label: t('cert.date'), value: dayjs('2026-12-27').format('MMM D, YYYY') },
    { label: t('cert.score'), value: '85%', score: true },
  ]
  return (
    <main id="main" className="mx-auto max-w-3xl px-6 py-14 pb-20">
      <Breadcrumbs items={[{ name: 'Home', to: '/' }, { name: t('cert.title') }]} />
      <BlurFade>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{t('cert.title')}</h1>
        <p className="mt-3.5 flex max-w-xl items-start gap-2 text-lg text-slate">
          <ShieldCheck className="mt-1.5 size-5 shrink-0 text-brand-teal" /> {t('cert.sub')}
        </p>
      </BlurFade>
      <BlurFade delay={0.1}>
        <figure className="mt-10">
          <Card className="overflow-hidden bg-surface shadow-[0_16px_40px_rgba(10,21,48,0.10)]">
            <Lens src="/certfolio/certificates/gacco-ga149-masked.jpg" alt={t('cert.alt')} />
          </Card>
          <figcaption className="mt-3 text-sm text-steel">
            {t('cert.course')} · <time dateTime="2026-12-27">2026-12-27</time> · 85%
          </figcaption>
        </figure>
      </BlurFade>
      <BlurFade delay={0.16}>
        <h2 className="mt-7 text-2xl leading-snug font-semibold">{t('cert.course')}</h2>
        <dl className="my-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {meta.map((m) => (
            <Card key={m.label} className="rounded-xl bg-surface px-4 py-4 shadow-none">
              <dt className="text-[13px] font-semibold text-slate">{m.label}</dt>
              <dd className={`mt-0.5 text-[17px] font-semibold ${m.score ? 'text-primary' : ''}`}>{m.value}</dd>
            </Card>
          ))}
        </dl>
        <p className="text-charcoal">{t('cert.desc')}</p>
        <p className="mt-6">
          <Button asChild>
            <Link to="/blog/gacco-ga149">
              {t('cert.review')} <ArrowRight />
            </Link>
          </Button>
        </p>
        <div className="mt-10 flex justify-center">
          <AnimatedCircularProgressBar value={85} label="overall" />
        </div>
        <h2 id="score-heading" className="mt-12 text-2xl font-semibold tracking-tight">
          Score breakdown
        </h2>
        <p className="mt-2 text-sm text-slate">
          Weekly quizzes and the final assignment (Recharts + TanStack Table, click headers to sort).
        </p>
        <div className="mt-5">
          <Suspense fallback={<div className="h-64 rounded-xl bg-surface" />}>
            <ScoreChart />
          </Suspense>
        </div>
        <div className="mt-5">
          <Suspense fallback={null}>
            <ScoreTable />
          </Suspense>
        </div>
      </BlurFade>
    </main>
  )
}
