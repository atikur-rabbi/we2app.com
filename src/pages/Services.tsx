import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import ServiceGrid from '../components/ServiceGrid'
import GuaranteesGrid from '../components/GuaranteesGrid'
import FaqList from '../components/FaqList'
import CtaSection from '../components/CtaSection'
import { whyUs } from '../data/site'
import { services } from '../data/services'

const serviceFaqs = [
  {
    q: 'What app development services does we2app offer?',
    a: 'We cover mobile (Swift, Kotlin, Flutter, React Native), web (React, Next.js, Node.js, Python), desktop (Electron, Tauri, .NET) and UI/UX design. From a 4–6 week MVP to full SaaS platforms, we handle strategy, design, development, store submission and post-launch support.',
  },
  {
    q: 'How much does an app cost and how long does it take?',
    a: 'After a free 30-minute discovery call we send a fixed-price proposal within 24 hours with milestones and timeline. Typical MVP: mobile 4–6 weeks, web 6–8 weeks. Pricing is sprint-based — you approve each two-week sprint before the next.',
  },
  {
    q: 'Why choose we2app over other agencies?',
    a: 'Senior-only remote team, 120+ products shipped, 4.9/5 on Clutch, 98% on-time delivery and a 90-day warranty. No juniors and no lock-in — code lives in your GitHub from day one, with async Slack and Notion collaboration overlapping CET and PST.',
  },
  {
    q: 'Can you combine platforms in one product?',
    a: 'Yes. A large share of our projects ship web plus mobile, or desktop plus a web admin. We design one coherent design system and share APIs, types and validation logic where it makes sense, so you pay for one product — not two disconnected builds.',
  },
]

export default function Services() {
  return (
    <>
      <SEO
        title="App Development Services — Mobile, Web, Desktop & UI/UX | we2app"
        description="Senior app development services: mobile (Swift, Kotlin, Flutter), web (React, Next.js), desktop (Electron, Tauri) and UI/UX design. Fixed-price sprints, 120+ products shipped."
        path="/services"
      />
      <PageHero
        eyebrow="App development services"
        title={
          <>
            From idea to App Store — <span className="highlight">one senior team</span>
          </>
        }
        lead="We design and build high-performance mobile, web and desktop products. Strategy, design, engineering, store submission and post-launch support — with fixed-price sprints and code you own 100%."
        crumbs={[{ label: 'Services' }]}
        checklist={[
          'Native and cross-platform mobile development',
          'Web apps, dashboards, PWAs and SaaS platforms',
          'Offline-first desktop apps for Windows, macOS and Linux',
          'Research, prototypes and design systems that ship',
        ]}
        meta={['NDA protected', '90-day warranty', 'Code you own 100%']}
      />

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="What we build"
            title="End-to-end services for every platform"
            lead="Choose one track or combine them — the same senior team, the same fixed-price, async process."
          />
          <ServiceGrid detailed />
          <div className="platform-links" data-reveal>
            {services.map((service) => (
              <Link key={service.slug} to={`/services/${service.slug}`} className="platform-chip">
                <service.icon size={15} aria-hidden="true" /> {service.shortName}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="Why we2app"
            title="Senior, remote and accountable"
            lead="From discovery to App Store and beyond — here is what you can expect."
            variant="plain"
          />
          <div className="why-grid">
            {whyUs.map((item) => (
              <article className="why-card" key={item.title} data-reveal>
                <span className="why-icon">
                  <item.icon size={20} aria-hidden="true" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Trust & transparency"
            title="Every project ships with these guarantees"
            lead="No juniors, no hidden fees and no lock-in. These protections are part of every engagement."
          />
          <GuaranteesGrid />
        </div>
      </section>

      <section className="section section-soft">
        <div className="container container-narrow">
          <SectionHeader eyebrow="FAQ" title="App development services — answered" />
          <FaqList items={serviceFaqs} />
          <div className="section-cta" data-reveal>
            <Link to="/pricing" className="btn btn-secondary">
              See pricing <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn-primary">
              Get a free estimate <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
