export const siteConfig = {
  name: "Derick Rono",
  firstName: "Derick",
  lastName: "Rono",
  role: "Backend & AI Software Engineer",
  studio: "Derick Rono",
  company: "Pullstack",
  companyUrl: "https://pullstack.net",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://derickrono.vercel.app",
  email: "primederickrono@gmail.com",
  phone: "+254 117 172 712",
  phoneHref: "+254117172712",
  city: "Nairobi",
  region: "Nairobi County",
  country: "KE",
  countryName: "Kenya",
  secondCity: "Eldoret",
  timeZone: "Africa/Nairobi",
  description:
    "Derick Rono is a backend and AI software engineer in Nairobi, Kenya building scalable APIs, distributed systems and LLM workflows in Python, FastAPI and NestJS.",
  shortDescription:
    "Backend & AI engineer in Nairobi building scalable APIs, distributed services, and LLM-powered workflows.",
  heroStatement:
    "I design and ship backend systems, APIs, and AI workflows that turn ambiguous product requirements into reliable, low-latency services.",
  summary:
    "Backend and AI Software Engineer with 3+ years of experience architecting scalable REST APIs, distributed backend services, and LLM-powered automation workflows in Python (FastAPI, Pydantic) and TypeScript (NestJS). I own end-to-end system design, from database modeling and asynchronous task orchestration to containerized CI/CD deployments, across marketplaces, media platforms, and client production systems.",
  about: {
    lead:
      "I build backend systems and AI workflows that turn ambiguous product requirements into reliable, low-latency services.",
    body:
      "Across marketplaces, media platforms, and client products, I own the full lifecycle: database modeling, API contracts, asynchronous processing, testing, and deployment. I care about systems that stay dependable long after launch.",
    trustedBy: "Production systems across marketplaces, media & client platforms",
    stats: "3+ years / 4+ production systems / 99.9% uptime",
  },
  stats: [
    { value: "3+", label: "Years engineering" },
    { value: "4+", label: "Production systems" },
    { value: "99.9%", label: "Uptime maintained" },
  ],
  education: {
    degree: "BSc Software Engineering",
    school: "Multimedia University of Kenya",
    location: "Kenya",
  },
  certifications: [
    { name: "Scientific Computing with Python", issuer: "freeCodeCamp" },
    { name: "Responsive Web Design", issuer: "freeCodeCamp" },
    { name: "AI for Software Developers", issuer: "Moringa School" },
    {
      name: "Software Architecture & Design of Modern Large Scale Systems",
      issuer: "Udemy",
    },
  ],
  socials: [
    { name: "Pullstack", href: "https://pullstack.net", icon: "globe" },
    { name: "Email", href: "mailto:primederickrono@gmail.com", icon: "mail" },
    { name: "Phone", href: "tel:+254117172712", icon: "phone" },
  ],
  searchTerms: [
    "Derick Rono",
    "backend engineer Nairobi",
    "backend engineer for hire",
    "AI software engineer Kenya",
    "AI engineer for hire",
    "Python developer Nairobi",
    "FastAPI developer",
    "NestJS developer",
    "TypeScript developer",
    "REST API developer",
    "LLM integration engineer",
    "distributed systems engineer",
    "full-stack developer Nairobi",
    "software consultant Kenya",
    "software engineer for startups and agencies",
    "backend and AI engineer at Pullstack",
  ],
  expertise: [
    "Backend engineering",
    "REST API development",
    "AI software engineering",
    "LLM integration and prompt engineering",
    "Distributed systems and microservices",
    "Workflow automation",
    "Python development",
    "FastAPI development",
    "NestJS development",
    "TypeScript development",
    "Full-stack development with React and Next.js",
    "PostgreSQL database design",
    "Cloud deployment, Docker and CI/CD",
    "Software architecture and system design",
  ],
  services: [
    {
      title: "Building websites, apps, and the systems behind them",
      description:
        "From first sketch to a working product, including the parts users never see.",
    },
    {
      title: "Designing systems that stay fast as you grow",
      description:
        "Plan for more users, more data, and more traffic without rebuilding from scratch.",
    },
    {
      title: "Adding AI features that actually work",
      description:
        "Practical AI that fits your product instead of hype that gets in the way.",
    },
    {
      title: "Cleaning up AI-generated code that doesn't work",
      description:
        "We find what's broken, remove the mess, and make the code safe to build on.",
    },
    {
      title: "Making AI-built apps safer to launch",
      description:
        "Close security gaps before real customers and their data arrive.",
    },
    {
      title: "Automating repetitive work",
      description:
        "Turn manual, repeatable tasks into reliable workflows that run themselves.",
    },
    {
      title: "Setting up smooth, reliable releases",
      description:
        "Ship updates with less downtime, fewer surprises, and a clear rollback plan.",
    },
    {
      title: "Helping landing pages turn visitors into customers",
      description:
        "Clearer messaging, stronger calls to action, and a smoother path to sign-up or purchase.",
    },
  ],
  skills: [
    {
      category: "Languages",
      items: ["Python", "TypeScript", "JavaScript (ES6+)", "Java", "C++", "SQL", "PHP"],
    },
    {
      category: "Backend & distributed systems",
      items: [
        "FastAPI",
        "NestJS",
        "Pydantic",
        "REST API design",
        "Webhooks",
        "Async processing",
        "Microservices",
        "Nginx",
      ],
    },
    {
      category: "AI & workflow automation",
      items: [
        "LLM API integration",
        "Structured output pipelines",
        "Prompt engineering",
        "n8n orchestration",
        "Event-driven workflows",
        "Claude Code",
        "OpenAI Codex",
      ],
    },
    {
      category: "Data & infrastructure",
      items: [
        "PostgreSQL",
        "Redis",
        "Docker",
        "Linux",
        "Git",
        "GitHub Actions",
        "CI/CD pipelines",
      ],
    },
    {
      category: "Testing & code quality",
      items: [
        "Pytest",
        "Integration testing",
        "Ruff",
        "Pre-commit hooks",
        "Debugging & profiling",
      ],
    },
    {
      category: "Frontend",
      items: ["React", "Next.js"],
    },
  ],
} as const;

