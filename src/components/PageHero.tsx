import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'

type Crumb = { label: string; to?: string }

type Props = {
  eyebrow: string
  title: ReactNode
  lead: ReactNode
  crumbs?: Crumb[]
  checklist?: string[]
  children?: ReactNode
  meta?: string[]
}

export default function PageHero({ eyebrow, title, lead, crumbs, checklist, children, meta }: Props) {
  return (
    <section className="page-hero">
      <div className="page-hero-glow" aria-hidden="true" />
      <div className="container">
        {crumbs?.length ? (
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {crumbs.map((crumb) => (
              <span key={crumb.label}>
                <ChevronRight size={12} aria-hidden="true" />
                {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}
              </span>
            ))}
          </nav>
        ) : null}
        <span className="eyebrow" data-reveal>
          {eyebrow}
        </span>
        <h1 data-reveal>{title}</h1>
        <p className="lead" data-reveal>
          {lead}
        </p>
        {checklist?.length ? (
          <ul className="checklist" data-reveal>
            {checklist.map((item) => (
              <li key={item}>
                <span className="check-dot" aria-hidden="true">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        ) : null}
        <div className="hero-actions" data-reveal>
          <Link to="/contact" className="btn btn-primary btn-lg">
            Get a free project estimate <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/work" className="btn btn-secondary btn-lg">
            See our work
          </Link>
          {meta?.length ? (
            <span className="hero-meta">{meta.join(' • ')}</span>
          ) : (
            <span className="hero-meta">Free 30-min tech review • No obligation • NDA on request</span>
          )}
        </div>
        {children}
      </div>
    </section>
  )
}
