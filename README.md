# Certfolio

证书 · 网站 · 博客收藏站。TanStack Start + React + Vite，全页面静态预渲染（prerender），真实路径路由（无 hash），部署在 GitHub Pages 项目站 `/certfolio/` 下。

线上地址：https://ppgs8903.github.io/certfolio/

## 页面

- `/` 首页
- `/certificates/` 证书（图片为姓名已遮挡版本，不放未遮挡证书或 PDF）
- `/websites/` 网站作品
- `/blog/` 博客列表，`/blog/gacco-ga149/` 课程难易程度与练习题

## 开发与构建

```sh
npm install
npm run dev     # 本地开发
npm run build   # 静态预渲染，产物在 dist/client/
```

构建产物每个路由都有目录 `index.html`，可直接作为静态站部署到 GitHub Pages。

## 设计

采用 VoltAgent/awesome-design-md 的 Vercel 设计系统（黑白中性），见根目录 `DESIGN.md`（注明来源）。

## Tech stack

- Core: React 19, TypeScript, Vite, TanStack Start + TanStack Router (static prerender, no hash routes)
- TanStack: Query (footer site index from `llms.txt`, cached client fetch), Table (sortable score overview), Form (feedback form + Zod), Virtual (gallery index list), Store (gallery density state)
- State: Zustand (language preference + gallery order). Redux Toolkit intentionally not used — Zustand + TanStack Store cover this site's state.
- Data/HTTP: Axios (encrypted PDF blob download with progress bar, direct-link fallback)
- Forms/validation: React Hook Form + Zod (subscribe form), TanStack Form + Zod (feedback form); both validate locally only, nothing is sent
- UI: shadcn/ui, Magic UI (core components only: BlurFade, MagicCard, Marquee, BentoGrid, AnimatedGradientText, BorderBeam, NumberTicker, WordRotate, Dock, ShimmerButton, AnimatedList, Dot/GridPattern, TextAnimate), Tailwind CSS v4, Lucide React, motion, Embla carousel
- Charts: Recharts (score breakdown bar chart). ECharts intentionally not used.
- Drag & drop: dnd-kit (gallery card reordering)
- Utilities: Lodash (gallery grouping), Day.js (date formatting), classnames + clsx (conditional classes), js-cookie (language preference cookie; priority cookie > localStorage > English default; no tracking)
- i18n: i18next + react-i18next, English default, Japanese/Chinese switchable
- Tooling: ESLint (flat config), Prettier + prettier-plugin-tailwindcss (class sorting), EditorConfig, tsx (`npm run check-stack`)

Not used by design: Ant Design (shadcn/ui + Magic UI already cover UI), React Router (conflicts with TanStack Router), framer-motion legacy package (superseded by `motion`).

```sh
npm run lint        # ESLint
npm run format      # Prettier (with Tailwind class sorting)
npm run typecheck   # tsc --noEmit
npm run check-stack # tsx script example
```

## Design references

Layout patterns borrowed and reimplemented in TanStack Start (no framework switch, no paid source copied):

- Magic UI Blog Template (magicuidesign/blog-template, MIT): minimal post list, featured card, tags, reading progress, table of contents, prev/next.
- Magic UI Portfolio Template (magicuidesign/portfolio, MIT): home page structure/spacing replicated — narrow column, hero+avatar, About, resume-style lists, Skills badges, ProjectsSection/ProjectCard grid, blog list, Contact. Single-config data (`src/data/site.ts`).
- Aceternity UI: evaluated but not added — glow/3D effects conflict with the restrained Vercel hover.
- React Bits (https://www.reactbits.dev/get-started/index): one high-frequency component used as-is from the official shadcn registry — BlurText (hero subheading, words resolve from blur, full text kept sr-only). Magnet was removed (buttons must not move); CountUp was rejected (prerenders the start value, bad for SEO) and LineSidebar rejected for the blog TOC (click-only list items, no anchor hrefs / keyboard access). Colors/spacing follow Vercel DESIGN.md tokens.
- Icons: all static Lucide React. Animate UI animated Lucide icons (https://animate-ui.com/docs/icons/lucide-icons) were evaluated for a uniform hover-animated set, but 8 of the 21 icons used here (ArrowUpRight, Award, BookOpenText, Code2, FileLock2, Gamepad2, GripVertical, Languages) have no animate-ui version, and inventing animations was ruled out — so no icon animates anywhere (decorative icons are aria-hidden via lucide-react defaults).
- SEO: per-page unique title/description, canonical, robots meta, Open Graph/Twitter with image dimensions/alt, JSON-LD (WebSite, Person, ItemList, ImageGallery, Blog, BlogPosting, EducationalOccupationalCredential, WebPage, BreadcrumbList matching the visible breadcrumb nav), sitemap.xml with lastmod, robots.txt, llms.txt, semantic HTML (header/nav/main/article/section/aside/footer/address/time, one h1 per page, ordered headings, ul/li lists), skip link, image width/height + lazy loading, font preconnect + display=swap. hreflang is intentionally omitted: EN/JA/ZH switch client-side on the same URL with no per-language URLs (see src/lib/seo.ts).
- Magic UI Pro templates (CodeForge, AI Agent, Dev Tool, Mobile, SaaS, Startup): public preview structure only — hero, logo marquee, bento features, pricing-style cards (repurposed as score cards), FAQ accordion, CTA. Colors remain Vercel DESIGN.md tokens.