export const faq = [
  {
    question: "Who is Derick Rono?",
    answer:
      "Derick Rono is a backend and AI software engineer based in Nairobi, Kenya. He is the founder and lead backend and AI engineer at Pullstack, with 3+ years of experience building scalable REST APIs, distributed services and LLM powered automation workflows in Python and TypeScript. He holds a BSc in Software Engineering from Multimedia University of Kenya.",
  },
  {
    question: "What services does Derick Rono offer?",
    answer:
      "Derick Rono builds websites, apps and the systems behind them. That includes backend and API engineering with FastAPI, NestJS, Python and TypeScript, AI and LLM integration, distributed system design, PostgreSQL database design, workflow automation, cloud deployment with Docker and CI/CD, fixing AI generated code, improving the security of AI built apps, and helping landing pages turn more visitors into customers.",
  },
  {
    question: "Is Derick Rono a software agency?",
    answer:
      "No. Derick Rono is an independent backend and AI software engineer, and the founder of Pullstack. Startups, businesses and agencies that need backend engineering, API development or AI integration can engage him directly or through Pullstack for product delivery.",
  },
  {
    question: "Which technologies does Derick Rono work with?",
    answer:
      "Python, TypeScript, JavaScript, SQL and Java; FastAPI, NestJS, Pydantic, REST API design, webhooks, async processing and microservices; LLM API integration, prompt engineering and n8n workflow automation; PostgreSQL, Redis, Docker, Linux, Nginx and GitHub Actions CI/CD; React and Next.js for the frontend; Pytest, Ruff and integration testing for quality.",
  },
  {
    question: "What has Derick Rono built?",
    answer:
      "Derick Rono has shipped production systems including Pata Dev KE, a talent marketplace connecting 300+ members with 35% lower API latency, a customer re-engagement engine that recovered 12% of abandoned purchases, notification pipelines that sent 5,000+ messages, and the Regal Films and Bernice Cheptoo websites. Client platforms under his lead maintain 99.9% uptime.",
  },
  {
    question: "Where is Derick Rono based, and how can he be contacted?",
    answer: `Derick Rono is based in Nairobi, Kenya, with ties to Eldoret. He can be contacted by email at ${siteConfig.email} or by phone on ${siteConfig.phone}.`,
  },
];

