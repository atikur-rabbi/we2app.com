import { Globe2, Monitor, PenTool, Smartphone, type LucideIcon } from 'lucide-react'

export type ServiceOffering = {
  title: string
  description: string
  tech: string[]
  timeline: string
}

export type Service = {
  slug: string
  name: string
  shortName: string
  icon: LucideIcon
  tagline: string
  description: string
  hero: {
    eyebrow: string
    title: string
    lead: string
  }
  tech: string[]
  bullets: string[]
  offerings: ServiceOffering[]
  faqs: { q: string; a: string }[]
}

export const services: Service[] = [
  {
    slug: 'mobile',
    name: 'Mobile App Development',
    shortName: 'Mobile Apps',
    icon: Smartphone,
    tagline: 'Native & cross-platform apps for iOS and Android',
    description:
      'Swift, Kotlin, Flutter and React Native. From a 4–6 week MVP to App Store and Google Play launch — secure, scalable and owned by you.',
    hero: {
      eyebrow: 'Mobile development',
      title: 'Mobile apps users keep coming back to',
      lead: 'Our senior mobile team ships native iOS and Android apps — and cross-platform products that feel native. Strategy, design, offline sync, push, store submission and analytics included. You see working builds every two weeks and own 100% of the code.',
    },
    tech: ['Swift', 'Kotlin', 'Flutter', 'React Native'],
    bullets: ['MVP in 4–6 weeks', 'App Store & Play Store submission', 'Offline-first & push notifications'],
    offerings: [
      {
        title: 'Native iOS — Swift & SwiftUI',
        description:
          'Fluid, App Store-ready iOS apps built with Swift and SwiftUI. We handle Xcode architecture, offline-first data, in-app purchases, TestFlight builds and review compliance. Every sprint delivers an installable build so you can test on real devices.',
        tech: ['Swift', 'SwiftUI', 'UIKit', 'Combine', 'Core Data', 'TestFlight'],
        timeline: '4–6 weeks MVP → 8–12 weeks polished launch',
      },
      {
        title: 'Native Android — Kotlin & Jetpack',
        description:
          'Fast, secure Android apps with Jetpack Compose, Coroutines, Room and MVVM. We wire up push notifications, in-app billing, deep analytics and staged Play Store rollouts — with signed release builds from the first sprint.',
        tech: ['Kotlin', 'Jetpack Compose', 'Coroutines', 'Room', 'MVVM', 'Play Store'],
        timeline: '4–6 weeks MVP → 8–12 weeks production rollout',
      },
      {
        title: 'Cross-platform — Flutter & React Native',
        description:
          'One codebase, both stores. Ideal for MVPs and scaling startups that need speed without sacrificing feel. We cover native modules, offline storage, push, analytics and full store submissions — with clean, documented code you own.',
        tech: ['Flutter', 'Dart', 'React Native', 'Expo', 'Firebase'],
        timeline: '4–6 weeks MVP for both platforms → 8–12 weeks launch',
      },
    ],
    faqs: [
      {
        q: 'How long does it take to build a mobile app?',
        a: 'Most iOS, Android, Flutter or React Native MVPs launch in 4–6 weeks including store submission. Full-featured apps typically take 8–12 weeks with bi-weekly demos and TestFlight or APK builds. You get a fixed timeline and price after a free 30-minute discovery call.',
      },
      {
        q: 'Do you handle App Store submission and post-launch support?',
        a: 'Yes. We handle store guidelines, screenshots, TestFlight, review responses, in-app purchases and launch. Every project includes a 90-day bug-free warranty, analytics and crash monitoring setup, plus an optional care plan after launch.',
      },
      {
        q: 'Should we go native or cross-platform?',
        a: 'If you need deep hardware integration or a flagship iOS feel, native Swift or Kotlin wins. If you need to validate quickly and ship to both stores on a budget, Flutter or React Native is usually the right call. We recommend a stack in your free discovery call — based on your roadmap, not ours.',
      },
    ],
  },
  {
    slug: 'web',
    name: 'Web Application Development',
    shortName: 'Web Apps',
    icon: Globe2,
    tagline: 'Fast, scalable web apps, dashboards & SaaS',
    description:
      'React, Next.js, Node.js and Python. Progressive web apps, admin dashboards, marketplaces and SaaS platforms that scale with your users.',
    hero: {
      eyebrow: 'Web development',
      title: 'Web products that load fast and scale calmly',
      lead: 'We build SaaS platforms, dashboards, PWAs and marketplaces with React, Next.js, Node.js and Python. Performance budgets, SEO, secure APIs and cloud infrastructure are part of the plan from sprint one — not a cleanup project later.',
    },
    tech: ['React', 'Next.js', 'Node.js', 'Python'],
    bullets: ['Dashboard & SaaS architecture', 'Real-time & PWA support', 'API & cloud scaling'],
    offerings: [
      {
        title: 'SaaS platforms & dashboards',
        description:
          'Multi-tenant architecture, authentication, role-based permissions, billing, analytics and admin tooling. We design the data model and permissions first, then ship working slices every two weeks with staging access for your team.',
        tech: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis'],
        timeline: '6–8 weeks MVP → 10–16 weeks full platform',
      },
      {
        title: 'PWAs & conversion-focused storefronts',
        description:
          'Installable, offline-capable progressive web apps with sub-second navigation, SEO-friendly rendering and checkout that does not get in the way. Ideal for e-commerce, field tools and products that live on mobile browsers.',
        tech: ['Next.js', 'PWA', 'TypeScript', 'Stripe', 'Vercel', 'AWS'],
        timeline: '6–10 weeks from prototype to production',
      },
      {
        title: 'APIs & cloud infrastructure',
        description:
          'Secure APIs, background jobs, webhooks and CI/CD pipelines built to handle growth. We add observability, rate limiting, caching and infrastructure-as-code so your team can deploy without fear.',
        tech: ['Node.js', 'Python', 'PostgreSQL', 'Docker', 'AWS', 'GCP'],
        timeline: 'Parallel to product sprints or as a focused engagement',
      },
    ],
    faqs: [
      {
        q: 'How much does a web app cost and how long does it take?',
        a: 'After a free 30-minute discovery call we send a fixed-price proposal within 24 hours with milestones and timeline. Typical MVPs take 6–8 weeks. Pricing is sprint-based: you approve each two-week sprint before the next begins, and you can cancel anytime.',
      },
      {
        q: 'Can you take over an existing codebase?',
        a: 'Yes. We start with a short technical audit, document risks and quick wins, then propose a stabilization sprint. You keep ownership throughout — we work in your repository and follow your conventions where they make sense.',
      },
      {
        q: 'Do you optimize for SEO and Core Web Vitals?',
        a: 'Yes. Server-side rendering where it matters, image and font optimization, performance budgets and structured data are part of the build. We report Core Web Vitals before launch so you know what you are shipping.',
      },
    ],
  },
  {
    slug: 'desktop',
    name: 'Desktop App Development',
    shortName: 'Desktop Apps',
    icon: Monitor,
    tagline: 'Offline-first desktop apps for Windows, macOS & Linux',
    description:
      'Electron, Tauri and .NET. High-performance tools for teams that need to work anywhere — with auto-updates, licensing and native OS integration.',
    hero: {
      eyebrow: 'Desktop development',
      title: 'Desktop software that works when the network does not',
      lead: 'For inventory managers, clinical tools, data-heavy workflows and products that need more than a browser tab. We build cross-platform desktop apps with Electron, Tauri and .NET — offline-first, fast to open and easy to update.',
    },
    tech: ['Electron', 'Tauri', '.NET'],
    bullets: ['Offline-first & sync', 'Windows, macOS & Linux', 'Auto-updates & licensing'],
    offerings: [
      {
        title: 'Electron applications',
        description:
          'Mature, fast to market and deeply compatible. We build Electron apps with secure IPC boundaries, code signing, auto-updates and native integrations — and we keep bundle size and memory honest with a performance budget.',
        tech: ['Electron', 'React', 'TypeScript', 'Node.js', 'SQLite'],
        timeline: '8–12 weeks for a production-ready app',
      },
      {
        title: 'Tauri applications',
        description:
          'Small installers, low memory and a hardened security model. Tauri is our choice when offline-first performance and a lean footprint matter more than reusing a large web ecosystem.',
        tech: ['Tauri', 'Rust', 'React', 'SQLite'],
        timeline: '8–12 weeks, often with a smaller installer than Electron',
      },
      {
        title: 'Windows tools & .NET modernization',
        description:
          'Line-of-business tools, device integrations and legacy upgrades. We modernize WinForms and WPF apps incrementally — keeping the workflows your team depends on while adding a maintainable UI and modern data layer.',
        tech: ['.NET', 'C#', 'WPF', 'WinUI', 'SQL Server'],
        timeline: 'Scoped per module or as a phased rewrite',
      },
    ],
    faqs: [
      {
        q: 'Electron or Tauri — which should we choose?',
        a: 'Electron has the largest ecosystem and is fastest to build if your team already knows web tooling. Tauri produces much smaller installers and uses less memory, with stronger security defaults. We recommend one after reviewing your integrations, performance targets and update strategy.',
      },
      {
        q: 'Can the app work fully offline and sync later?',
        a: 'Yes. Offline-first is our default for desktop. We design local storage, conflict resolution and background sync explicitly, then test against real disconnect scenarios — not just airplane mode in a demo.',
      },
      {
        q: 'Do you handle code signing and auto-updates?',
        a: 'Yes. We set up signing certificates for Windows and macOS, notarization where required, and an update channel with staged rollouts. Your team gets a repeatable release process and documentation.',
      },
    ],
  },
  {
    slug: 'design',
    name: 'UI/UX Design & Consulting',
    shortName: 'UI/UX Design',
    icon: PenTool,
    tagline: 'Research, prototypes & design systems that ship',
    description:
      'User research, journey mapping, clickable prototypes and design systems in Figma. Validate before you build — and hand developers a design they can actually implement.',
    hero: {
      eyebrow: 'Product design',
      title: 'Design that de-risks the build before it starts',
      lead: 'We turn fuzzy ideas into testable prototypes and build-ready design systems. User research, flows, wireframes, high-fidelity UI and handoff — all in Figma, all async-friendly, and all validated with real users before engineering commits.',
    },
    tech: ['Figma', 'Design Systems', 'Prototyping', 'Branding'],
    bullets: ['User research & testing', 'Design system & Figma handoff', 'Clickable prototype in days'],
    offerings: [
      {
        title: 'Product discovery & UX research',
        description:
          'Stakeholder interviews, competitor teardowns, user journey mapping and usability tests. We find the riskiest assumptions early and turn them into decisions your team can act on — before a line of production code is written.',
        tech: ['Figma', 'Maze', 'Notion', 'Loom'],
        timeline: '1–2 weeks',
      },
      {
        title: 'Clickable prototypes',
        description:
          'High-fidelity, testable prototypes that feel like the real product. We run quick validation sessions with 3–5 target users, iterate on the flows and lock scope with your approval so development has no guesswork.',
        tech: ['Figma', 'FigJam', 'Design Tokens'],
        timeline: '5–10 business days',
      },
      {
        title: 'Design systems & brand identity',
        description:
          'Reusable components, tokens, typography, iconography and documentation that keep every screen consistent as you scale. We deliver a Figma library plus implementation notes developers actually use.',
        tech: ['Figma', 'Storybook', 'Design Tokens', 'Brand Guidelines'],
        timeline: '2–4 weeks alongside product design',
      },
    ],
    faqs: [
      {
        q: 'Can we start with design only and build later?',
        a: 'Absolutely. Many clients start with a 1–2 week design sprint to validate scope and budget, then continue into development with the same team. Your Figma file and design system are yours to keep either way.',
      },
      {
        q: 'Do you test designs with real users?',
        a: 'Yes. We recruit 3–5 target users per round, run moderated or unmoderated tests and report findings with prioritized fixes. It is the cheapest way to avoid rebuilding the wrong flow.',
      },
      {
        q: 'How does design handoff work?',
        a: 'Developers join design reviews from day one. We deliver a Figma library with components, states, edge cases, spacing and tokens, plus a written spec where needed. No screens get thrown over the wall.',
      },
    ],
  },
]

export const serviceNavItems = services.map((service) => ({
  label: service.shortName,
  href: `/services/${service.slug}`,
  description: service.tagline,
  icon: service.icon,
}))

export function getService(slug: string) {
  return services.find((service) => service.slug === slug)
}
