export type BlogSection = {
  heading: string
  paragraphs: string[]
  list?: string[]
}

export type BlogPost = {
  slug: string
  title: string
  category: string
  date: string
  readTime: string
  author: string
  authorRole: string
  excerpt: string
  sections: BlogSection[]
  takeaway: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'how-to-build-an-mvp-in-4-weeks',
    title: 'How to Build an MVP in 4 Weeks',
    category: 'MVP & Strategy',
    date: '2026-02-15',
    readTime: '8 min read',
    author: 'Quang Nguyen',
    authorRole: 'Founder & Tech Lead',
    excerpt:
      'A practical founder guide to validating an idea, cutting scope ruthlessly, prototyping first and launching a lean MVP in four weeks — without burning your budget.',
    sections: [
      {
        heading: 'Start with the one assumption that matters',
        paragraphs: [
          'An MVP is not a smaller version of your full product. It is the cheapest experiment that proves or disproves the riskiest assumption behind your business. Before planning features, write down the single behavior you need to see: a signup, a completed order, a nurse finishing a chart without paper, a founder upgrading to a paid plan.',
          'Define success before you build. A number and a date turn a vague idea into a testable hypothesis, and they give your build team a clear line for what is in and what is out.',
        ],
        list: [
          'The user: who exactly is this for, in one sentence.',
          'The problem: what painful job are they trying to finish today.',
          'The signal: one measurable behavior that proves the product works.',
        ],
      },
      {
        heading: 'Weeks 1–2: cut the scope in half, then half again',
        paragraphs: [
          'Most MVPs fail because the scope is a product roadmap wearing a disguise. Use a simple Must / Should / Could list and be brutal. Login, the core workflow, and one path to payment are usually Must. Notifications, settings pages, dark mode and every edge case are not.',
          'If a feature does not directly help you observe the success signal, move it out of the MVP. You can charge for the roadmap later — after real usage tells you which half of it anyone wants.',
        ],
        list: [
          'One core user journey, end to end.',
          'One platform for the first release.',
          'One payment or activation path.',
          'Everything else goes to a post-launch backlog.',
        ],
      },
      {
        heading: 'Week 2: prototype before you write production code',
        paragraphs: [
          'A clickable Figma prototype is the cheapest way to discover that a flow makes no sense. Put it in front of five target users, watch where they hesitate, and fix the flow before it becomes expensive engineering work. In our projects, this single step routinely saves one to two weeks of rework.',
          'Lock the prototype with your team, agree on acceptance criteria, and only then start the build. Developers should join the design reviews so nothing is lost in handoff.',
        ],
      },
      {
        heading: 'Weeks 3–4: build the smallest real product',
        paragraphs: [
          'Build in weekly slices with demoable progress. Use a stack you can hire for later, keep the code in your own repository from the first commit, and instrument analytics from day one — an MVP without event tracking teaches you nothing.',
          'Plan for launch as part of the build, not after it. Store review, domain setup, analytics, crash monitoring and the onboarding copy all take longer than founders expect.',
          'If you work with an external team, insist on fixed-price sprints, bi-weekly demos and full IP ownership. Those three things remove most of the risk from outsourcing.',
        ],
        list: [
          'Week 3: core workflow and data model working end to end.',
          'Week 4: payments, admin basics, analytics and launch prep.',
          'Launch: invite a small cohort, watch sessions, fix the top friction.',
        ],
      },
    ],
    takeaway:
      'Four weeks is realistic when the goal is learning, not perfection. Pick one assumption, ship one journey and measure real behavior — then let usage decide what version two becomes.',
  },
  {
    slug: 'react-vs-flutter-2026',
    title: 'React vs Flutter 2026: Which Should You Choose?',
    category: 'Mobile Development',
    date: '2026-02-02',
    readTime: '9 min read',
    author: 'Huy Do',
    authorRole: 'Senior Full-Stack Engineer',
    excerpt:
      'Performance, ecosystem, hiring and time to market — an honest comparison of React and Flutter for mobile and web products in 2026.',
    sections: [
      {
        heading: 'What changed in 2026',
        paragraphs: [
          'The old debate — web technology versus native rendering — has matured. React Native with the new architecture is dramatically faster than the versions many teams remember, and Flutter’s Impeller renderer delivers consistently smooth motion on both platforms. The gap in raw performance is now smaller than the gap in team fit.',
          'The real question is no longer “which is faster?” but “which lets your team ship the right product, to the right platforms, at the right cost?” That answer depends heavily on what else you are building.',
        ],
      },
      {
        heading: 'Performance and UX',
        paragraphs: [
          'For list-heavy business apps, dashboards and standard consumer flows, both frameworks are comfortably fast. Flutter gives you more control over pixels and animation, which shows in highly branded, custom-motion experiences. React Native feels closer to platform-native components, which users often notice in settings, navigation and text input.',
          'Neither option fixes a slow backend. If your app waits on a three-second API, the framework choice is not your bottleneck.',
        ],
        list: [
          'Choose Flutter for custom, design-heavy UI and consistent cross-platform visuals.',
          'Choose React Native for platform-native feel and deep reuse of web/TypeScript skills.',
          'Either way, profile on low-end Android devices — that is where real users are.',
        ],
      },
      {
        heading: 'Ecosystem and hiring',
        paragraphs: [
          'React has the larger talent pool and an enormous ecosystem for web, mobile and desktop. If your product already has a React web app, sharing components, types, validation and API clients is a meaningful advantage. Flutter’s ecosystem is smaller but unusually coherent — state management, tooling and UI libraries tend to fit together cleanly.',
          'Hiring is a practical constraint, not a minor detail. A stack your future team cannot maintain is technical debt disguised as speed.',
        ],
      },
      {
        heading: 'Time to market and our take',
        paragraphs: [
          'For a 4–6 week MVP aimed at both stores, Flutter and React Native both work well. We usually recommend React Native when the client has a web product or an existing TypeScript team, and Flutter when the product is visually distinctive and mobile-first.',
          'Do not choose a framework to save a week and inherit years of maintenance friction. Choose the one that matches your roadmap, your hiring plan and how much custom motion your brand actually needs.',
        ],
      },
    ],
    takeaway:
      'In 2026 both frameworks are production-grade. Decide on product fit and team fit: reuse for React, visual control for Flutter — and validate performance on the devices your users actually hold.',
  },
  {
    slug: 'hipaa-compliant-healthcare-apps',
    title: 'HIPAA-Compliant Healthcare Apps: Offline Sync Done Right',
    category: 'Healthcare',
    date: '2026-01-18',
    readTime: '8 min read',
    author: 'Emma Rodriguez',
    authorRole: 'Healthcare Product Lead',
    excerpt:
      'How to design HIPAA-aware mobile apps with reliable offline sync, encrypted storage, audit logging and clinical workflows that field teams trust.',
    sections: [
      {
        heading: 'HIPAA is architecture, not a checklist',
        paragraphs: [
          'Compliance is often treated as paperwork added at the end. In practice, the decisions that matter most are architectural: where patient data lives, who can read it, how access is logged, and what happens when a device is lost or a sync fails.',
          'A HIPAA program also requires administrative and physical safeguards, policies and a Business Associate Agreement with vendors who touch protected health information. Software can support those controls — it cannot replace them.',
        ],
      },
      {
        heading: 'Offline-first without losing control',
        paragraphs: [
          'Field nurses and rural clinics cannot depend on connectivity, so offline access is non-negotiable. The mistake is treating offline as a cache. Clinical data needs a proper local store with encryption at rest, scoped access and a sync model that survives days offline.',
          'Define conflict rules per data type. Last-write-wins is rarely acceptable for notes or medication changes. Versioning, review queues and clear conflict UX protect both patients and clinicians.',
        ],
        list: [
          'Encrypted local database, keys stored in the platform keystore.',
          'Idempotent sync with retry, backoff and conflict detection.',
          'Clear sync status in the UI — clinicians must know what is pending.',
        ],
      },
      {
        heading: 'Access control, audit logs and encryption',
        paragraphs: [
          'Use role-based access with least privilege, require re-authentication for sensitive actions, and log reads and writes — not just edits. Audit trails should be immutable enough for review and exportable for compliance teams.',
          'Encrypt data in transit with modern TLS and at rest with AES-256. Rotate keys, keep secrets out of code and pin certificates where appropriate. Test recovery, not just backup.',
        ],
      },
      {
        heading: 'Integrations and shipping in 10 weeks',
        paragraphs: [
          'Most healthcare products must coexist with an EMR, lab or pharmacy system. FHIR-compatible APIs and adapter layers let you integrate without rewriting the hospital’s world — or yours. Map the data model carefully and keep vendor-specific logic isolated.',
          'A realistic schedule for an offline-first clinical MVP is around 10 weeks: discovery and workflow shadowing, prototype validation with clinicians, focused sprints, then a security review, device testing and a staged rollout. Rushing compliance is the most expensive shortcut in healthcare.',
        ],
      },
    ],
    takeaway:
      'Reliable clinical software starts with offline-first data design, strong access controls and honest audit logging. Get those right early — retrofitting compliance into a finished app is where budgets go to die.',
  },
  {
    slug: 'ecommerce-pwa-guide',
    title: 'E-commerce PWA Guide: Speed, Inventory & Conversion',
    category: 'E-commerce',
    date: '2026-01-05',
    readTime: '7 min read',
    author: 'Linh Tran',
    authorRole: 'Product Designer',
    excerpt:
      'Build a fast e-commerce PWA with offline catalog, real-time inventory and a mobile checkout that converts — without replatforming your store.',
    sections: [
      {
        heading: 'Why PWAs win on mobile',
        paragraphs: [
          'Most e-commerce traffic is mobile, and most mobile sessions are impatient. A progressive web app combines fast first loads, installability and offline resilience without the friction of an app store download. For merchants, that means lower acquisition cost and a checkout that works on the device customers already have.',
          'The win is not the technology label — it is the performance discipline a PWA forces on the team: route-level code splitting, image budgets, cached assets and a measurable Core Web Vitals target.',
        ],
      },
      {
        heading: 'Real-time inventory without overselling',
        paragraphs: [
          'The fastest storefront loses trust when it sells something it does not have. Build an idempotent inventory ledger, queue writes instead of writing directly from the UI, and reconcile against the source of truth on a schedule.',
          'Low-stock alerts and anomaly detection catch problems before customers do. During peak events, load test against realistic bursts — not average traffic.',
        ],
        list: [
          'One inventory ledger, multiple channel adapters.',
          'Queued writes with retries and dead-letter monitoring.',
          'Pre-launch load tests at expected peak volume.',
        ],
      },
      {
        heading: 'A speed budget that protects revenue',
        paragraphs: [
          'Set a performance budget before development and treat it as a launch gate. On mid-range mobile, aim for a fast first contentful paint, minimal layout shift and a checkout interaction that responds instantly. Every third-party script needs an owner and a reason.',
          'Use server rendering or static generation for category and product pages where SEO matters, and hydrate only what is interactive. Optimize images per viewport and defer anything below the fold.',
        ],
      },
      {
        heading: 'Push, offline and checkout',
        paragraphs: [
          'Offline should degrade gracefully: cached catalog, saved cart and a clear message when live inventory cannot be confirmed. Push notifications are powerful but earn their place — abandoned cart reminders, restock alerts and delivery updates, not daily noise.',
          'A realistic build for a headless PWA on top of Shopify or WooCommerce is 6–10 weeks. Keep the commerce backend your team knows and replace the parts that slow customers down.',
        ],
      },
    ],
    takeaway:
      'A fast storefront is an inventory problem and a performance problem before it is a technology choice. Instrument the data, set a speed budget and validate under peak load.',
  },
  {
    slug: 'desktop-app-electron-vs-tauri',
    title: 'Desktop App: Electron vs Tauri in 2026',
    category: 'Desktop Apps',
    date: '2025-12-20',
    readTime: '7 min read',
    author: 'Minh Pham',
    authorRole: 'Mobile & Desktop Lead',
    excerpt:
      'Electron and Tauri compared on performance, bundle size, security and ecosystem — plus when each one is the right call for your desktop product.',
    sections: [
      {
        heading: 'Bundle size and memory',
        paragraphs: [
          'Electron ships a Chromium runtime, which makes installers large and idle memory higher. In exchange you get a browser your app controls exactly. Tauri uses the operating system webview, producing dramatically smaller installers and lower memory use.',
          'The trade-off is consistency. A shared system webview can behave differently across OS versions, so testing and minimum-version policy matter more with Tauri. For business tools, that is usually a manageable cost.',
        ],
      },
      {
        heading: 'Security model',
        paragraphs: [
          'A desktop app has more power than a website, which means more ways to get hurt. Electron requires careful IPC boundaries, context isolation and a strict content security policy. Tauri’s allowlist-based command model restricts native access by default, which is a better starting posture.',
          'Neither framework removes the need for secure update signing, dependency scanning and least-privilege design. The security work is yours in both cases — Tauri just starts with a smaller attack surface.',
        ],
        list: [
          'Sign installers and verify updates cryptographically.',
          'Keep native capabilities off by default and enable per feature.',
          'Isolate any third-party web content from privileged APIs.',
        ],
      },
      {
        heading: 'Ecosystem and native integrations',
        paragraphs: [
          'Electron’s ecosystem is mature: printers, scanners, serial ports, deep OS hooks and an enormous set of examples. If your app depends on unusual hardware or a large existing Node.js codebase, Electron is often the pragmatic choice.',
          'Tauri’s plugin ecosystem is smaller but growing, and Rust gives you excellent control over performance-critical native work. For file-heavy tools, tray apps and offline data tools, it is a strong fit.',
        ],
      },
      {
        heading: 'When each one wins',
        paragraphs: [
          'Choose Electron for enterprise desktop tools with complex native integrations, large web codebases or teams already fluent in Node.js. Choose Tauri when installer size, memory footprint and a hardened security posture are priorities — and your integrations are standard.',
          'For an offline-first product, the framework is the small decision. Sync design, conflict handling, update strategy and code signing determine whether users trust the app.',
        ],
      },
    ],
    takeaway:
      'Electron wins on ecosystem and predictability; Tauri wins on footprint and security defaults. Match the framework to your integrations and update strategy, then invest in offline sync.',
  },
  {
    slug: 'saas-pricing-models',
    title: 'SaaS Pricing Models That Scale: Freemium, Tiered & Usage-Based',
    category: 'SaaS',
    date: '2025-12-08',
    readTime: '8 min read',
    author: 'Sarah Mitchell',
    authorRole: 'SaaS Product Advisor',
    excerpt:
      'How to choose and implement a SaaS pricing model — freemium versus tiered, usage-based billing, upgrade UX and the infrastructure that keeps it honest.',
    sections: [
      {
        heading: 'Freemium versus tiered: pick your growth engine',
        paragraphs: [
          'Freemium works when free users naturally create value — collaboration invites, public sharing, marketplace supply. It fails when free users are expensive to serve and never hit a natural limit. Tiered pricing works when customers self-identify by size or feature needs, and it is easier to operate.',
          'A useful test: would a free user be a net-positive marketing channel, or a subsidy? If you cannot answer with data, start with a trial and a small number of paid tiers.',
        ],
      },
      {
        heading: 'Usage-based pricing that customers trust',
        paragraphs: [
          'Usage-based pricing aligns cost with value, but only if customers can predict their bill. Show usage in real time, warn before limits, offer caps and make invoices explain every line. Surprise bills are the fastest way to lose a customer who was happy last month.',
          'Metering must happen close to the source of truth. If two systems disagree about usage, your support team pays the price every billing cycle.',
        ],
        list: [
          'One metering pipeline with idempotent events.',
          'Real-time usage display and threshold alerts.',
          'Proration, coupons and dunning handled automatically.',
        ],
      },
      {
        heading: 'Upgrade UX is part of the pricing model',
        paragraphs: [
          'A pricing page is not a checkout flow. The upgrade path should appear exactly where a customer feels a limit — in the product, at the moment of friction. Clear feature gates, honest limits and a one-click upgrade convert far better than a modal that interrupts work.',
          'Instrument the funnel: limit hit, upgrade viewed, checkout started, paid. Without those events you are guessing which plan structure actually works.',
        ],
      },
      {
        heading: 'Build billing in weeks, not quarters',
        paragraphs: [
          'Use Stripe Billing for subscriptions, trials, coupons, proration and dunning, and add a thin internal layer for entitlements and usage. Model plans as data, not hard-coded conditions — you will change pricing more often than you expect.',
          'A focused build of billing, entitlements, usage metering, analytics and upgrade flows typically takes 6–8 weeks. That investment pays back the first time you change a plan without shipping new code.',
        ],
      },
    ],
    takeaway:
      'Choose the model that matches how customers get value, meter usage at the source and instrument the upgrade funnel. Pricing is a product surface, not a spreadsheet.',
  },
]

export const blogCategories = Array.from(new Set(blogPosts.map((post) => post.category)))

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug)
}

export function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
