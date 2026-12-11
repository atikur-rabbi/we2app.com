import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { company } from '../data/site'

const sections = [
  {
    id: 'collect',
    title: '1. What we collect',
    intro: 'We collect only what you choose to share and minimal analytics to improve our site.',
    points: [
      'Contact details like email and name when you write to team@we2app.com.',
      'Project information you provide via forms or email correspondence.',
      'Anonymous analytics including page views, referrer and device type using privacy-focused tools.',
    ],
    outro:
      'We avoid tracking pixels, fingerprinting and cross-site profiling. We do not collect payment information, location history or sensitive personal data on this website.',
  },
  {
    id: 'use',
    title: '2. How we use your information',
    intro: 'We use your information only to operate and improve our services, without advertising profiles or data resale.',
    points: [
      'Reply to inquiries and provide estimates or consultations.',
      'Secure the site, prevent abuse and analyze aggregate traffic to improve content.',
      'Send requested updates and, with consent, occasional announcements you can opt out of.',
      'Restrict access to our team and never sell your personal data.',
    ],
    outro: 'See our Terms and Security pages for more on how we handle information.',
  },
  {
    id: 'gdpr',
    title: '3. Your GDPR rights',
    intro: 'Under GDPR you have rights over your data, and we honor requests promptly at no cost.',
    points: [
      'Access your data and receive a portable copy.',
      'Correct inaccurate information or request deletion when it is no longer needed.',
      'Restrict processing or object to certain uses, including marketing.',
      'Withdraw consent at any time without affecting prior lawful use.',
    ],
    outro:
      'Email team@we2app.com to exercise your rights. We reply within 30 days and you may contact your supervisory authority.',
  },
  {
    id: 'cookies',
    title: '4. Cookies & analytics',
    intro: 'We keep tracking to a minimum and avoid advertising cookies.',
    points: [
      'Privacy-focused, aggregate analytics only — no cross-site profiling.',
      'No selling of data and no ad-tech pixels.',
      'You can block cookies in your browser without losing access to the site.',
    ],
    outro: 'If we introduce new analytics tools, this page will be updated with the effective date.',
  },
  {
    id: 'retention',
    title: '5. Retention & security',
    intro: 'We keep personal data only as long as needed for the purpose it was collected, then delete or anonymize it.',
    points: [
      'Inquiry data is retained while a project conversation is active and for a reasonable follow-up period.',
      'Access to data is restricted to team members who need it.',
      'Data is transmitted over encrypted connections and stored with access controls.',
    ],
    outro: 'See our Security page for the controls we apply to client projects and data.',
  },
  {
    id: 'contact',
    title: '6. Contact',
    intro: 'Need help with privacy? Contact our remote team for quick, transparent support within one business day.',
    points: [
      'Email team@we2app.com for access, correction, deletion or general questions.',
      'Use the contact form if you prefer not to email.',
      'We confirm receipt, verify identity if needed and resolve requests promptly.',
    ],
    outro: 'Last updated: May 13, 2026. Future revisions will appear here with a new effective date.',
  },
]

export default function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Policy — How we2app Handles Data | we2app"
        description="How we2app collects, uses and protects your data. Minimal analytics, no tracking pixels, GDPR rights honored and no data resale."
        path="/privacy"
      />
      <section className="legal-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-current="page">Privacy policy</span>
          </nav>
          <span className="eyebrow">Legal</span>
          <h1>Privacy policy</h1>
          <p className="lead">How we handle data, in plain English. Questions? Email {company.email}.</p>
          <span className="legal-updated">Last updated: May 13, 2026</span>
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
              Related: <Link to="/terms">Terms of service</Link> •{' '}
              <Link to="/security">Security</Link> • <Link to="/nda">NDA template</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
