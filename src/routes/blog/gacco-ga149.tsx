import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { breadcrumbLd, jsonLd, seo, SITE } from '../../lib/seo'
import { Breadcrumbs } from '../../components/breadcrumbs'
import { Badge } from '../../components/ui/badge'
import { Card } from '../../components/ui/card'
import { Separator } from '../../components/ui/separator'
import { BlurFade } from '../../components/magicui/blur-fade'
import { Suspense, lazy } from 'react'
const PdfDownload = lazy(() => import('../../components/pdf-download').then((m) => ({ default: m.PdfDownload })))
const SubscribeForm = lazy(() => import('../../components/forms').then((m) => ({ default: m.SubscribeForm })))
const FeedbackForm = lazy(() => import('../../components/forms').then((m) => ({ default: m.FeedbackForm })))
import dayjs from 'dayjs'
import { ArticleToc, PrevNext, ReadingProgress } from '../../components/article-extras'

export const Route = createFileRoute('/blog/gacco-ga149')({
  head: () => ({
    ...seo(
      '/blog/gacco-ga149/',
      'gacco ga149 “AI in Society” Review & Answers — Certfolio',
      'Tohoku gacco ga149 review: beginner-friendly, 2–3 hours a week, all five final answers explained. In Chinese, with encrypted Q&A PDF.',
      'article',
      { publishedTime: '2026-12-27', modifiedTime: '2026-12-28' },
    ),
    scripts: [
      ...jsonLd({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: 'gacco ga149 “AI in Society”: difficulty review & final-assignment practice',
        description:
          'Tohoku University gacco ga149 review: beginner-friendly, 2–3 hours a week, all five final-assignment answers explained.',
        inLanguage: 'zh',
        datePublished: '2026-12-27',
        dateModified: '2026-12-28',
        url: `${SITE}/blog/gacco-ga149/`,
        mainEntityOfPage: `${SITE}/blog/gacco-ga149/`,
        image: `${SITE}/certificates/gacco-ga149-masked.jpg`,
        keywords: 'gacco, ga149, Tohoku University, AI in Society, MOOC, certificate',
        articleSection: 'Course review',
        author: { '@id': `${SITE}/#person` },
        publisher: { '@id': `${SITE}/#person` },
        isPartOf: { '@id': `${SITE}/#website` },
      }),
      ...breadcrumbLd([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog/' },
        { name: 'gacco ga149 review', path: '/blog/gacco-ga149/' },
      ]),
    ],
  }),
  component: Post,
})

function Answer({ children }: { children: string }) {
  return (
    <Badge variant="mint" className="ml-3 align-middle text-sm font-bold tracking-[0.15em]">
      {children}
    </Badge>
  )
}

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <Card className="my-6 rounded-2xl bg-tint-yellow px-6 py-5 shadow-none">
      <p className="text-charcoal">{children}</p>
    </Card>
  )
}

const h2 = 'mt-11 mb-3.5 scroll-mt-28 text-[28px] font-semibold tracking-tight'
const h3 = 'mt-7 mb-2 scroll-mt-28 text-xl font-semibold'
const p = 'my-3 text-charcoal'
const ul = 'my-3 ml-6 list-disc space-y-1.5 text-charcoal'

