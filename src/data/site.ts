import {
  Award,
  BadgeCheck,
  Clock,
  FileCheck2,
  Gauge,
  Handshake,
  Layers,
  Lock,
  Rocket,
  Search,
  ShieldCheck,
  Star,
  Timer,
  TrendingUp,
  Users,
} from 'lucide-react'

export const company = {
  name: 'we2app',
  email: 'team@we2app.com',
  founded: 2019,
  domain: 'we2app.com',
  linkedin: 'https://www.linkedin.com/company/we2app',
  github: 'https://github.com/we2app',
  clutch: 'https://clutch.co/profile/we2app',
  calendly: 'https://calendly.com/we2app/30min',
}

export const trustItems = [
  { text: '4.9/5 on Clutch (38 reviews)', star: true },
  { text: '120+ products shipped since 2019' },
  { text: 'NDA & GDPR compliant • Code you own 100%' },
]

export const stats = [
  { value: '120+', label: 'Products shipped', note: 'Mobile, web & desktop' },
  { value: '5+ years', label: 'In business', note: 'Founded 2019 • Remote-first' },
  { value: '4.9/5', label: 'Avg. client rating', note: '38 Clutch reviews' },
  { value: '98%', label: 'On-time delivery', note: 'Bi-weekly demos, no surprises' },
]

export const clientLogos = [
  { name: 'meridian', vertical: 'fintech' },
  { name: 'peakflow', vertical: 'logistics' },
  { name: 'zenth', vertical: 'healthtech' },
  { name: 'axiom', vertical: 'SaaS' },
  { name: 'lumen', vertical: 'e-commerce' },
]

export const whyUs = [
  {
    icon: Rocket,
    title: 'Speed to market',
    text: 'MVP in as little as 4 weeks. Weekly demos so you are never in the dark.',
  },
  {
    icon: Star,
    title: 'Senior-only team',
    text: '5+ years average experience. No juniors learning on your budget.',
  },
  {
    icon: ShieldCheck,
    title: '90-day warranty',
    text: 'Free bug fixes post-launch. We stand behind what we ship.',
  },
  {
    icon: Handshake,
    title: 'You own everything',
    text: 'Full IP transfer, code in your GitHub, docs and handover. No lock-in.',
  },
]

