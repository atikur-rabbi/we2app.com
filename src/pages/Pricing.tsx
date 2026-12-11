import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Check } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import FaqList from '../components/FaqList'
import CtaSection from '../components/CtaSection'
import { pricingFaqs, pricingGuarantees, pricingTiers } from '../data/pricing'

export default function Pricing() {
  return (
    <>
      <SEO
        title="Pricing — Fixed-Price Sprints from $8k | we2app"
        description="Transparent app development pricing. MVP from $8k in 4 weeks, fixed-price sprints with weekly caps, 90-day warranty and full code ownership. Cancel anytime."
        path="/pricing"
      />
      <PageHero
        eyebrow="Fixed price • Weekly caps • Cancel anytime"
        title={
          <>
            Simple, transparent pricing — <span className="highlight">pay per sprint</span>
          </>
        }
        lead="Stop guessing what your app will cost. Every project runs on fixed-price sprints with weekly caps, so you always know what you pay. Start with an MVP from $8k in four weeks, get a 90-day warranty and keep full code ownership."
        crumbs={[{ label: 'Pricing' }]}
        checklist={[
          'MVP from $8k / 4 weeks',
          'NDA protected • 100% IP ownership',
          '90-day warranty • 120+ products shipped',
        ]}
        meta={['No hourly billing', 'No lock-in', 'Cancel anytime']}
      />

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Choose your sprint"
            title="Scale when you are ready"
            lead="All plans include weekly caps, bi-weekly demos, Slack and Notion access, and a senior-only team. No hourly billing, no lock-in."
          />
          <div className="pricing-grid">
            {pricingTiers.map((tier) => (
              <article
                className={`price-card${tier.popular ? ' featured' : ''}`}
                key={tier.name}
                data-reveal
              >
                {tier.popular ? <span className="popular-badge">Most popular</span> : null}
                <h3>{tier.name}</h3>
                <p className="price-tagline">{tier.tagline}</p>
                <div className="price-row">
                  <strong>{tier.price}</strong>
                  <span>{tier.billing}</span>
                </div>
                <span className="price-timeline">{tier.timeline}</span>
                <ul className="price-list">
                  {tier.features.map((feature) => (
                    <li key={feature}>
                      <Check size={14} aria-hidden="true" /> {feature}
                    </li>
                  ))}
                </ul>
                <div className="price-best">
                  <span>Best for</span>
                  <p>{tier.bestFor}</p>
                </div>
                <Link to="/contact" className={`btn ${tier.popular ? 'btn-primary' : 'btn-secondary'} btn-block`}>
                  {tier.cta} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <p className="footnote" data-reveal>
            All prices are fixed-price per sprint with weekly caps — no hourly surprises. A 90-day
            warranty is included on every tier.
          </p>
          <div className="pricing-guarantees" data-reveal>
            {pricingGuarantees.map((item) => (
              <span key={item}>
                <BadgeCheck size={15} aria-hidden="true" /> {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container container-narrow">
          <SectionHeader
            eyebrow="Pricing FAQ"
            title="Questions about pricing"
            lead="Straight answers on cost, payment, warranty and ownership — the four things founders ask most."
            variant="plain"
          />
          <FaqList items={pricingFaqs} />
          <div className="section-cta" data-reveal>
            <Link to="/process" className="btn btn-secondary">
              See how sprints run <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/work" className="btn btn-secondary">
              See results <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaSection title="Get your fixed-price estimate in 24 hours" />
    </>
  )
}
