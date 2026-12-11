import { useMemo, useState } from 'react'
import { ArrowRight, CheckCircle2, Lock } from 'lucide-react'
import { company } from '../data/site'

type FormState = {
  name: string
  email: string
  projectType: string
  budget: string
  message: string
  consent: boolean
}

const initialForm: FormState = {
  name: '',
  email: '',
  projectType: '',
  budget: '',
  message: '',
  consent: false,
}

const projectTypes = ['Mobile app — iOS', 'Mobile app — Android', 'Cross-platform app', 'Web app / SaaS', 'Desktop app', 'UI/UX design', 'Not sure yet']
const budgets = ['< $10k', '$10k – $50k', '$50k – $150k', '$150k+']

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [sent, setSent] = useState(false)

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`Project inquiry — ${form.projectType || 'App development'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nProject type: ${form.projectType || 'Not sure yet'}\nBudget: ${form.budget || 'Not sure yet'}\n\n${form.message}`,
    )
    return `mailto:${company.email}?subject=${subject}&body=${body}`
  }, [form])

  if (sent) {
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={30} aria-hidden="true" />
        <h3>Thanks{form.name ? `, ${form.name.split(' ')[0]}` : ''} — request received.</h3>
        <p>
          A senior reviews every brief personally. Expect a reply within 4 business hours and a
          detailed estimate within 24 hours at <strong>{form.email || company.email}</strong>.
        </p>
        <div className="form-success-actions">
          <a href={mailtoHref} className="btn btn-primary">
            Send the details by email now <ArrowRight size={15} aria-hidden="true" />
          </a>
          <button type="button" className="btn btn-secondary" onClick={() => { setSent(false); setForm(initialForm) }}>
            Submit another request
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      className="contact-form"
      onSubmit={(event) => {
        event.preventDefault()
        setSent(true)
      }}
    >
      <div className="form-row">
        <label className="field">
          <span>Your name *</span>
          <input
            type="text"
            required
            placeholder="Jane Doe"
            value={form.name}
            onChange={(event) => update('name', event.target.value)}
          />
        </label>
        <label className="field">
          <span>Business email *</span>
          <input
            type="email"
            required
            placeholder="jane@company.com"
            value={form.email}
            onChange={(event) => update('email', event.target.value)}
          />
        </label>
      </div>
      <div className="form-row">
        <label className="field">
          <span>Project type</span>
          <select value={form.projectType} onChange={(event) => update('projectType', event.target.value)}>
            <option value="">Select one</option>
            {projectTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Budget range</span>
          <select value={form.budget} onChange={(event) => update('budget', event.target.value)}>
            <option value="">Select range</option>
            {budgets.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="field">
        <span>Tell us about your idea</span>
        <textarea
          rows={4}
          placeholder="What are you trying to build? Who is it for? Any deadline?"
          value={form.message}
          onChange={(event) => update('message', event.target.value)}
        />
      </label>
      <label className="consent">
        <input
          type="checkbox"
          required
          checked={form.consent}
          onChange={(event) => update('consent', event.target.checked)}
        />
        <span>
          I agree to the <a href="/privacy">privacy policy</a> and consent to being contacted about my
          project. I understand I can request NDA protection before sharing sensitive details.
        </span>
      </label>
      <button type="submit" className="btn btn-primary btn-block">
        Send my request — get an estimate in 24h <ArrowRight size={16} aria-hidden="true" />
      </button>
      <p className="form-note">
        <Lock size={12} aria-hidden="true" /> Encrypted & GDPR compliant • No spam, ever • Unsubscribe anytime
      </p>
      <p className="form-alt">
        Prefer to talk now? <a href={`mailto:${company.email}`}>{company.email}</a> •{' '}
        <a href={company.calendly} target="_blank" rel="noopener noreferrer">
          Book a 30-min call
        </a>
      </p>
    </form>
  )
}
