import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import SolutionGrid from '../components/SolutionGrid'
import GuaranteesGrid from '../components/GuaranteesGrid'
import ImpactGrid from '../components/ImpactGrid'
import FaqList from '../components/FaqList'
import CtaSection from '../components/CtaSection'
import StatsBand from '../components/StatsBand'
import { generalFaqs, impactFootnote } from '../data/site'

export default function Solutions() {
  return (
    <>
      <SEO
        title="Solutions — Fintech, Healthcare, E-commerce & SaaS Apps | we2app"
        description="Secure, scalable apps tailored to regulated and high-growth industries: fintech, healthcare, e-commerce and SaaS. 120+ products, 500k+ active users."
        path="/solutions"
      />
      <PageHero
        eyebrow="Solutions for regulated & high-growth industries"
        title={
          <>
            Solutions tailored to <span className="highlight">your industry</span>
          </>
        }
        lead="Every industry has distinct workflows, compliance needs and growth pressures. We tailor secure, scalable apps for fintech, healthcare, e-commerce and SaaS — drawing on 120+ shipped products and 500k+ active users."
        crumbs={[{ label: 'Solutions' }]}
        checklist={[
          'Fintech: KYC, ledgers, payments and trading platforms',
          'Healthcare: HIPAA-aware apps with offline-first sync',
          'E-commerce: fast PWAs, real-time inventory and retention',
          'SaaS: multi-tenant architecture, billing and analytics',
        ]}
        meta={['NDA protected', '90-day warranty', 'Code you own 100%']}
      />

      <StatsBand />
      <LogoStripWrapper />

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Industry solutions"
            title="Pick your vertical — we have shipped it before"
            lead="Each solution is tailored to real challenges, with proven architecture and a stack that scales."
          />
          <SolutionGrid />
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="Trust & transparency"
            title="Zero-risk collaboration"
            lead="NDA protection, fixed-price sprints, full documentation and handover on every engagement."
            variant="plain"
          />
          <GuaranteesGrid />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Real outcomes"
            title="Impact by the numbers"
            lead="Aggregated results from 120+ launches across our four verticals."
          />
          <ImpactGrid />
          <p className="footnote" data-reveal>
            {impactFootnote}
          </p>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container container-narrow">
          <SectionHeader eyebrow="Common questions" title="What founders ask before signing" />
          <FaqList items={generalFaqs} />
          <div className="section-cta" data-reveal>
            <Link to="/work" className="btn btn-secondary">
              See our work <ArrowRight size={15} aria-hidden="true" />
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

function LogoStripWrapper() {
  const logos = [
    { name: 'meridian', vertical: 'fintech' },
    { name: 'peakflow', vertical: 'logistics' },
    { name: 'zenth', vertical: 'healthtech' },
    { name: 'axiom', vertical: 'SaaS' },
    { name: 'lumen', vertical: 'e-commerce' },
  ]
  return (
    <section className="logo-strip">
      <div className="container">
        <p data-reveal>Trusted by teams at — and used daily by 500k+ end users</p>
        <div className="logo-row" data-reveal>
          {logos.map((logo) => (
            <span className="logo-chip" key={logo.name}>
              {logo.name} <small>• {logo.vertical}</small>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
