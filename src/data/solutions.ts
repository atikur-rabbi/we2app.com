import { CreditCard, HeartPulse, ShoppingBag, Zap, type LucideIcon } from 'lucide-react'

export type SolutionOffering = {
  title: string
  description: string
  bullets: string[]
}

export type Solution = {
  slug: string
  name: string
  icon: LucideIcon
  tagline: string
  description: string
  hero: {
    eyebrow: string
    title: string
    lead: string
  }
  challenges: string
  approach: string
  tech: string[]
  offerings: SolutionOffering[]
  faqs: { q: string; a: string }[]
}

export const solutions: Solution[] = [
  {
    slug: 'fintech',
    name: 'Fintech',
    icon: CreditCard,
    tagline: 'Compliant, secure and auditable money movement',
    description:
      'KYC onboarding, ledgers, payments, trading and analytics. Audit-ready architecture with encryption, audit logs and compliance workflows built in.',
    hero: {
      eyebrow: 'Fintech solutions',
      title: 'Fintech apps — compliant, secure & scalable',
      lead: 'We build secure fintech products that scale from KYC onboarding and AML checks to double-entry ledgers, payments, trading and analytics. Audit-ready, encrypted and regulator-friendly by design — backed by 120+ shipped products and a 4.9/5 Clutch rating.',
    },
    challenges:
      'Scaling ledgers, KYC/AML compliance, fraud prevention and real-time settlement strain fintech teams. Legacy cores and regulatory audits slow launches and increase risk.',
    approach:
      'We co-design secure, audit-ready architectures with event-driven ledgers, encrypted vaults and automated compliance workflows. Every decision is traceable, every flow is role-controlled, and every report is export-ready for auditors.',
    tech: ['React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL', 'Redis', 'Kafka', 'AWS'],
    offerings: [
      {
        title: 'KYC & compliance',
        description:
          'Automated identity verification, document checks, liveness detection, PEP and sanctions screening with auditable workflows. We integrate trusted providers, encrypt PII end-to-end and log every decision for regulators.',
        bullets: ['Reduce manual review by up to 70%', 'GDPR, AML and regional requirements', 'Admin dashboards with override and export'],
      },
      {
        title: 'Ledgers & payments',
        description:
          'Double-entry accounting, real-time balances, idempotent transactions and instant reconciliation. Cards, bank transfers, wallets and local rails with PCI-aware tokenization, encryption and fraud checks.',
        bullets: ['Traceable, reversible, reconciled payments', 'Event-driven ledger architecture', 'Ops dashboards and webhook integrations'],
      },
      {
        title: 'Trading & analytics',
        description:
          'Low-latency order books, execution, market data streaming and portfolio analytics with resilient infrastructure. Charting, risk metrics, P&L, alerts and compliance exports traders actually use.',
        bullets: ['WebSocket market data pipelines', 'Real-time and historical reporting', 'Accuracy and uptime by design'],
      },
    ],
    faqs: [
      {
        q: 'Do you build for SOC 2 or PCI requirements?',
        a: 'We build to the controls your compliance program requires, including least-privilege access, audit trails, encryption in transit and at rest, and CI/CD hardening. We are not auditors, but we help you prepare evidence and work with your security team.',
      },
      {
        q: 'Can you integrate with our existing banking or KYC providers?',
        a: 'Yes. We regularly integrate KYC vendors, payment processors, banking APIs and market data services. If a provider has an API, we build adapters that isolate vendor-specific logic so you can switch later without a rewrite.',
      },
    ],
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    icon: HeartPulse,
    tagline: 'HIPAA-aware apps with offline-first sync',
    description:
      'Secure clinical apps, EHR and FHIR integrations, patient engagement and audit trails for field teams that cannot rely on connectivity.',
    hero: {
      eyebrow: 'Healthcare solutions',
      title: 'Healthcare apps that work where care happens',
      lead: 'We build HIPAA-aware mobile and web products for clinics, field nurses and health systems — offline-first charting, encrypted storage, role-based access and FHIR-compatible integrations. Designed around real clinical workflows, not generic dashboards.',
    },
    challenges:
      'Fragmented patient data, offline field work, HIPAA compliance and manual reporting burden providers. Poor sync and security gaps risk care quality, and legacy systems make every integration expensive.',
    approach:
      'We design around clinical workflows first: offline-first sync with conflict resolution, role-based access with audit trails, encrypted storage and compliance reviews in every sprint. Integration adapters keep your existing lab and pharmacy systems intact.',
    tech: ['Flutter', 'Swift', 'Kotlin', 'React', 'Node.js', 'PostgreSQL', 'FHIR APIs', 'AWS'],
    offerings: [
      {
        title: 'Offline-first clinical apps',
        description:
          'Charting, assessments and field workflows that keep working with no signal. Local-first storage, background sync and conflict resolution designed and tested against real disconnect scenarios.',
        bullets: ['Sync reliability above 99%', 'Role-based access with audit logs', 'Training time cut with in-app guidance'],
      },
      {
        title: 'EHR & FHIR integrations',
        description:
          'FHIR-compatible APIs linking labs, pharmacies and legacy EMRs. We map data models carefully, build adapters and preserve existing integrations so a rollout never becomes a rewrite.',
        bullets: ['FHIR resource mapping and validation', 'Non-disruptive integration adapters', 'Automated referral and order workflows'],
      },
      {
        title: 'Patient engagement & telehealth',
        description:
          'Scheduling, reminders, secure messaging and video visits with privacy-minded defaults. Designed for low-bandwidth users and accessible on the devices patients already own.',
        bullets: ['Secure messaging and notifications', 'Accessible, low-bandwidth UX', 'Consent and retention controls'],
      },
    ],
    faqs: [
      {
        q: 'Can you sign a BAA and build HIPAA-compliant software?',
        a: 'Yes. We can sign a Business Associate Agreement and implement HIPAA-aware safeguards including encrypted storage and transit, access controls, audit trails and incident-ready procedures. Final compliance depends on your policies, hosting and operations too.',
      },
      {
        q: 'How does offline sync handle conflicts?',
        a: 'We define conflict rules per data type up front — last-write-wins is rarely acceptable for clinical data. Then we build idempotent sync, versioning and review queues where needed, and test with real field conditions before launch.',
      },
    ],
  },
  {
    slug: 'ecommerce',
    name: 'E-commerce',
    icon: ShoppingBag,
    tagline: 'Fast storefronts, real-time inventory & retention',
    description:
      'Headless commerce, PWAs, real-time inventory dashboards and checkout optimization for brands that cannot afford slow pages or overselling.',
    hero: {
      eyebrow: 'E-commerce solutions',
      title: 'Storefronts fast enough to convert',
      lead: 'We build high-performance PWAs, headless storefronts and real-time inventory tooling for merchants on Shopify, WooCommerce and custom stacks. Faster pages, reliable sync and analytics that tell you what to fix next.',
    },
    challenges:
      'Inventory mismatches, slow storefronts, cart abandonment and missing real-time insights hurt growth. Peak traffic often crashes legacy shops, and support tickets pile up while orders fail silently.',
    approach:
      'Performance budgets first, then resilient data. We build unified inventory pipelines, sub-second dashboards and automated alerts — and we optimize the mobile checkout path where most revenue is lost.',
    tech: ['Next.js', 'React', 'Node.js', 'Python', 'Shopify', 'WooCommerce', 'Stripe', 'PostgreSQL', 'Redis'],
    offerings: [
      {
        title: 'Headless storefronts & PWAs',
        description:
          'Installable, offline-capable storefronts with sub-second navigation, SEO-friendly rendering and checkout flows tuned for mobile conversion.',
        bullets: ['Core Web Vitals as a launch gate', 'Offline catalog and cached assets', 'A/B testable checkout components'],
      },
      {
        title: 'Real-time inventory & analytics',
        description:
          'Unified Shopify, WooCommerce and warehouse data with idempotent sync, low-stock alerts and anomaly detection. One dashboard for orders, inventory and retention.',
        bullets: ['99%+ sync reliability targets', 'Sub-second filtering and exports', 'Automated low-stock alerts'],
      },
      {
        title: 'Retention & lifecycle tooling',
        description:
          'Cohort analytics, win-back flows, subscription management and customer segmentation. We instrument events properly so CRM and marketing tools get clean data.',
        bullets: ['Event tracking and attribution', 'Subscription and coupon logic', 'Onboarding that reduces tickets'],
      },
    ],
    faqs: [
      {
        q: 'Do we have to replatform?',
        a: 'No. Many of our e-commerce projects are headless front ends or companion tools on top of Shopify or WooCommerce. We keep the systems your team already runs and replace only what is slowing you down.',
      },
      {
        q: 'How do you prevent overselling during peak traffic?',
        a: 'We use an idempotent inventory ledger, queue-based writes and reconciliation jobs against the source of truth. Load tests target peak events before launch, not the average Tuesday.',
      },
    ],
  },
  {
    slug: 'saas',
    name: 'SaaS',
    icon: Zap,
    tagline: 'Multi-tenant architecture, billing & analytics',
    description:
      'Multi-tenant SaaS platforms with permissions, subscription billing, onboarding and product analytics from day one — built to iterate fast.',
    hero: {
      eyebrow: 'SaaS solutions',
      title: 'SaaS products built to grow accounts, not debt',
      lead: 'We architect multi-tenant SaaS with usage-based billing, role-based permissions, onboarding flows and product analytics from day one. Clean foundations so feature flags, integrations and pricing changes do not turn into a rewrite.',
    },
    challenges:
      'Multi-tenant isolation, billing complexity, churn and analytics gaps slow SaaS scale. Feature flags and integrations become technical debt quickly, and onboarding friction kills activation.',
    approach:
      'We start with tenancy, permissions and billing — the parts that are expensive to change later. Then we instrument activation and retention events early, so product decisions are based on real usage instead of opinions.',
    tech: ['React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL', 'Stripe', 'Segment', 'Mixpanel', 'AWS'],
    offerings: [
      {
        title: 'Multi-tenant architecture',
        description:
          'Tenant isolation, role-based permissions, audit logs and provisioning from day one. Designed for self-serve signup, enterprise SSO and everything in between.',
        bullets: ['Role and permission modeling', 'Tenant provisioning and audit trails', 'API-first foundations'],
      },
      {
        title: 'Billing & subscriptions',
        description:
          'Stripe subscriptions, usage metering, plans, coupons, trials, dunning and proration. We model the pricing your business needs — and make changing it later possible.',
        bullets: ['Usage-based and seat-based plans', 'Trials, coupons and dunning flows', 'Clean invoices and revenue reporting'],
      },
      {
        title: 'Onboarding & product analytics',
        description:
          'Activation flows, empty states, checklists, in-app guidance and a real analytics taxonomy. We wire Segment or Mixpanel so you can see where users get stuck and why.',
        bullets: ['Activation funnel instrumentation', 'In-app onboarding and checklists', 'Retention and churn dashboards'],
      },
    ],
    faqs: [
      {
        q: 'Can you help us fix pricing and packaging?',
        a: 'Yes. We often pair product design with billing implementation: plan structure, usage units, upgrade triggers and trial logic. You get a pricing model that maps cleanly to Stripe and to your upgrade UX.',
      },
      {
        q: 'How do you handle enterprise requirements like SSO and audit logs?',
        a: 'We design for them early: SAML/OIDC SSO, SCIM provisioning, granular roles, audit logs and data export. Building these on top of a single-tenant assumption is much more expensive, so we model tenancy correctly at the start.',
      },
    ],
  },
]

export const solutionNavItems = solutions.map((solution) => ({
  label: solution.name,
  href: `/solutions/${solution.slug}`,
  description: solution.tagline,
  icon: solution.icon,
}))

export function getSolution(slug: string) {
  return solutions.find((solution) => solution.slug === slug)
}
