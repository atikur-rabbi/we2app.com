import { Link } from 'react-router-dom'
import { ArrowRight, Download, Mail, ShieldCheck } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import CtaSection from '../components/CtaSection'
import { company, ndaCovered } from '../data/site'

const steps = [
  {
    number: '01',
    title: 'Email us',
    text: 'Tell us you need an NDA at team@we2app.com — your name and company are enough.',
  },
  {
    number: '02',
    title: 'Get it signed',
    text: 'Receive our mutual NDA or send yours. We countersign within 24 hours.',
  },
  {
    number: '03',
    title: 'Share freely',
    text: 'Talk through your idea with complete confidence, fully protected from day one.',
  },
]

export default function Nda() {
  return (
    <>
      <SEO
        title="NDA Template — Free Mutual NDA for Your Idea | we2app"
        description="Share your idea with confidence. Free, lawyer-reviewed mutual NDA. 120+ NDAs signed since 2019. Request a countersigned copy within 24 hours."
        path="/nda"
      />
      <PageHero
        eyebrow="120+ NDAs signed • NDA-first since 2019"
        title={
          <>
            Free mutual NDA — <span className="highlight">your idea stays yours</span>
          </>
        }
        lead="Share your vision with complete confidence. Our free mutual NDA protects every founder before any disclosure, ensuring your intellectual property stays yours. Download our lawyer-reviewed template or request our countersigned copy today."
        crumbs={[{ label: 'NDA template' }]}
        checklist={['Mutual & lawyer-reviewed', 'IP protection guaranteed', 'Countersigned within 24h']}
        meta={['NDA-first since 2019', 'All team members covered', 'No reuse of your idea']}
      />

      <section className="section">
        <div className="container nda-grid">
          <div data-reveal>
            <span className="eyebrow">Why we sign first</span>
            <h2>Trust comes before the conversation</h2>
            <p>
              We sign before you reveal any sensitive details about your startup vision or roadmap.
              Unlike firms that delay protection, we execute a mutual NDA upfront, guaranteeing
              confidentiality from the very first conversation. That removes risk, encourages open
              collaboration and proves we value your idea as much as you do.
            </p>
            <div className="nda-actions">
              <a href={`mailto:${company.email}?subject=NDA%20request%20—%20countersigned%20copy`} className="btn btn-primary">
                <Mail size={15} aria-hidden="true" /> Request a signed NDA
              </a>
              <a href={`mailto:${company.email}?subject=NDA%20template%20request`} className="btn btn-secondary">
                <Download size={15} aria-hidden="true" /> Get the template by email
              </a>
            </div>
            <p className="small-copy">
              Prefer a form? <Link to="/contact">Contact us</Link> or learn more about our{' '}
              <Link to="/privacy">privacy</Link> and <Link to="/security">security</Link> practices.
            </p>
          </div>
          <div className="nda-covered">
            {ndaCovered.map((item) => (
              <article className="nda-card" key={item.title} data-reveal>
                <ShieldCheck size={18} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="How to get it"
            title="Signed in three simple steps"
            lead="No legal friction, no delay."
            variant="plain"
          />
          <div className="step-cards">
            {steps.map((step) => (
              <article className="step-card" key={step.number} data-reveal>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <p className="footnote" data-reveal>
            All team members are under NDA. We never reuse or resell your idea or code. Questions?
            Email <a href={`mailto:${company.email}`}>{company.email}</a> — average reply in four hours.
          </p>
        </div>
      </section>

      <CtaSection
        title="Protected from day one. Ready when you are."
        lead="Request the NDA first, then tell us about your idea. Free, no-obligation estimate within 24 hours after we talk."
        eyebrow="Confidential by default"
      />
      <div className="container">
        <p className="footnote">
          <Link to="/nda" className="link-arrow">
            NDA template <ArrowRight size={13} aria-hidden="true" />
          </Link>{' '}
          • <Link to="/security">Security</Link> • <Link to="/privacy">Privacy</Link>
        </p>
      </div>
    </>
  )
}