export const guarantees = [
  {
    icon: Lock,
    title: 'NDA & IP protection',
    text: 'Signed NDA before you share anything sensitive. You own 100% of the IP and source code from day one.',
  },
  {
    icon: Handshake,
    title: 'Transparent fixed price',
    text: 'Detailed estimate with milestones. No hidden fees. Pay per sprint — cancel anytime.',
  },
  {
    icon: Clock,
    title: 'Bi-weekly demos & reports',
    text: 'See progress every two weeks. Slack and Notion access. You always know where your money goes.',
  },
  {
    icon: BadgeCheck,
    title: '90-day bug-free guarantee',
    text: 'Any bug we introduced is fixed free for 90 days after launch. No questions asked.',
  },
  {
    icon: FileCheck2,
    title: 'Full documentation & handover',
    text: 'Clean code, docs and onboarding so your team can take over anytime — even if you do not stay with us.',
  },
  {
    icon: ShieldCheck,
    title: 'GDPR & security aware',
    text: 'Secure coding, encrypted storage and GDPR-minded data handling from the start.',
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    duration: 'Day 1–3 • Free',
    icon: Search,
    summary: 'Free 30-minute consultation. We map goals, users and technical scope.',
    description:
      'A senior product lead — not sales — reviews your idea, asks the uncomfortable questions and maps the risks. You leave with a refined scope brief, a fixed-price estimate and a visual timeline before any design pixel is drawn.',
    deliverables: [
      'Refined scope brief with prioritized user stories',
      'Fixed-price estimate by milestone or capped weekly rate',
      'Technical recommendations and architecture sketch',
      'Risk log so you see what could affect cost or date',
    ],
    involvement: 'One 30-minute call plus async feedback. About 1–2 hours total.',
  },
  {
    number: '02',
    title: 'Design',
    duration: 'Week 1–2',
    icon: Layers,
    summary: 'Click-through prototype and wireframes for your approval. Iterate until it is right.',
    description:
      'We make the idea tangible before production code: user flows, wireframes and a clickable Figma prototype you can test with real users. Daily iterations in Figma lock down UX, design system and edge cases. Development starts only after your sign-off.',
    deliverables: [
      'Approved user flows and information architecture',
      'High-fidelity clickable Figma prototype',
      'Design system: components, tokens, typography, icons',
      'Build-ready task board with acceptance criteria',
    ],
    involvement: '2–3 short review sessions per week; about 2 hours weekly.',
  },
  {
    number: '03',
    title: 'Develop',
    duration: 'Week 3–8 • Bi-weekly demos',
    icon: TrendingUp,
    summary: 'Agile sprints with demos every 2 weeks. Track progress in Notion and Slack.',
    description:
      'Senior engineers build in two-week sprints, each ending with a demo-ready increment on a staging link. Code lives in your repository from commit one. CI/CD, automated tests, analytics and security reviews are part of the sprint, not an afterthought.',
    deliverables: [
      'Working increment on staging plus a demo recording',
      'Updated Notion board: burndown, backlog, next sprint plan',
      'Code in your GitHub with docs and test coverage',
      'CI/CD, analytics and crash reporting integrated',
    ],
    involvement: 'One 45-minute demo every two weeks; about 2–3 hours per sprint.',
  },
  {
    number: '04',
    title: 'Launch & Scale',
    duration: 'Launch + 90 days warranty',
    icon: Award,
    summary: 'Store publishing, monitoring and 90-day support. We stay until you are stable.',
    description:
      'Launch is a supported release, not a handoff. We handle store submissions, store assets, deployment, analytics and crash reporting, then monitor stability and fix any bug we introduced for 90 days. After that: an optional care plan or a clean handover.',
    deliverables: [
      'Live App Store / Play Store listing or production deployment',
      'Production backend, CI/CD, analytics and crash monitoring',
      'Handover pack: repos, Figma files, docs, runbooks, credentials',
      '90-day warranty and optional care plan',
    ],
    involvement: 'Final store approvals and a launch checklist review; about 2 hours total.',
  },
]

export const impactMetrics = [
  {
    icon: Users,
    kicker: 'End users reached',
    value: '500k+',
    text: 'Monthly active users across shipped iOS, Android and web apps in healthcare, logistics, fintech and e-commerce.',
    bar: 92,
    source: 'App Store + Firebase Analytics',
  },
  {
    icon: TrendingUp,
    kicker: 'Client value enabled',
    value: '$4.7M+',
    text: 'Combined revenue enabled and operational savings reported by clients 2023–2026. Average $200k per client per year.',
    bar: 84,
    source: 'Client-reported, Clutch-verified',
  },
  {
    icon: Star,
    kicker: 'Avg. store rating',
    value: '4.8★',
    text: 'Across 42 live App Store and Play Store listings. 50k+ downloads on the top app (MedTrack, 4.8★).',
    bar: 96,
    source: 'App Store Connect, 42 apps',
  },
  {
    icon: Gauge,
    kicker: 'Efficiency gain',
    value: '40%',
    text: 'Average workflow time reduction after replacing spreadsheets and legacy tools. Measured at 30, 60 and 90 days.',
    bar: 68,
    source: 'Before/after operations audits',
  },
  {
    icon: Timer,
    kicker: 'On-time delivery',
    value: '98%',
    text: 'Sprints delivered on the agreed date. Bi-weekly demos and fixed-price milestones — no “it is almost done”.',
    bar: 98,
    source: '120 projects, Notion sprint logs',
  },
  {
    icon: ShieldCheck,
    kicker: 'Security record',
    value: '0 breaches',
    text: 'Zero critical data breaches. Secure code reviews, encrypted storage and GDPR-minded handling since 2019.',
    bar: 100,
    source: 'Internal security audits',
  },
]

