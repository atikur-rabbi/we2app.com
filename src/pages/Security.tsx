import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import CtaSection from '../components/CtaSection'
import StatsBand from '../components/StatsBand'
import { securityPillars } from '../data/site'

export default function Security() {
  return (
    <>
      <SEO
        title="Security — Secure Coding, Encryption & GDPR | we2app"
        description="Secure coding by default, encrypted storage and transit, GDPR and privacy by design, and zero critical breaches across 120+ shipped products since 2019."
        path="/security"
      />
      <PageHero
        eyebrow="Security & compliance"
        title={
          <>
            Security is a <span className="highlight">default</span>, not an afterthought
          </>
        }
        lead="We build with secure coding practices, encryption everywhere and GDPR-minded data handling from the first sprint. Zero critical data breaches across 120+ products shipped since 2019."
        crumbs={[{ label: 'Security' }]}
        checklist={[
          'OWASP Top 10 coverage and mandatory peer review',
          'TLS 1.2+ in transit, AES-256 at rest',
          'GDPR-aware data handling and audit trails',
        ]}
        meta={['0 breaches since 2019', 'NDA available', 'DPA on request']}
      />

      <section className="section">
        <div className="container">
          <div className="security-grid">
            {securityPillars.map((pillar) => (
              <article className="security-card" key={pillar.number} data-reveal>
                <div className="security-head">
                  <span className="security-number">{pillar.number}</span>
                  <span className="why-icon">
                    <pillar.icon size={19} aria-hidden="true" />
                  </span>
                </div>
                <h2>{pillar.title}</h2>
                <p>{pillar.text}</p>
                <ul className="mini-list">
                  {pillar.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <StatsBand
        items={[
          { value: '0', label: 'Critical breaches', note: 'Across 120+ launches since 2019' },
          { value: '500k+', label: 'Users protected', note: 'Layered defenses and audits' },
          { value: '24h', label: 'Patch SLA', note: 'Incident response playbooks' },
          { value: '100%', label: 'Encrypted', note: 'In transit and at rest' },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="security-note" data-reveal>
            <ShieldCheck size={22} aria-hidden="true" />
            <div>
              <h2>Need our security pack or a DPA?</h2>
              <p>
                We can share details of our security practices, sign a Data Processing Agreement and
                support your due diligence. Write to{' '}
                <a href="mailto:team@we2app.com">team@we2app.com</a> — average reply in four hours.
                See also our <Link to="/privacy">privacy policy</Link>,{' '}
                <Link to="/nda">NDA template</Link> and <Link to="/terms">terms</Link>.
              </p>
              <Link to="/contact" className="btn btn-primary">
                Talk to our security-aware team <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaSection title="Security questions for your project?" eyebrow="We answer honestly" />
    </>
  )
}
