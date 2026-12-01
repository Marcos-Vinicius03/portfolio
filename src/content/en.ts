import type { Content } from "./types";

export const en: Content = {
  locale: "en",
  htmlLang: "en",
  meta: {
    title: "Marcos Vinicius | Full-stack developer",
    description:
      "Early-career full-stack developer. Backend with NestJS, PostgreSQL and queues; interfaces with Next.js. See Atlas, a team project.",
    ogAlt: "Marcos Vinicius, full-stack developer",
  },
  ui: {
    skipToContent: "Skip to content",
    sectionsLabel: "Sections",
    themeButton: "Theme",
    themeLabel: "Toggle light and dark theme",
    gridButton: "Grid",
    gridTitle: "Show grid (G key)",
    otherLanguage: { label: "PT", title: "Ler esta página em português" },
    copied: "Email copied",
    copyFailed: "Text selected. Press Ctrl+C.",
    footerNote: "Built with Next.js and TypeScript",
    footerHint: "12-column grid · Press G to see it",
    backToTop: "Back to top",
    whatsappLabel: "Chat with me on WhatsApp",
    whatsappMessage: "Hi Vinícius! I saw your portfolio and would like to talk with you.",
  },
  nav: [
    { id: "sobre", label: "About" },
    { id: "atlas", label: "Project" },
    { id: "stack", label: "Stack" },
    { id: "praticas", label: "Practices" },
    { id: "contato", label: "Contact" },
  ],
  hero: {
    eyebrow: "Portfolio 2026",
    role: "Full-stack developer · Backend with NestJS, interface with Next.js",
    index: "Index A–E",
    roleLabel: "Role",
    roleValue: "Full-stack developer",
    baseLabel: "Based in",
    baseValue: "Brazil · UTC−3",
    clockLabel: "Local time",
    statusLabel: "Status",
    statusValue: "Looking for my first role",
    thesisLabel: "In one line",
    thesisBefore:
      "I build APIs and interfaces with TypeScript. On Atlas, a real platform built by a team, I handled authentication, document processing and registration review, ",
    thesisHighlight: "with tests in every delivery.",
    ctaPrimary: "See Atlas",
    ctaSecondary: "Get in touch",
    ctaCv: "Download résumé",
  },
  about: {
    eyebrow: "About",
    title: "About",
    side: [
      { label: "Focus", value: "Secure backend, queues and async processing, React interfaces" },
      { label: "Languages", value: "Portuguese (native)" },
      { label: "Looking for", value: "My first role as a developer" },
    ],
    paragraphs: [
      "I am an early-career full-stack developer focused on backend. I learned by building Atlas, a real platform made by a team with Next.js, NestJS and PostgreSQL.",
      "My part was the core of the backend: secure login and role-based permissions, company registration with CNPJ lookup, email alerts, asynchronous document reading with OCR and the administrative review of registrations.",
      "I work with small, well-described commits (feat, test, fix, docs), tests alongside every feature and documentation for each epic, so someone else can pick up the work without asking me anything.",
    ],
    factLabels: {
      mine: "of my commits on Atlas",
      team: "commits in the project, built by a team",
      tests: "test files in the project backend",
    },
    statsNote: "Repository numbers as of 2026-11-03.",
    portraitAlt: "Portrait of Marcos Vinicius wearing a black shirt with lime details",
  },
  atlas: {
    eyebrow: "Featured project",
    title: "Atlas",
    tagline: "A platform that measures how much Ceará city governments pay to micro and small businesses.",
    kind: "Team project · Aug–Nov 2026 · My focus: backend",
    teamNote: "Atlas was built by a team. Below is what I built.",
    summary:
      "Companies sign up and send documents, the admin team reviews each registration and public managers analyze spending on dashboards. The system has a NestJS API, a Next.js interface, a PostgreSQL database and a Python data service that reads expenses from TCE-CE.",
    contributionsTitle: "What I built",
    contributions: [
      {
        title: "Authentication and security",
        points: [
          "Argon2id password hashing, JWT access tokens and refresh token rotation",
          "Sessions that can be revoked on logout",
          "Authorization by role and by resource owner, CSRF protection and login rate limiting",
          "Security headers (Helmet) and a CORS allowlist",
        ],
      },
      {
        title: "Company registration",
        points: [
          "CNPJ validation and OpenCNPJ API lookup with failure handling",
          "409 response for duplicate CNPJ",
          "Limited session during registration and draft confirmation with an audit record",
        ],
      },
      {
        title: "Asynchronous document processing",
        points: [
          "Upload answers 202 and OCR reading runs in a separate worker (BullMQ and Redis)",
          "Transactional outbox and idempotent job ids",
          "Bounded concurrency, graceful shutdown and structured monitoring",
          "Status endpoint and a failure diagnostics script",
        ],
      },
      {
        title: "Administrative registration review",
        points: [
          "Admins approve, request a correction or reject with a reason, following a state machine",
          "Atomic decision: state, decision, audit and notification written in the same transaction",
          "No duplicate decisions: the loser of a race gets 409 and approving again is idempotent",
          "120-second signed URL to open documents, with audited access",
        ],
      },
      {
        title: "Email alerts",
        points: [
          "Preferences and opportunity following per company",
          "Deadline rules and a PNCP procurement source",
          "Email delivery through Resend, with a tested template",
        ],
      },
    ],
    architectureTitle: "How document upload works",
    diagram: {
      title: "Document processing flow",
      description:
        "The browser sends the file to Next.js, which calls the NestJS API. The API writes to PostgreSQL, stores the file on Cloudinary and enqueues a job on Redis. The worker reads the queue, runs OCR and writes the result to PostgreSQL. The API sends emails through Resend.",
      user: "Browser",
      userSub: "company · admin",
      queueSub: "documents queue",
      workerSub: "OCR · PDF",
      storageSub: "files",
      mailSub: "emails",
    },
    decisionsTitle: "Engineering decisions",
    decisions: [
      {
        question: "Why a separate worker?",
        answer:
          "OCR is heavy. With a separate process, the upload finishes fast (202) and the API does not stall when many documents arrive.",
      },
      {
        question: "Why an outbox?",
        answer:
          "The job only enters the queue after the database commit. If Redis is down, a relay re-enqueues whatever is pending. Nothing gets lost.",
      },
      {
        question: "Why an atomic decision?",
        answer:
          "Changing state, recording the decision, auditing and notifying all happen together or not at all. External services run after the commit.",
      },
    ],
    repoLabel: "View repository",
  },
  stack: {
    eyebrow: "Tools",
    title: "Stack",
    caption: "Tools from Atlas and from this site. Highlighted, where my work is concentrated.",
    groups: [
      {
        title: "Backend",
        items: [
          { name: "NestJS", focus: true },
          { name: "TypeScript", focus: true },
          { name: "Node.js", focus: true },
          { name: "Fastify" },
          { name: "REST" },
          { name: "Swagger / OpenAPI" },
          { name: "class-validator" },
          { name: "Pino" },
        ],
      },
      {
        title: "Frontend",
        items: [
          { name: "React", focus: true },
          { name: "Next.js", focus: true },
          { name: "TypeScript", focus: true },
          { name: "JavaScript", focus: true },
          { name: "HTML", focus: true },
          { name: "CSS", focus: true },
          { name: "Tailwind CSS" },
          { name: "CSS Modules" },
          { name: "TanStack Query" },
          { name: "Zustand" },
          { name: "React Hook Form" },
          { name: "Zod" },
        ],
      },
      {
        title: "Data and queues",
        items: [
          { name: "PostgreSQL", focus: true },
          { name: "Prisma", focus: true },
          { name: "Redis", focus: true },
          { name: "BullMQ", focus: true },
          { name: "Migrations" },
        ],
      },
      {
        title: "Security",
        items: [
          { name: "Argon2id", focus: true },
          { name: "JWT", focus: true },
          { name: "CSRF" },
          { name: "Helmet" },
          { name: "Rate limiting" },
        ],
      },
      {
        title: "Testing",
        items: [
          { name: "Jest", focus: true },
          { name: "Vitest", focus: true },
          { name: "Supertest" },
          { name: "Testing Library" },
          { name: "Playwright" },
          { name: "Real PostgreSQL in tests" },
        ],
      },
      {
        title: "Infra and services",
        items: [
          { name: "Git", focus: true },
          { name: "GitHub Actions" },
          { name: "ESLint" },
          { name: "Docker" },
          { name: "Nginx" },
          { name: "systemd" },
          { name: "Cloudinary" },
          { name: "Resend" },
        ],
      },
    ],
    legendFocus: "Core Stack",
    legendUsed: "Additional Stack",
  },
  practices: {
    eyebrow: "How I work",
    title: "Practices",
    items: [
      {
        title: "Commits by intent",
        text: "Every change becomes a small commit with a prefix (feat, test, fix, docs). The history reads like a changelog.",
      },
      {
        title: "Tests next to the feature",
        text: "Every delivery comes with tests. For document processing, I covered everything from unit rules to persistence on a real PostgreSQL and a smoke test with pdf.js, canvas and sharp.",
      },
      {
        title: "Documentation per epic",
        text: "The document processing and administrative review epics each have their own document, with the state flow, routes and guarantees.",
      },
      {
        title: "Review and continuous integration",
        text: "The project uses a pull request template and GitHub Actions. Infrastructure tests also run in CI.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let us talk",
    lead: "I am looking for my first role as a developer. I reply by email and on LinkedIn.",
    copyEmail: "Copy email",
    emailLabel: "Email",
    linksLabel: "Profiles",
    github: "GitHub",
    linkedin: "LinkedIn",
    atlasRepo: "Atlas repository",
    cv: "Résumé (PDF)",
  },
};
