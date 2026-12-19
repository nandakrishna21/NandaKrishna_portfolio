export type ProjectCategory = 'Full-Stack' | 'AI / Agents' | 'Backend'

export type Project = {
  id: string
  name: string
  category: ProjectCategory
  year: string
  summary: string
  problem: string
  architecture: string
  stack: string[]
  metrics: string[]
  liveUrl?: string
  repoUrl?: string
  details: {
    architecture: string[]
    decisions: string[]
    improvements: string[]
  }
}

export type Experience = {
  role: string
  company: string
  location: string
  period: string
  bullets: string[]
}

export type Note = {
  title: string
  date: string
  tag: string
  summary: string
  content: string[]
}

export const profile = {
  name: 'Nanda Krishna Talari',
  title: 'AI Engineer / Backend & LLM Systems',
  location: 'Hyderabad, India',
  availability: 'Open to SDE / AI Engineering roles',
  summary: [
    'I build backend systems and AI products that combine reliable APIs, RAG pipelines, and multi-LLM orchestration.',
    'My focus is shipping practical agentic workflows—from business requirement to deployed, observable software.',
  ],
  email: 'nandakrishna4283@gmail.com',
  github: 'https://github.com/nandakrishna21',
  linkedin: 'https://www.linkedin.com/in/nanda4283/',
  resume: '/NandaKrishna_AI_BackendEngineering_Resume.pdf',
  photo: '/profile.png',
  siteUrl: 'https://nandakrishna.dev',
}

export const services = [
  {
    title: 'AI & LLM Systems',
    desc: 'RAG pipelines, agentic workflows, tool calling, and multi-model orchestration built for real use cases.',
  },
  {
    title: 'Backend & APIs',
    desc: 'Reliable FastAPI/Django services with clean contracts, auth (JWT/RBAC), and production-ready data models.',
  },
  {
    title: 'Full-Stack Product Delivery',
    desc: 'From UI to deployment—React frontends, integrations, Dockerized services, and measurable shipping.',
  },
]

export const proof = [
  { label: 'Projects shipped', value: '3+' },
  { label: 'Apify runs / sync', value: '97' },
  { label: 'Automated tests', value: '91' },
  { label: 'Job categories automated', value: '25+' },
]

export const testimonials = [
  {
    quote: 'Nanda takes ownership end-to-end — from clarifying the requirement to shipping a working API with clean handoff.',
    name: 'Engineering Collaborator',
    role: 'Every Day AI Labs',
  },
  {
    quote: 'Strong at turning messy workflows into reliable automation. Communicates trade-offs clearly and delivers.',
    name: 'Product & Ops Team',
    role: 'iSpace Software Solutions',
  },
]

export const builtAt = ['Every Day AI Labs', 'iSpace Software Solutions', 'Invensis']

