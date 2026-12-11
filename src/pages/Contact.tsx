import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Clock, Lock, Mail, MessageSquare, ShieldCheck, Workflow } from 'lucide-react'
import SEO from '../components/SEO'
import SectionHeader from '../components/SectionHeader'
import ContactForm from '../components/ContactForm'
import FaqList from '../components/FaqList'
import { company } from '../data/site'

const contactFaqs = [
  {
    q: 'How fast will you reply and deliver my estimate?',
    a: 'We reply within 4 business hours on average and send a free, detailed estimate with scope, milestones and fixed-price options within 24 hours. No obligation — you approve before we start.',
  },
  {
    q: 'Can you sign an NDA before I share details?',
    a: 'Yes — we sign your NDA or provide ours before you share anything sensitive. All team members are under NDA, we never reuse or resell your idea, and you own 100% of the code and IP from day one.',
  },
  {
    q: 'What happens after I send my message?',
    a: 'A senior — not sales — reviews your idea, we schedule a free 30-minute discovery call if needed, then send your proposal. After approval we work in two-week sprints with bi-weekly demos, Slack and Notion access, and a 90-day warranty.',
  },
]

const contactMethods = [
  {
    icon: Mail,
    title: 'Email',
    text: 'Direct to the senior team. Best for detailed briefs and attachments.',
    action: company.email,
    href: `mailto:${company.email}`,
    note: 'Avg. reply 4 business hours • Encrypted • NDA on request',
  },
  {
    icon: Calendar,
    title: 'Book a call',
    text: 'Book a free 30-minute discovery call. No sales, just a senior tech review.',
    action: 'Book 30-min call',
    href: company.calendly,
    note: 'CET & PST overlap 4–6h • Google Meet / Zoom',
  },
  {
    icon: MessageSquare,
    title: 'Async',
    text: 'Prefer async? Message via Slack or the form and we keep you updated.',
    action: 'Send an async message',
    href: `mailto:${company.email}?subject=Async%20project%20inquiry`,
    note: 'Slack + Notion board • Bi-weekly demos • Remote worldwide',
  },
  {
    icon: ShieldCheck,
    title: 'NDA protection',
    text: 'We sign your NDA or provide ours before you share sensitive details. IP is yours 100% from day one.',
    action: 'Get the NDA template',
    href: '/nda',
    note: 'Mutual, lawyer-reviewed • Countersigned in 24h',
  },
]

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact we2app — Get a Free Estimate in 24h | team@we2app.com"
        description="Tell our senior remote team about your app idea. Reply in ~4 hours, NDA on request, free detailed estimate within 24 hours. Email team@we2app.com."
        path="/contact"
      />

      <section className="page-hero contact-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <span className="live-badge">
            <span className="live-dot" aria-hidden="true" /> Available for new projects — avg. reply in 4 hours
          </span>
          <h1>
            Let’s build it — <span className="highlight">tell us about your idea</span>
          </h1>
          <p className="lead">
            Have a mobile, web or desktop app in mind? Tell our senior remote team about your vision.
            We reply in about 4 hours, sign NDAs and send a free detailed estimate within 24 hours —
            no obligation, just clarity and next steps.
          </p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container contact-grid">
          <div className="contact-form-wrap" data-reveal>
            <div className="form-head">
              <span className="eyebrow">Send us your idea</span>
              <h2>Start with the form</h2>
              <p>
                The same senior team that ships your product reviews your request. Free,
                no-obligation estimate within 24 hours.
              </p>
            </div>
            <ContactForm />
          </div>
          <div className="contact-methods">
            {contactMethods.map((method) => (
              <article className="contact-method" key={method.title} data-reveal>
                <span className="why-icon">
                  <method.icon size={19} aria-hidden="true" />
                </span>
                <h3>{method.title}</h3>
                <p>{method.text}</p>
                {method.href.startsWith('/') ? (
                  <Link to={method.href} className="link-arrow">
                    {method.action} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                ) : (
                  <a
                    href={method.href}
                    className="link-arrow"
                    target={method.href.startsWith('http') ? '_blank' : undefined}
                    rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {method.action} <ArrowRight size={14} aria-hidden="true" />
                  </a>
                )}
                <small>{method.note}</small>
              </article>
            ))}
            <div className="contact-badges" data-reveal>
              <span><ShieldCheck size={13} aria-hidden="true" /> NDA-first • signed before kickoff</span>
              <span><Lock size={13} aria-hidden="true" /> 100% IP • your GitHub, your code</span>
              <span><Workflow size={13} aria-hidden="true" /> SSL & GDPR • secure by default</span>
              <span><Clock size={13} aria-hidden="true" /> 4h avg reply • remote worldwide</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container container-narrow">
          <SectionHeader
            eyebrow="Answers in 30 seconds"
            title="Common questions before you reach out"
            lead="Still deciding? Here is what founders ask before sending their first message."
            variant="plain"
          />
          <FaqList items={contactFaqs} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Explore what we do"
            title="See where your idea fits"
            lead="From services to real outcomes and how we price them."
          />
          <div className="explore-grid">
            {[
              { title: 'Services', text: 'Mobile, web, desktop and UI/UX — fixed-price sprints, 4–6 week MVPs.', to: '/services' },
              { title: 'Work', text: '120+ products, 500k+ users, 4.8★ store average. Real outcomes.', to: '/work' },
              { title: 'Process', text: 'Discover, design, develop, launch. Bi-weekly demos and async access.', to: '/process' },
              { title: 'Pricing', text: 'Fixed price or capped weekly — detailed estimate in 24h. No lock-in.', to: '/pricing' },
            ].map((item) => (
              <Link to={item.to} key={item.title} className="explore-card" data-reveal>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="link-arrow">
                  Learn more <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
