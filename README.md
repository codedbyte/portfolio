# Derick Rono: Backend & AI Software Engineer

A dark, single-page editorial portfolio for Derick Rono, a backend and AI software engineer based in Nairobi, Kenya. The site is built with the modern Next.js stack and tuned for both classic SEO and generative-engine optimization (GEO).

All copy, experience, projects, skills, and contact details live in one content file so the site can be updated without touching the layout.

## Stack

- Next.js 16 App Router (Turbopack, Cache Components, Partial Prefetching)
- React 19 + TypeScript
- Tailwind CSS v4
- `next/font` with self-hosted Archivo for display type and Inter for readable body/UI text
- `next/image` with local, optimized imagery
- No UI or animation dependencies. CSS scroll-driven reveals with a reduced-motion fallback

## Run it

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Production checks:

```bash
pnpm lint
pnpm build
pnpm start
```

## Editing content

Everything editable is in [`src/content/site.ts`](src/content/site.ts):

- name, role, company, email, phone, location, timezone, availability
- hero statement, professional summary, and about copy
- stats, services, skills, education, and certifications
- work experience and selected projects
- footer navigation

The page composition lives in [`src/app/page.tsx`](src/app/page.tsx), and reusable sections live in `src/components`:

- `hero.tsx`: full-bleed hero with direct email and phone links
- `about.tsx`: summary, stats, services, and at-a-glance facts
- `experience.tsx`: full work history from the resume
- `projects.tsx`: selected systems with measurable outcomes
- `skills.tsx`: grouped technical skills and education
- `faq.tsx`: direct questions and answers about Derick Rono, services, agency hiring, technologies, and contact details
- `site-footer.tsx`: prominent contact block and site navigation

## SEO

- Per-page metadata, title template, canonical URL, Open Graph profile data, X/Twitter cards
- Dynamically generated 1200×630 OG and Twitter images
- JSON-LD graph: `WebSite`, `Person`, `Organization`, `ProfilePage`, `ProfessionalService`, project and experience `ItemList`s, and `BreadcrumbList`
- `sitemap.xml`, `robots.txt`, and a web app manifest
- Descriptive alt text, semantic landmarks, skip link, keyboard focus styles, and reduced-motion support
- Local images, preloaded hero image, responsive `sizes`, and self-hosted fonts

## GEO

- `/llms.txt`: concise, factual entity summary for AI assistants
- `/llms-full.txt`: full site content in Markdown
- Crawler-friendly robots rules for major AI agents
- Clear, quotable statements of who, what, where, experience, projects, skills, and contact details

Set your production domain in `.env`:

```bash
cp .env.example .env.local
# NEXT_PUBLIC_SITE_URL=https://derickrono.vercel.app
```

## Images

Local imagery lives in `public/images`. The hero portrait is `derick-rono-hero.jpg`. Replace it with a newer portrait or project imagery when needed.

## Deploy

The project is ready for Vercel or any Node-capable host. Add `NEXT_PUBLIC_SITE_URL` to the environment and update the company/social links in `src/content/site.ts` if they change.