export const testimonials = [
  {
    initials: 'SM',
    name: 'Sarah Mitchell',
    role: 'CEO, ShopLytics',
    meta: 'E-commerce SaaS • Singapore',
    quote:
      'The we2app team rebuilt our entire customer portal in 8 weeks. Our churn rate dropped 25% because the app finally works the way our users expect. Weekly demos kept us confident the whole time.',
    date: 'Mar 2026',
    source: 'Verified Clutch review',
    project: 'Project: $42k • 8 weeks',
    accent: '#3b82f6',
  },
  {
    initials: 'DC',
    name: 'David Chen',
    role: 'Founder, FitLaunch',
    meta: 'Fitness SaaS • Seed stage • San Francisco',
    quote:
      'I had a rough idea. They turned it into a polished, investor-ready demo in under a month. We closed our seed round because of it. The CTO even joined investor calls — above and beyond.',
    date: 'Jan 2026',
    source: 'LinkedIn recommendation',
    project: 'Project: $28k • 6 weeks',
    accent: '#8b5cf6',
  },
  {
    initials: 'ER',
    name: 'Emma Rodriguez',
    role: 'COO, MedTrack',
    meta: 'Healthcare • Ho Chi Minh City',
    quote:
      'Their communication is brilliant. Weekly updates, realistic timelines and beautiful design. We have already hired them for a second project. Feels like an in-house team, not an agency.',
    date: 'Dec 2025',
    source: 'Verified Clutch review',
    project: 'Project: $65k • 10 weeks',
    accent: '#ec4899',
  },
]

export const team = [
  {
    initials: 'QN',
    name: 'Quang Nguyen',
    role: 'Founder & Tech Lead',
    experience: '10 years',
    bio: 'Ex-Grab, ex-FPT. Led 40+ mobile and web launches. Your main point of contact from day one.',
    accent: 'linear-gradient(135deg, #65a30d, #d9ff33)',
  },
  {
    initials: 'LT',
    name: 'Linh Tran',
    role: 'Product Designer',
    experience: '8 years',
    bio: 'Design systems for fintech and healthtech. Figma expert — prototypes you can test with real users.',
    accent: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
  },
  {
    initials: 'HD',
    name: 'Huy Do',
    role: 'Senior Full-Stack',
    experience: '7 years',
    bio: 'React, Node and Python. Built systems handling 2M+ requests per day. Obsessed with clean, documented code.',
    accent: 'linear-gradient(135deg, #065f46, #10b981)',
  },
  {
    initials: 'MP',
    name: 'Minh Pham',
    role: 'Mobile Lead',
    experience: '8 years',
    bio: 'Swift and Flutter specialist. 15+ apps in the App Store and Play Store with a 4.7★ average rating.',
    accent: 'linear-gradient(135deg, #9a3412, #f59e0b)',
  },
]

export const generalFaqs = [
  {
    q: 'Who owns the code and IP?',
    a: 'You do — 100%. From the first commit, code lives in your GitHub or GitLab. At launch we transfer all IP, docs, design files (Figma) and credentials. You can continue with us or take it in-house anytime.',
  },
  {
    q: 'What if I am not satisfied? Do you offer refunds?',
    a: 'We work in two-week sprints. You approve each sprint before the next starts, so there are no big surprises. If a sprint does not meet the agreed acceptance criteria, we fix it before invoicing the next. A 90-day bug-free warranty is included.',
  },
  {
    q: 'How do you handle confidentiality? Can you sign an NDA?',
    a: 'Yes — we sign your NDA or provide ours before you share anything sensitive. All team members are under NDA, and we never reuse or resell your idea or code.',
  },
  {
    q: 'What does communication look like? Time zones?',
    a: 'Direct Slack channel, Notion board and bi-weekly video demos. We overlap 4–6 hours with CET and PST. Average reply time is 4 business hours. No project managers in the middle — you talk to the builders.',
  },
  {
    q: 'How do you estimate cost and timeline?',
    a: 'After a free 30-minute discovery call, we send a detailed proposal within 24 hours: scope, milestones, fixed price or capped weekly rate, and timeline. You approve before we start.',
  },
  {
    q: 'What happens after launch?',
    a: '90 days of free bug fixes, store submission, analytics and crash monitoring setup. After that, an optional monthly care plan or a full handover — no lock-in.',
  },
]