export const projects: Project[] = [
  {
    id: 'jarvis',
    name: 'JARVIS',
    category: 'AI / Agents',
    year: '2025',
    summary: 'AI job-search and productivity assistant with approval-gated automation.',
    problem:
      'Job searching involved repetitive manual work across discovery, tailoring, email drafting, and scheduling.',
    architecture:
      'React PWA + FastAPI backend + SQLAlchemy/SQLite, orchestrating local/cloud LLMs with Gmail and job-source integrations.',
    stack: ['Python', 'FastAPI', 'React 19', 'TypeScript', 'SQLAlchemy', 'Ollama', 'NVIDIA NIM', 'Gemini API', 'Gmail API'],
    metrics: [
      '3-tier LLM fallback (Ollama → NVIDIA NIM → Gemini) for resilient generation',
      'HITL approval gate on outbound actions (email/send/schedule)',
      'End-to-end workflow: match → tailor resume/cover letter → draft → schedule',
    ],
    liveUrl: 'https://jarvis-demo-9rsw.onrender.com/',
    repoUrl: 'https://github.com/nandakrishna21/Jarvis-Virtual-AI-assistant',
    details: {
      architecture: [
        'Client: React 19 + Vite PWA for desktop/mobile access, calling a typed REST API.',
        'API layer: FastAPI services for auth, job matching, document generation, and scheduling workflows.',
        'Orchestration: model router selects local Ollama first, then falls back to NVIDIA NIM/Gemini based on availability.',
        'Data & integrations: SQLAlchemy/SQLite for state, Gmail API for drafts/scheduling, DOCX/PDF exporters for artifacts.',
        'Ops: background schedulers, structured logging, and automated tests for core flows.',
      ],
      decisions: [
        'Used a provider-fallback router instead of a single LLM to reduce downtime and vendor lock-in.',
        'Added human-in-the-loop approval before external actions to keep automation safe and auditable.',
        'Chose FastAPI + Pydantic-style contracts for clear API boundaries and fast iteration.',
        'Stored workflow state in SQLite to keep the system portable while supporting scheduling and history.',
      ],
      improvements: [
        'Add evaluation harness for match quality (precision/recall on labeled job-resume pairs).',
        'Move background jobs to a durable queue (Redis/RQ or Celery) for stronger retry semantics.',
        'Introduce per-user multi-tenant auth and encrypted secret storage for production deployment.',
      ],
    },
  },
  {
    id: 'careerprep-hub',
    name: 'CareerPrep Hub',
    category: 'Full-Stack',
    year: '2025',
    summary: 'Job aggregation and exam-prep platform with automated ingestion and AI assistance.',
    problem:
      'Students had to track fragmented job sources and preparation resources across multiple platforms manually.',
    architecture:
      'React/Vite frontend + FastAPI/SQLAlchemy API + PostgreSQL, with Apify ingestion pipelines and Gemini-powered analysis.',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Docker', 'Apify', 'Gemini', 'JWT/OTP'],
    metrics: [
      '97 Apify actor runs orchestrated per sync across 6+ job sources',
      '~25 automated role/location/experience categories with dedup + upsert',
      '91 automated tests; admin-triggered refresh with progress polling',
    ],
    liveUrl: 'https://careerprep-nanda.vercel.app/',
    repoUrl: 'https://github.com/nandakrishna21/Careerprep_Nanda',
    details: {
      architecture: [
        'Frontend: React + TypeScript + Tailwind with code splitting and a cached API layer.',
        'Backend: FastAPI services with SQLAlchemy models, JWT/email OTP auth, and RBAC (student/admin/superadmin).',
        'Ingestion: orchestrator runs Apify actors with bounded concurrency, normalizes payloads, dedupes, and upserts into PostgreSQL.',
        'AI features: Gemini-backed resume analysis and interview preparation workflows.',
        'Delivery: Dockerized backend, deployed across Render (API) and Vercel (web).',
      ],
      decisions: [
        'Used bounded concurrency for actor runs to balance throughput with source rate limits and cost.',
        'Normalized and classified jobs at ingest time so search/filter queries stay simple and fast.',
        'Chose PostgreSQL for relational querying, pagination, and reliable upsert semantics.',
        'Implemented RBAC and admin refresh controls to separate operational actions from student flows.',
      ],
      improvements: [
        'Add observability dashboards (job lag, actor failures, dedupe rate) with alerting.',
        'Introduce incremental sync/cursors per source to reduce redundant crawling.',
        'Add search ranking signals (freshness, relevance, user feedback) for better result quality.',
      ],
    },
  },
  {
    id: 'rag-agent-api',
    name: 'RAG Agent API Platform',
    category: 'Backend',
    year: '2025–2026',
    summary: 'Internal backend platform for RAG pipelines and tool-using LLM workflows.',
    problem:
      'Teams needed a reliable way to expose LLM capabilities through secure APIs with consistent structured outputs.',
    architecture:
      'Django/FastAPI services with OpenRouter multi-model routing, RAG retrieval, tool calling, and PostgreSQL-backed auth/state.',
    stack: ['Python', 'Django', 'FastAPI', 'PostgreSQL', 'OpenRouter', 'RAG', 'JWT', 'RBAC', 'Docker'],
    metrics: [
      'Multi-model routing via OpenRouter with structured-output contracts for tools',
      'JWT + RBAC secured endpoints for internal AI application workflows',
      'Reusable API patterns for RAG, prompt orchestration, and integrations',
    ],
    details: {
      architecture: [
        'API layer: Django/DRF and FastAPI services exposing task-specific endpoints for AI workflows.',
        'Retrieval: document ingestion and context retrieval feeding prompt templates for grounded responses.',
        'Model layer: OpenRouter-based routing with prompt orchestration and schema-constrained outputs.',
        'Platform: PostgreSQL for persistence, JWT/RBAC for access control, Docker for local/dev parity.',
      ],
      decisions: [
        'Standardized structured outputs to make tool calling and downstream automation deterministic.',
        'Separated retrieval, prompting, and model routing concerns to swap providers without API changes.',
        'Used JWT/RBAC to support safe internal access patterns across services.',
      ],
      improvements: [
        'Add tracing/metrics per request (latency, token usage, retrieval hit rate).',
        'Build offline eval sets for RAG answer quality and regression detection.',
        'Add caching for repeated retrieval/query patterns to reduce cost and latency.',
      ],
    },
  },
]

