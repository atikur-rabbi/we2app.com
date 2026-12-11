export type PricingTier = {
  name: string
  price: string
  billing: string
  tagline: string
  timeline: string
  popular?: boolean
  features: string[]
  bestFor: string
  cta: string
}

export const pricingTiers: PricingTier[] = [
  {
    name: 'Starter MVP',
    price: '$8k – $15k',
    billing: 'fixed price',
    tagline: 'Perfect to validate fast',
    timeline: '4–6 weeks • 2–3 sprints',
    features: [
      'Clickable Figma prototype + design system',
      '1 platform — iOS, Android or Web',
      'Core features: auth, CRUD, payments (Stripe)',
      'Basic admin panel & API',
      'App Store / domain + deployment',
      'Docs, code in your GitHub, handover',
      '90-day warranty & crash monitoring',
    ],
    bestFor: 'Founders and SMEs validating an idea, pre-seed teams and internal tools that need to ship in weeks — not months.',
    cta: 'Start with MVP',
  },
  {
    name: 'Growth',
    price: '$15k – $40k',
    billing: 'fixed price, weekly caps',
    tagline: 'For products finding traction',
    timeline: '6–12 weeks • 3–6 sprints',
    popular: true,
    features: [
      'Everything in Starter, plus:',
      '2 platforms or Web + Mobile',
      'Full design system & user testing',
      'Custom backend, API & integrations',
      'Stripe / PayPal, analytics, push, real-time',
      'QA automation, store handling, CI/CD',
      'Bi-weekly demos, Slack & Notion access',
      '90-day bug-free warranty',
    ],
    bestFor: 'Post-MVP scaling, SaaS and marketplaces, fintech and healthtech with integrations — teams ready to grow past 10k users.',
    cta: 'Build Growth Plan',
  },
  {
    name: 'Scale',
    price: '$40k+',
    billing: 'weekly caps',
    tagline: 'For complex & regulated products',
    timeline: '12+ weeks • ongoing sprints',
    features: [
      'Everything in Growth, plus:',
      'Multi-platform: Web, iOS, Android, Desktop',
      'Custom architecture for scale & compliance',
      'GDPR, security hardening, audit logs',
      'Dedicated senior team (5+ yrs avg.)',
      'SLA, performance & cost optimization',
      'Full IP, docs, onboarding — no lock-in',
      '120+ products of experience applied',
    ],
    bestFor: 'Scale-ups and enterprises, healthcare and fintech requiring compliance, and products serving 500k+ users that need stability.',
    cta: 'Talk to Senior Team',
  },
]

export const pricingFaqs = [
  {
    q: 'How does your fixed-price sprint pricing work?',
    a: 'We break your project into two-week sprints, each with a fixed price and weekly cap agreed upfront. After a free 30-minute discovery call we send a detailed proposal within 24 hours — scope, milestones, price and timeline. You approve each sprint before the next starts, pay per sprint and can cancel anytime.',
  },
  {
    q: 'When do I pay and what are the weekly caps?',
    a: 'You pay at the start of each two-week sprint. Weekly caps guarantee your maximum spend per week, so budgets stay predictable. Starter MVP is typically $8k–$15k over 4–6 weeks; Growth $15k–$40k over 6–12 weeks; Scale $40k+ with capped weekly rates for ongoing work. No hidden fees.',
  },
  {
    q: 'What does the 90-day warranty cover?',
    a: 'Any bug we introduced is fixed free for 90 days after launch — including App Store and Play Store compliance fixes and crash monitoring alerts. It covers our code, not new features, third-party API changes or content edits. We also set up analytics and monitoring so issues are caught early.',
  },
  {
    q: 'Who owns the code and IP? Is there lock-in?',
    a: 'You do — 100% from day one. Code lives in your GitHub or GitLab, with full documentation, Figma files and credentials transferred at launch. There is no lock-in: continue with us on capped sprints or take it in-house anytime.',
  },
]

export const pricingGuarantees = [
  'Cancel anytime',
  'No juniors on your project',
  'Code in your GitHub from day 1',
  '90-day warranty included',
]