export const values = [
  {
    icon: Star,
    title: 'Senior-only, no juniors',
    text: '5–10 years average experience. You work directly with the engineers who ship. No B-team, no outsourcing.',
  },
  {
    icon: FileCheck2,
    title: 'Ruthless transparency',
    text: 'Fixed-price sprints, bi-weekly demos, Slack and Notion access. 98% on-time because you see progress early.',
  },
  {
    icon: Handshake,
    title: 'Ownership & craft',
    text: 'Clean, documented code. Full handover with docs and Figma. You own 100% of the IP from day one.',
  },
  {
    icon: TrendingUp,
    title: 'Ship outcomes, not hours',
    text: 'We price by value, not seats. MVP in 4 weeks, then iterate with real users. Missed criteria get fixed.',
  },
]

export const timeline = [
  {
    year: '2019',
    title: 'Founded remote-first',
    text: 'Two senior engineers, one promise: senior-only teams, clean code, no surprises.',
  },
  {
    year: '2020–2022',
    title: '50 products, first 4.9/5 streak',
    text: 'Figma-to-code handover, NDA-first engagements and 100% IP transfer became our standard.',
  },
  {
    year: '2023–2025',
    title: '120+ products, 500k+ users',
    text: 'Fintech, healthtech, SaaS and e-commerce. 98% on-time delivery and a 90-day warranty on every launch.',
  },
  {
    year: '2026',
    title: 'Senior team of 12',
    text: 'Only seniors, 5–10 years average. Direct Slack access. No juniors learning on your budget.',
  },
]

export const securityPillars = [
  {
    number: '01',
    icon: Lock,
    title: 'Secure coding by default',
    text: 'OWASP Top 10 coverage, dependency scanning and mandatory peer review on every sprint.',
    points: [
      'Input validation, parameterized queries and least-privilege access',
      'Secrets in vaults with rotation — never hardcoded credentials',
      'Automated SAST, linting and peer review before merge',
    ],
  },
  {
    number: '02',
    icon: ShieldCheck,
    title: 'Encrypted storage & transit',
    text: 'TLS 1.2+ with HSTS and certificate pinning on mobile; AES-256 for data at rest.',
    points: [
      'Encrypted databases, backups and object storage with key rotation',
      'HTTPS-only, secure cookies and encrypted backups',
      'Certificate pinning for mobile clients',
    ],
  },
  {
    number: '03',
    icon: FileCheck2,
    title: 'GDPR & privacy by design',
    text: 'Data minimization, documented lawful bases and user rights handled promptly.',
    points: [
      'Retention schedules and configurable consent flows',
      'DPAs, audit trails, access controls and pseudonymization',
      'Access, deletion and portability requests handled within deadlines',
    ],
  },
  {
    number: '04',
    icon: BadgeCheck,
    title: '0 breaches & continuous testing',
    text: 'Zero critical breaches across 120+ products since 2019, protecting 500k+ users.',
    points: [
      'Regular penetration tests and third-party audits before major releases',
      'Incident response playbooks with a 24-hour patch SLA',
      'Security pack and DPA available for due diligence',
    ],
  },
]

export const ndaCovered = [
  {
    title: 'Intellectual property',
    text: 'Business model, pitch decks, trade secrets, financial projections, user data, roadmaps and strategy. Your IP stays yours, always.',
  },
  {
    title: 'Source code',
    text: 'Repositories, APIs, architecture diagrams, credentials and technical documentation in your GitHub or GitLab. Never reused or resold.',
  },
  {
    title: 'Design assets',
    text: 'Figma files, prototypes, UX flows, branding, design systems and product mockups. Protected from sharing, copying or repurposing.',
  },
]

export const impactFootnote =
  'Metrics aggregated from 120+ projects (2019–2026). Figures come from client-reported revenue and savings, Firebase and App Store analytics, and sprint logs. Available for verification on a discovery call.'

export const aboutStats = [
  { value: '120+', label: 'Products shipped', note: 'Mobile, web & desktop' },
  { value: '5+ years', label: 'In business', note: 'Founded 2019 • Remote-first' },
  { value: '4.9/5', label: 'Avg. client rating', note: '38 Clutch reviews' },
  { value: '500k+', label: 'Active users', note: 'Across shipped products' },
]
