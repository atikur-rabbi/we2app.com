import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page not found — we2app"
        description="This page does not exist. Explore we2app services, work, pricing or contact the team."
        path="/404"
      />
      <section className="not-found">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <span className="eyebrow">404</span>
          <h1>That page shipped somewhere else.</h1>
          <p className="lead">
            The link may be outdated or mistyped. Let’s get you back to something useful.
          </p>
          <div className="hero-actions">
            <Link to="/" className="btn btn-primary btn-lg">
              Back to home <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn-secondary btn-lg">
              Contact the team
            </Link>
          </div>
          <div className="not-found-links">
            <Link to="/services">Services</Link>
            <Link to="/solutions">Solutions</Link>
            <Link to="/work">Work</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/blog">Blog</Link>
          </div>
        </div>
      </section>
    </>
  )
}
