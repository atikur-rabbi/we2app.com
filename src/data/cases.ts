export type CaseMetric = {
  value: string
  label: string
  note: string
}

export type CaseStudy = {
  slug: string
  name: string
  industry: string
  scope: string
  location: string
  year: string
  summary: string
  challenge: string
  solution: string
  tech: string[]
  timeline: string
  metrics: CaseMetric[]
  results: string[]
  cta: string
  solutionHref: string
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'medtrack',
    name: 'MedTrack — HIPAA-aware care coordination',
    industry: 'Healthcare',
    scope: 'iOS, Android & Web',
    location: 'Ho Chi Minh City',
    year: '2025',
    summary:
      'A care coordination platform for a healthtech team managing 12 clinics and 50,000+ active patients. Offline-first charting, automated referrals and FHIR-compatible APIs replaced paper forms and a seven-year-old EMR.',
    challenge:
      'Patient data was fragmented across spreadsheets, paper forms and a legacy EMR. Duplicate records hit 38%, referrals took 3–4 days, and field nurses in low-connectivity districts had no offline access. Nurses spent 6+ hours weekly on manual re-entry and compliance audits flagged access-control gaps.',
    solution:
      'We delivered a unified mobile and web platform with offline-first charting, background sync and conflict resolution, role-based access with audit logs, encrypted storage and automated referral workflows. FHIR-compatible APIs kept existing lab systems intact, and in-app onboarding cut training from two days to three hours.',
    tech: ['Flutter', 'Swift', 'Kotlin', 'React', 'Node.js', 'PostgreSQL', 'AWS', 'FHIR APIs'],
    timeline: '10 weeks — 2 weeks discovery & prototype, 6 weeks sprints, 2 weeks security review & launch',
    metrics: [
      { value: '50k+', label: 'Downloads', note: '4.8★ on the App Store' },
      { value: '42%', label: 'Less admin time', note: '6 hours saved per nurse weekly' },
      { value: '31%', label: 'Faster referrals', note: '3.4 → 2.3 days' },
      { value: '$210k', label: 'Annual savings', note: 'Reported by client' },
      { value: '98%', label: 'On-time sprints', note: 'All 5 sprints delivered' },
      { value: '0', label: 'Breaches', note: 'Zero critical since launch' },
    ],
    results: [
      'Referral completion accelerated 31% and duplicate records fell to 4% within 90 days.',
      'Admin time dropped 42%, freeing 6+ hours per nurse weekly for patient care.',
      'The client expanded to four new clinics in six months without additional headcount.',
      'The platform now handles 12,000+ daily chart updates with offline sync success above 99.4%.',
    ],
    cta: 'Build a healthcare app like MedTrack',
    solutionHref: '/solutions/healthcare',
  },
  {
    slug: 'shoplytics',
    name: 'ShopLytics — Real-time inventory & analytics',
    industry: 'E-commerce SaaS',
    scope: 'Web PWA & Backend',
    location: 'Singapore',
    year: '2026',
    summary:
      'An e-commerce analytics and inventory platform for 200+ Shopify and WooCommerce merchants processing $18M+ GMV monthly. A fast PWA dashboard with live alerts, unified inventory and one-click exports.',
    challenge:
      'Merchants churned at 25% annually because inventory and analytics lived in separate tools. Stockouts happened weekly, reports took 8 seconds and failed 12% of the time at peak. Legacy sync failed silently, support tickets averaged 140 per week and onboarding took three days of manual mapping.',
    solution:
      'We rebuilt ShopLytics as a real-time PWA with a resilient data pipeline: unified Shopify and WooCommerce connectors, idempotent ledger sync, Redis-backed queues, automated low-stock alerts and a Next.js dashboard with sub-second filtering. A self-serve onboarding wizard maps stores in four hours.',
    tech: ['React', 'Next.js', 'PWA', 'Node.js', 'Python', 'PostgreSQL', 'Redis', 'GCP', 'Stripe'],
    timeline: '8 weeks — 10 days discovery & prototype, 5 weeks build, 11 days load testing & launch',
    metrics: [
      { value: '120k+', label: 'Monthly active users', note: '200+ merchants' },
      { value: '99.2%', label: 'Sync reliability', note: 'Up from 88%' },
      { value: '60%', label: 'Faster reports', note: '8s → 3.2s average' },
      { value: '25% → 12%', label: 'Churn drop', note: 'In 90 days' },
      { value: '18%', label: 'Revenue growth', note: 'Quarter over quarter' },
      { value: '34%', label: 'Fewer tickets', note: '140 → 92 per week' },
    ],
    results: [
      'Sync reliability rose to 99.2% and report generation sped up 60% within 90 days.',
      'Churn fell from 25% to 12% and merchants report 34% fewer support tickets.',
      'Onboarding now completes in four hours instead of three days.',
      'The platform ingests 2.1M inventory events daily and client revenue grew 18% QoQ.',
    ],
    cta: 'Launch an e-commerce product like ShopLytics',
    solutionHref: '/solutions/ecommerce',
  },
  {
    slug: 'fitlaunch',
    name: 'FitLaunch — Investor-ready fitness SaaS',
    industry: 'SaaS',
    scope: 'iOS, Android & Web',
    location: 'San Francisco',
    year: '2026',
    summary:
      'A subscription fitness and coaching platform built for a solo founder racing to a seed round. A polished MVP with HD video workouts, habit tracking, coach chat and investor-grade analytics in six weeks.',
    challenge:
      'The founder had wireframes, a waitlist and 1,800 signups but no shippable product. Two prior freelancers delivered inconsistent UI, unstable Stripe flows and no subscription lifecycle handling. Video buffered, analytics were missing and there was no coach admin portal — with a seed fundraising window closing in under a month.',
    solution:
      'We shipped a cross-platform MVP with onboarding, paywalled subscriptions, offline-cached HD video, habit streaks, coach chat and a web admin with cohort, retention and revenue dashboards. RevenueCat handled subscription lifecycle, Segment and Mixpanel instrumented analytics, and the codebase included docs and API specs for due diligence.',
    tech: ['Flutter', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Stripe Billing', 'RevenueCat', 'Segment', 'Mixpanel'],
    timeline: '6 weeks — 1 week prototype & validation, 4 weeks sprints, 1 week TestFlight & launch assets',
    metrics: [
      { value: '1,200', label: 'Beta users', note: '4.9★ TestFlight rating' },
      { value: '40%', label: 'Onboarding lift', note: 'Completion up 40%' },
      { value: '$28k', label: 'Build cost', note: 'Fixed price, 6 weeks' },
      { value: '$1.2M', label: 'Seed raised', note: 'Closed in 3 weeks' },
      { value: '8k', label: 'MAU in 4 months', note: 'Post-seed growth' },
      { value: '98%', label: 'On-time delivery', note: 'All sprints on date' },
    ],
    results: [
      'Onboarding completion improved 40% versus the prior prototype.',
      'The 4.9★ beta rating helped anchor investor demos.',
      'The founder closed a $1.2M seed round within three weeks of the demo.',
      'The product scaled to 8,000 MAU in four months without a rewrite.',
    ],
    cta: 'Build your SaaS like FitLaunch',
    solutionHref: '/solutions/saas',
  },
]
