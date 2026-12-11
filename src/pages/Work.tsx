import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, MapPin } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import ImpactGrid from '../components/ImpactGrid'
import CtaSection from '../components/CtaSection'
import { caseStudies } from '../data/cases'
import { impactFootnote } from '../data/site'

export default function Work() {
  return (
    <>
      <SEO
        title="Our Work — 120+ Apps Shipped | we2app Case Studies"
        description="Case studies from 120+ mobile, web and desktop apps: MedTrack, ShopLytics and FitLaunch with challenges, solutions, tech stacks and verified metrics."
        path="/work"
      />
      <PageHero
        eyebrow="120+ products • 4.9/5 • 500k+ users"
        title={
          <>
            Apps that drive <span className="highlight">real impact</span>
          </>
        }
        lead="Since 2019 we have designed and built 120+ mobile, web and desktop apps for fintech, healthcare, e-commerce and SaaS teams worldwide. Below are three detailed case studies with challenges, tech stacks, timelines and verified metrics."
        crumbs={[{ label: 'Work' }]}
        checklist={[
          '500k+ monthly active users across shipped products',
          '$4.7M+ in client value enabled since 2023',
          '4.8★ average across 42 live store listings',
        ]}
        meta={['Verified via Clutch', 'Case PDFs under NDA', '98% on-time delivery']}
      />

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Real outcomes — not just screens"
            title="Impact by the numbers"
            lead="Aggregated results from 120+ launches across fintech, healthcare, e-commerce and SaaS."
          />
          <ImpactGrid />
          <p className="footnote" data-reveal>
            {impactFootnote}
          </p>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="Selected work — detailed breakdowns"
            title="Case studies that show how we ship"
            lead="Each includes the challenge, our solution, the stack, the timeline and the results."
            variant="plain"
          />
          <div className="case-studies">
            {caseStudies.map((study) => (
              <article className="case-study" key={study.slug} id={study.slug} data-reveal>
                <div className="case-study-head">
                  <div>
                    <span className="case-industry">{study.industry} • {study.scope}</span>
                    <h2>{study.name}</h2>
                    <p className="case-summary">{study.summary}</p>
                  </div>
                  <div className="case-meta">
                    <span>
                      <MapPin size={14} aria-hidden="true" /> {study.location}
                    </span>
                    <span>
                      <Calendar size={14} aria-hidden="true" /> {study.year}
                    </span>
                  </div>
                </div>

                <div className="case-body-grid">
                  <div>
                    <h3>Challenge</h3>
                    <p>{study.challenge}</p>
                    <h3>Solution</h3>
                    <p>{study.solution}</p>
                    <h3>Timeline</h3>
                    <p>{study.timeline}</p>
                    <div className="tag-row">
                      {study.tech.map((tech) => (
                        <span className="tag" key={tech}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <aside className="case-side">
                    <h3>Results & metrics</h3>
                    <div className="case-metric-grid">
                      {study.metrics.map((metric) => (
                        <div className="case-metric" key={metric.label}>
                          <strong>{metric.value}</strong>
                          <span>{metric.label}</span>
                          <small>{metric.note}</small>
                        </div>
                      ))}
                    </div>
                    <ul className="mini-list">
                      {study.results.map((result) => (
                        <li key={result}>{result}</li>
                      ))}
                    </ul>
                    <div className="case-links">
                      <Link to={study.solutionHref} className="btn btn-secondary btn-sm">
                        Explore {study.industry.toLowerCase()} solutions
                      </Link>
                      <Link to="/contact" className="link-arrow">
                        Start a project like this <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </aside>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection title="Have an idea? Let’s make it your next case study." />
    </>
  )
}
