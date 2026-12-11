import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { company } from '../data/site'

const sections = [
  {
    id: 'engagement',
    title: '1. Engagement & sprints',
    intro:
      'These terms govern your use of we2app services and website. By requesting a proposal or signing a statement of work, you agree to them.',
    points: [
      'Fixed price and scope locked before kickoff.',
      'Two-week sprints ending with a live demo and Slack plus Notion updates.',
      'Approve each sprint before the next invoice.',
      'Cancel or pause after any sprint.',
    ],
    outro:
      'We overlap CET and PST and reply within four business hours on business days.',
  },
  {
    id: 'ip',
    title: '2. IP ownership',
    intro: 'You own the code and IP — 100% yours. From the first commit, work lives in your GitHub or GitLab.',
    points: [
      'IP 100% yours from the first commit.',
      'Your GitHub or GitLab, not ours.',
      'Full transfer of repositories, Figma files, documentation and credentials at launch or on request.',
      'NDA signed before discovery; we never reuse your code.',
    ],
    outro: 'See our Security and Privacy policy for related details.',
  },
  {
    id: 'payment',
    title: '3. Payment & warranty',
    intro:
      'You pay per sprint based on a fixed-price milestone or capped weekly rate in your proposal.',
    points: [
      'Fixed-price or capped rate agreed upfront.',
      'Invoices are issued after sprint approval, due in seven days.',
      '90-day warranty: bugs we caused are fixed free and fast.',
      'Optional monthly care plan after launch.',
    ],
    outro: 'See Pricing for example ranges and what each tier includes.',
  },
  {
    id: 'use',
    title: '4. Acceptable use',
    intro: 'We build products responsibly. We may decline work that conflicts with our legal or ethical standards.',
    points: [
      'No engagement for knowingly harmful, deceptive or unlawful products.',
      'You are responsible for the content and data you provide.',
      'Third-party services are subject to their own terms and availability.',
    ],
    outro: 'If anything is unclear, ask before signing — we prefer clarity over surprises.',
  },
  {
    id: 'liability',
    title: '5. Liability & contact',
    intro:
      'We limit liability to the fullest extent allowed by law. Total liability is capped at fees paid in the last three months.',
    points: [
      'Liability capped to fees from the prior three months.',
      'Excludes indirect and consequential damages.',
      'Services are provided as-is without extra warranties.',
      'Contact team@we2app.com — reply in about four hours.',
    ],
    outro: 'Last updated: May 13, 2026.',
  },
]

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms of Service — we2app Engagement & IP | we2app"
        description="we2app terms: fixed-price sprints, 100% IP ownership in your GitHub, payment and 90-day warranty, liability and contact details."
        path="/terms"
      />
      <section className="legal-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-current="page">Terms of service</span>
          </nav>
          <span className="eyebrow">Legal</span>
          <h1>Terms of service</h1>
          <p className="lead">
            The rules of engagement: sprints, ownership, payment, warranty and liability — without
            the legal fog.
          </p>
          <span className="legal-updated">Last updated: May 13, 2026 • Contact: {company.email}</span>
        </div>
      </section>
      <section className="legal-section">
        <div className="container legal-layout">
          <aside className="legal-nav" aria-label="On this page">
            <span>On this page</span>
            {sections.map((section) => (
              <a href={`#${section.id}`} key={section.id}>
                {section.title}
              </a>
            ))}
            <Link to="/pricing">Pricing</Link>
            <Link to="/contact">Contact us</Link>
          </aside>
          <div className="legal-content">
            {sections.map((section) => (
              <article id={section.id} key={section.id}>
                <h2>{section.title}</h2>
                <p>{section.intro}</p>
                <ul>
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p>{section.outro}</p>
              </article>
            ))}
            <p className="legal-footnote">
              These terms complement our <Link to="/privacy">Privacy policy</Link> and{' '}
              <Link to="/security">Security overview</Link>. For pricing details see{' '}
              <Link to="/pricing">pricing</Link> or reach us via <Link to="/contact">contact</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