export const navigation = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: "Founder & Lead Backend / AI Engineer",
    company: "Pullstack",
    period: "2024 to Present",
    location: "Nairobi / Remote",
    summary:
      "Own end-to-end technical scoping, API design, and cloud deployment for client products.",
    highlights: [
      "Architected and shipped 4+ production web and backend systems, including regalfilms.net and bernicechesire.com, using FastAPI, NestJS, and Next.js, maintaining 99.9% uptime across Nginx-routed Linux environments.",
      "Built ai-text-service, a modular Python/FastAPI inference microservice using Pydantic schema validation and asynchronous request handling to deliver structured LLM text-processing endpoints with sub-45ms median API overhead.",
      "Standardized engineering quality across repositories with GitHub Actions CI/CD, Pytest suites, Ruff linting, and pre-commit hooks, reducing regression bugs and deployment turnaround time by 40%.",
      "Owned full-lifecycle technical scoping, API contract design, and cloud deployment for external clients, delivering custom business platforms on schedule with zero critical post-launch incidents.",
    ],
    stack: ["FastAPI", "NestJS", "Next.js", "PostgreSQL", "Docker"],
  },
  {
    role: "Automation & Backend Engineer",
    company: "Yakwetu",
    period: "2026",
    location: "Kenya",
    summary:
      "Built event-driven re-engagement and funnel analytics for a commercial film-streaming and purchasing platform.",
    highlights: [
      "Engineered an event-driven customer re-engagement and funnel analytics engine using n8n and webhook integrations.",
      "Designed automated drop-off telemetry pipelines that segmented 1,500+ abandoned checkout events and surfaced root-cause friction across payment and discovery flows.",
      "Automated multi-step, personalized follow-up workflows triggered by user behaviour, recovering 12% of abandoned film purchases and cutting manual support triage by 6 hours per week.",
    ],
    stack: ["n8n", "Webhooks", "Analytics", "Automation"],
  },
  {
    role: "Full-Stack Software Engineer",
    company: "Lancola Tech",
    period: "2025 to 2026",
    location: "Kenya",
    summary:
      "Built core backend APIs and marketplace transaction workflows for Pata Dev KE, a Kenyan talent marketplace.",
    highlights: [
      "Developed marketplace APIs connecting 300+ clients and software developers.",
      "Architected role-based access control, service-listing endpoints, and client–freelancer matching workflows, improving API response latency by 35% through query optimization and cleaner payload serialization.",
      "Partnered with product stakeholders to decompose complex marketplace requirements into modular, maintainable backend services and responsive frontend integrations.",
    ],
    stack: ["NestJS", "PostgreSQL", "React", "REST APIs"],
  },
  {
    role: "Software Engineer",
    company: "Wishywelly",
    period: "2024 to 2025",
    location: "Remote",
    summary:
      "Built scheduling and notification pipelines for an automated occasion-greetings platform.",
    highlights: [
      "Built backend scheduling and notification pipelines supporting recurring birthdays, anniversaries, and custom user milestones.",
      "Implemented idempotent job-scheduling logic and third-party messaging integrations that reliably dispatched 5,000+ scheduled notifications with a <0.5% delivery failure rate.",
      "Refactored core workflow handlers to decouple message templating from delivery transport, accelerating new channel integrations by 30%.",
    ],
    stack: ["Python", "Scheduling", "Integrations", "Messaging"],
  },
];

export type Project = {
  title: string;
  category: string;
  period: string;
  stack: string;
  summary: string;
  metric: string;
  href?: string;
};

export const projects: Project[] = [
  {
    title: "Pata Dev KE",
    category: "Marketplace platform",
    period: "2025 to 2026",
    stack: "NestJS · PostgreSQL · React",
    summary:
      "Core marketplace APIs, role-based access, service listings, and client–developer matching for a 300+ member talent network.",
    metric: "35% lower API latency",
  },
  {
    title: "Customer re-engagement engine",
    category: "Event-driven automation",
    period: "2026",
    stack: "n8n · Webhooks · Telemetry",
    summary:
      "Drop-off telemetry and behaviour-triggered follow-up workflows for a film-streaming and purchasing platform.",
    metric: "12% recovered purchases",
  },
  {
    title: "Regal Films",
    category: "Film & events website",
    period: "2025 to Present",
    stack: "Next.js · Vercel",
    summary:
      "Website for a Nairobi production house covering film, live events, podcasts, marketing, and technology, home of the Here For You Podcast, with services and work showcases plus a book-a-call consultation flow.",
    metric: "50+ events organised",
    href: "https://www.regalfilms.net",
  },
  {
    title: "Bernice Cheptoo",
    category: "Insurance & wealth advisory website",
    period: "2024 to Present",
    stack: "Vite · Vercel",
    summary:
      "Personal brand website for a Nairobi insurance and wealth-protection advisor covering retirement planning, corporate risk, claims advocacy, and educational funds, with service pathways, a calculator, and consultation booking.",
    metric: "Top 10 AKI-ranked advisor",
    href: "https://www.bernicechesire.com",
  },
];