export const experience: Experience[] = [
  {
    role: 'Backend & AI Engineer',
    company: 'Every Day AI Labs',
    location: 'Bangalore',
    period: 'Oct 2025 – Oct 2026',
    bullets: [
      'Built Python backend services and REST APIs (Django/FastAPI/DRF) powering LLM workflows and RAG pipelines.',
      'Implemented multi-model routing and prompt orchestration with OpenRouter, including tool calling and structured outputs.',
      'Delivered secure integrations with JWT/RBAC and PostgreSQL, translating business requirements into deployable automation.',
    ],
  },
  {
    role: 'Associate – Operations',
    company: 'iSpace Software Solutions',
    location: 'Hyderabad',
    period: 'Aug 2024 – Feb 2025',
    bullets: [
      'Identified UI/UX bottlenecks and partnered with engineering to ship workflow improvements.',
      'Provided structured product feedback that improved frontend usability and adoption.',
    ],
  },
  {
    role: 'Process Analyst',
    company: 'Invensis',
    location: 'Rajahmundry',
    period: 'Jan 2024 – Jun 2024',
    bullets: [
      'Analyzed business processes and documented workflows to support digital operations.',
      'Applied root-cause analysis to remove process inefficiencies and improve throughput.',
    ],
  },
]

export const stackGroups: { label: string; items: string[] }[] = [
  { label: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML/CSS'] },
  { label: 'Frontend', items: ['React 19', 'Vite', 'Tailwind CSS', 'Accessibility', 'Responsive UI'] },
  { label: 'Backend & Data', items: ['FastAPI', 'Django', 'Django REST Framework', 'PostgreSQL', 'MySQL', 'SQLite', 'REST APIs'] },
  { label: 'AI / LLM & Agentic Systems', items: ['RAG', 'Multi-LLM Orchestration', 'Agentic Workflows', 'Prompt Engineering', 'Structured Outputs', 'Tool Calling', 'OpenRouter', 'NVIDIA NIM', 'Gemini', 'Ollama'] },
  { label: 'Cloud & DevOps', items: ['Docker', 'CI/CD', 'GitHub', 'Render', 'Vercel', 'Tailscale', 'Postman'] },
]

export const notes: Note[] = [
  {
    title: 'Shipping AI features like products, not demos',
    date: '2026-04',
    tag: 'Engineering',
    summary: 'What makes an LLM feature production-ready: contracts, fallbacks, and observability.',
    content: [
      'A demo works once; a product works on bad inputs, slow models, and partial failures. I treat LLM features as systems, not prompts.',
      'Use structured outputs and explicit schemas so downstream code is deterministic. Add provider fallbacks and timeouts so a single outage does not break the flow.',
      'Log the inputs/outputs metadata (latency, model, tokens, retrieval hits) and keep a human-approval gate for side-effectful actions.',
      'The result is an AI feature you can debug, measure, and trust in production.',
    ],
  },
  {
    title: 'Designing a safe agent loop with human approval',
    date: '2026-03',
    tag: 'Agents',
    summary: 'A small pattern for keeping LLM automations useful without giving them unsafe side effects.',
    content: [
      'When an agent can send emails or modify external state, treat "intent" and "action" as separate steps.',
      'The model produces a structured draft (recipient, subject, body, confidence, sources). The system renders it for review and only executes after an explicit user approval.',
      'This keeps the UX fast while preserving auditability. In JARVIS, the same pattern gates job applications, email drafts, and scheduling actions.',
      'Trade-off: a bit more friction, but far fewer irreversible mistakes and easier debugging.',
    ],
  },
  {
    title: 'Multi-model fallback: reliability over model loyalty',
    date: '2026-02',
    tag: 'LLM Systems',
    summary: 'Routing across local and cloud models to keep workflows running when one provider fails.',
    content: [
      'Single-provider LLM integrations fail in boring ways: rate limits, outages, cold starts, or local model unavailability.',
      'A simple router with a priority list (local -> primary cloud -> secondary cloud) plus timeout and error classification covers most cases.',
      'The key is normalizing inputs/outputs so callers do not care which provider responded. Structured schemas help here.',
      'Log provider, latency, and fallback reason; otherwise you cannot debug cost or reliability regressions.',
    ],
  },
  {
    title: 'Ingestion pipelines: dedupe before you optimize',
    date: '2025-12',
    tag: 'Backend',
    summary: 'Lessons from orchestrating multi-source job ingestion with predictable writes.',
    content: [
      'When aggregating from many sources, duplicates and near-duplicates are the real data-quality problem.',
      'Normalize early (IDs, URLs, company/title/location), compute a stable dedupe key, and upsert idempotently.',
      'Bound concurrency to respect source limits and keep memory flat. Progress reporting should come from persisted job state, not in-memory counters.',
      'This approach made CareerPrep Hub\'s 97-run syncs predictable and safe to re-run.',
    ],
  },
]
