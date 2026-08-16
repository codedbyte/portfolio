# codedbyte — Derick Rono

A personal developer portfolio for Derick Rono.

## Preview

https://derickrono.vercel.app

## About

This portfolio belongs to Derick Rono, a third-year Software Engineering student at Multimedia University of Kenya. He is a full-stack developer currently leaning toward backend engineering and product development.

This repository represents Derick's work, learning journey, projects, technologies, and serves as a central hub for his contact information.

## Features

- Responsive portfolio layout
- Sticky navigation
- Smooth section navigation
- Mobile navigation
- Scroll-based reveal animations
- Responsive project showcase
- Technology/skills section
- Education and certifications
- Contact section
- Social links
- Pullstack reference
- SEO metadata
- Open Graph metadata
- JSON-LD structured data
- Sitemap
- Robots configuration
- Web manifest
- Favicon/app icons
- Reduced-motion support

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework and routing |
| React | UI component architecture |
| TypeScript | Static typing |
| Tailwind CSS | Styling and responsive design |
| Lucide React | Interface icons |
| Vercel | Production deployment |

## Architecture

This project is built on the Next.js App Router architecture.

Static content is heavily prioritized as Server Components to maintain minimal client-side payloads. Interactive behavior (`"use client"`) is strictly isolated to specific boundaries (such as mobile navigation state and IntersectionObserver animations).

Data (such as skills, journey milestones, projects, and social links) is centralized in typed structures rather than hardcoded throughout the markup. The project uses standard Tailwind CSS for utility-first styling and a highly structured, server-rendered SEO strategy using Next.js Metadata APIs.

## Project Structure

```text
.
├── public/
│   ├── images/
│   └── ... (favicons, manifest)
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── data/
│   │   └── portfolio.ts
│   └── types/
│       └── portfolio.ts
├── .env.example
├── next.config.ts
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Sections

- **Hero**: Introduction, primary focus positioning, and portrait.
- **Journey**: Education history, certifications, and current learning direction.
- **Things I've Built**: Featured project showcase detailing tech stacks, descriptions, and links.
- **What I Work With**: Categorized technical skills highlighting a strong backend and full-stack foundation.
- **Let's Work Together**: Call-to-action for collaboration and networking.
- **Footer**: Dynamic copyright, minimal social links, and accessible back-to-top navigation.

## Projects

### Lunelle E-Commerce Backend

A modular e-commerce REST API.

**Technologies**: NestJS, TypeScript, MongoDB, Mongoose, JWT, Passport.js

**Features**: Authentication, product catalog, variants, cart processing, checkout, orders, promotions, wishlists, reviews, notifications, and newsletter subscriptions. Represented visually in the portfolio via an image of its admin dashboard interface.

[View on GitHub](https://github.com/codedbyte/lunelle-backend)

### Product Manager

A full-stack e-commerce platform combining a customer storefront with a protected administration dashboard.

**Technologies**: Next.js, React, TypeScript, Tailwind CSS, Recharts, Lucide React

**Features**: Customer-facing shopping experience and a protected administration experience with analytics and revenue visualization.

[View on GitHub](https://github.com/codedbyte/product-manager) | [Live Project](https://product-manager-alpha-two.vercel.app/)

### Spotify Clone

A Spotify-inspired music streaming UI created as a frontend learning project.

**Technologies**: React, JavaScript, Tailwind CSS, Vite

**Features**: Responsive layout, music player interface, playlist/album views, and sidebar navigation.

[View on GitHub](https://github.com/codedbyte/spotify-clone) | [Live Project](https://spotify-clone-ashen-phi.vercel.app/)

## Design Philosophy

The portfolio was designed around an editorial and minimal visual composition, featuring strong typography, restrained use of color, visual hierarchy, responsive layouts, subtle motion, and a deeply project-focused presentation. The implementation takes inspiration from modern developer portfolio and editorial web design while utilizing its own unique content, structure, branding, and implementation.

## Animation & Interaction

Entrance animations and scroll reveals utilize the native `IntersectionObserver` API for high-performance, zero-layout-shift transitions driven strictly by CSS `transform` and `opacity`.

Navigation leverages native CSS smooth scrolling where appropriate. The system incorporates robust `prefers-reduced-motion` support, gracefully disabling transformative animations and stagger delays for accessibility.

## Responsive Design

The portfolio is fully responsive across desktop, tablet, and mobile breakpoints. Critical considerations include adaptive sticky navigation, an accessible mobile menu overlay, and responsive imagery and typography scaling that avoids layout shifts.

## SEO

The Next.js Metadata API drives a fully statically-generated SEO strategy. This includes title/description configurations, Open Graph metadata, X/Twitter metadata, a dynamically generated `sitemap.xml` and `robots.txt`, and a fully validated `site.webmanifest` and favicon suite.

Semantic HTML is paired with Schema.org JSON-LD structured data (identifying Derick Rono as a `Person`) to guarantee search discoverability.

## Accessibility

Accessibility implementations include:
- Semantic HTML landmarks
- Keyboard navigation and visible focus states
- Accessible navigation controls and icon labels (`aria-label`)
- Reduced-motion support
- Meaningful image alt text
- Logical heading hierarchy

## Getting Started

```bash
git clone https://github.com/codedbyte/portfolio.git
cd portfolio
npm install
npm run dev
```

Open http://localhost:3000

## Environment Variables

```env
NEXT_PUBLIC_SITE_URL=https://derickrono.vercel.app
```

See `.env.example`. No environment variables are strictly required for local development.

## Available Scripts

- `npm run dev`: Starts the Next.js development server
- `npm run build`: Creates an optimized production build
- `npm run start`: Starts the production server
- `npm run lint`: Runs ESLint to verify code quality

## Deployment

The project is built specifically for seamless deployment on Vercel. 

Production URL: [https://derickrono.vercel.app](https://derickrono.vercel.app)

## Learning / Engineering Context

This repository is published to serve as a public learning and reference project. It allows developers to inspect Next.js App Router usage, TypeScript, Tailwind CSS, responsive design patterns, intersection-observer animation optimization, SEO implementation, component organization, and performance considerations.

## Future Improvements

- Continue improving accessibility
- Improve performance based on real-world metrics
- Add more projects as they are completed
- Continue refining backend/product engineering work

## Contact

Derick Rono

Email:
[codedbyteofficial@gmail.com](mailto:codedbyteofficial@gmail.com)

GitHub:
[https://github.com/codedbyte](https://github.com/codedbyte)

LinkedIn:
[https://www.linkedin.com/in/derickrono](https://www.linkedin.com/in/derickrono)

X:
[https://x.com/codedbyte](https://x.com/codedbyte)

Instagram:
[https://www.instagram.com/codedbyte](https://www.instagram.com/codedbyte)

LeetCode:
[https://leetcode.com/u/byderickrono/](https://leetcode.com/u/byderickrono/)

Pullstack:
[https://pullstack.net](https://pullstack.net)

## License

Currently not licensed for redistribution.

## Credits / Inspiration

The visual direction was informed by modern editorial and developer portfolio design references. The implementation, branding, content, project presentation, and code are original to this project.
