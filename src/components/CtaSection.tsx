import { Clock, Mail, ShieldCheck, Users } from 'lucide-react'
import { company } from '../data/site'
import ContactForm from './ContactForm'

type Props = {
  id?: string
  title?: string
  lead?: string
  eyebrow?: string
}

export default function CtaSection({
  id = 'contact',
  title = 'Have an idea? Let’s build it together.',
  lead = 'Get a free, no-obligation estimate and a senior-tech review of your idea within 24 hours. NDA available before you share details.',
  eyebrow = 'Let’s talk — it’s free',
}: Props) {
  return (
    <section className="cta-section" id={id}>
      <div className="cta-glow" aria-hidden="true" />
      <div className="container cta-grid">
        <div className="cta-copy" data-reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <p className="cta-lead">{lead}</p>
          <ul className="cta-points">
            <li>
              <Clock size={15} aria-hidden="true" /> Reply in ~4 hours
            </li>
            <li>
              <ShieldCheck size={15} aria-hidden="true" /> NDA on request
            </li>
            <li>
              <Users size={15} aria-hidden="true" /> Senior review, not sales
            </li>
          </ul>
          <div className="cta-email">
            <a href={`mailto:${company.email}`} className="btn btn-secondary">
              <Mail size={15} aria-hidden="true" /> {company.email}
            </a>
            <span>Average reply: 4 business hours</span>
          </div>
        </div>
        <div data-reveal>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