function Post() {
  const { t } = useTranslation()
  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-6 py-14 pb-20">
      <Breadcrumbs items={[{ name: 'Home', to: '/' }, { name: 'Blog', to: '/blog' }, { name: 'gacco ga149 review' }]} />
      {/* Left sticky TOC + constant reading column (42rem), container max-w-6xl like header/footer */}
      <div className="grid justify-center gap-10 lg:grid-cols-[13.75rem_minmax(0,42rem)] lg:gap-14">
        <ArticleToc
          items={[
            { id: 'site', label: '网站' },
            { id: 'difficulty', label: '难易程度' },
            {
              id: 'questions',
              label: '练习题：最终课题 5 题',
              children: [
                { id: 'q1', label: '课题1' },
                { id: 'q2', label: '课题2' },
                { id: 'q3', label: '课题3' },
                { id: 'q4', label: '课题4' },
                { id: 'q5', label: '课题5' },
              ],
            },
          ]}
        />
        <article className="min-w-0" lang="zh">
          <BlurFade>
            <h1 className="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
              {t('blog.postTitle')}
            </h1>
            <p className="mt-3.5 max-w-xl text-lg text-slate">{t('blog.postMeta')}</p>
            <p className="mt-1 text-sm text-steel">
              <time dateTime="2026-12-27">{dayjs('2026-12-27').format('MMMM D, YYYY')}</time>
            </p>
          </BlurFade>

          <div className="mt-6">
            <Suspense fallback={null}>
              <PdfDownload label={t('blog.download')} />
            </Suspense>
            <p className="mt-2 text-sm text-slate">{t('blog.downloadNote')}</p>
          </div>

          <ReadingProgress />
          <Separator className="mt-10" />

          <section aria-labelledby="site">
            <h2 id="site" className={h2}>
              网站
            </h2>
            <p className={p}>
              课程在 gacco（JMOOC）平台，东北大学「高度教养系列」：
              <a
                href="https://lms.gacco.org/courses/course-v1:gacco+ga149+2026_06/about"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link underline-offset-4 hover:underline"
              >
                ga149《社会の中のAI～人工知能の技術と人間社会の未来展望～》
              </a>
              。免费报名，5 周课程加一个最终课题，60 分（60%）过线发修了证。
            </p>
          </section>

          <section aria-labelledby="difficulty">
            <h2 id="difficulty" className={h2}>
              难易程度
            </h2>
            <Callout>
              <strong>结论：入门友好。</strong>
              每周约 2–3 小时，测验以判断题、选择题为主，不需要编程基础； 内容从机器学习基础一路讲到 AI
              与教育、机器人与家庭，偏通识，不偏数学推导。
            </Callout>
            <ul className={ul}>
              <li>
                <strong>难度：</strong>
                入门级。前两周是机器学习、图像/语音识别、自然语言处理的概念；后几周转到产业应用、教育、身体性机器人学和「AI
                机器人能成为家人吗」这类社会议题。
              </li>
              <li>
                <strong>时间：</strong>官方建议每周 2–3 小时。视频加确认测验，集中刷的话一天也能推进很多。
              </li>
              <li>
                <strong>测验形式：</strong>每周确认测验（单选/多选），每题只能提交 1 次；最终课题 48 分，是 5 篇短文、共
                16 处下划线的正误判断，每处 3 分。
              </li>
              <li>
                <strong>过线：</strong>总分 100，60 分拿证。最终课题占比接近一半，是决定能不能过线的关键。
              </li>
              <li>
                <strong>注意：</strong>题目每次刷新可能换一版变体，提交前务必核对题干和选项；单选还是多选也要看清。
              </li>
            </ul>
          </section>
          <section aria-labelledby="questions">
            <h2 id="questions" className={h2}>
              练习题：最终课题 5 题
            </h2>
            <p className={p}>
              最终课题每题一段文章，对下划线部分逐个判断「正」或「誤」。下面是每题的判断要点、正确答案顺序和理由。
            </p>

            <h3 id="q1" className={h3}>
              课题1（12分，4处）<Answer>誤・正・正・正</Answer>
            </h3>
            <ul className={ul}>
              <li>
                ①
                誤：教师あり学習不是「直接编程出通往正解的模式」，而是利用带标签的数据学习输入与正解的关系。把学习说成直接编程，是这题的错误点。
              </li>
              <li>
                ② 正：CNN
                图像识别中，卷积层提取局部特征，池化层在容忍位置偏移的同时缩小图像，重复后在输出层计算各类别的可能性，流程正确。
              </li>
              <li>
                ③ 正：MFCC 等特征量输入识别引擎（解码器），结合声学模型、辞书、语言模型三类信息转换成文字串，正确。
              </li>
              <li>
                ④ 正：自然语言有歧义、多义性、语境依赖性，AI 又缺乏常识，所以自然语言处理被视为 AI
                研究中最难的题材之一，正确。
              </li>
            </ul>

            <h3 id="q2" className={h3}>
              课题2（9分，3处）<Answer>正・正・誤</Answer>
            </h3>
            <ul className={ul}>
              <li>① 正：车载图像识别软件上要求高精度、高速处理，硬件上同时要求便宜、低功耗、耐温度，正确。</li>
              <li>
                ②
                正：近距离摄像头做人脸识别与动作识别，中距离做跨摄像头人物对应与体育影像分析，远距离做人群密度估计，分类正确。
              </li>
              <li>
                ③
                誤：语音智能体的组件职责写反了。分析语音信号、听清用户说了什么的是语音识别部；从文本中提取意图、决定动作、生成应答的是语言理解部，不是原文写的那样。
              </li>
            </ul>

            <h3 id="q3" className={h3}>
              课题3（9分，3处）<Answer>正・正・正</Answer>
            </h3>
            <ul className={ul}>
              <li>
                ①
                正：「程序学习」是把想让学习者掌握的行为一步步分阶段形成的方法，由华生、斯金纳等人确立，后来普及到教育现场，1980
                年代与个人电脑结合发展为「教育工学」。这一处很容易误判为错误，其实是正的。
              </li>
              <li>
                ② 正：旧 AI
                要把预想到的情况逐一编程，但世界暧昧复杂、总有预想之外的事情发生，这就是框架问题；能应对预想之外的情况，被视为「聪明」的一个标准。
              </li>
              <li>
                ③ 正：AI 时代的教育里，知识和技能的传授可以交给
                AI，人类教师更应教知识背后的「意义（世界观）」，培养只有人类才有的能力。
              </li>
            </ul>

            <h3 id="q4" className={h3}>
              课题4（9分，3处）<Answer>誤・正・正</Answer>
            </h3>
            <ul className={ul}>
              <li>
                ①
                誤：身体性机器人学不是「心操纵身体」的二元论思路，它恰恰要克服心身二元论，强调身体与环境互动中生成智能。
              </li>
              <li>
                ② 正：视线交流（眼神接触、共同注意）是与他人连接、与他人共同化世界的重要手段，在社会性发展中作用很大。
              </li>
              <li>③ 正：与人交往困难的自闭症儿童，面对机器人时逐渐加深社会性交往，这一点有实际观察记录。</li>
            </ul>

            <h3 id="q5" className={h3}>
              课题5（9分，3处）<Answer>誤・正・誤</Answer>
            </h3>
            <ul className={ul}>
              <li>
                ① 誤：现代家庭作为亲密圈，基础是性爱与亲密关系，不是「金钱利害关系」。把亲密圈说成金钱关系是错误点。
              </li>
              <li>
                ② 正：人把机器人当家人的心理机制可从外貌和对话两方面看。aibo
                比人形机器人受欢迎，是因为它外貌不像人、不掉进恐怖谷，又不说话、不会暴露缺乏常识。
              </li>
              <li>
                ③
                誤：机器人成为家人可能带来的新不平等，不能简单归结为「只有擅长操作信息设备的人才能买机器人构建亲密圈」，表述过于绝对。
              </li>
            </ul>

            <Callout>
              最终课题得分 45/48，全课
              85/100。做这类判断题的诀窍：下划线里只要有一处概念偷换或职责写反，整处就是「誤」；
              看起来「太绝对」的表述（只有……才能……）也往往是错误点。
            </Callout>
          </section>
          <footer className="mt-8 text-sm text-slate">
            Published <time dateTime="2026-12-27">{dayjs('2026-12-27').format('MMMM D, YYYY')}</time>.
          </footer>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Suspense fallback={null}>
              <SubscribeForm />
            </Suspense>
            <Suspense fallback={null}>
              <FeedbackForm />
            </Suspense>
          </div>
          <PrevNext />
        </article>
      </div>
    </main>
  )
}
