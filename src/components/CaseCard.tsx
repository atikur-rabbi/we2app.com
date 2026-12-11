import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { CaseStudy } from '../data/cases'

export default function CaseCard({ study }: { study: CaseStudy }) {
  return (
    <article className="case-card" data-reveal>
      <div className="case-top">
        <span className="case-industry">{study.industry}</span>
        <span className="case-year">{study.year}</span>
      </div>
      <h3>{study.name}</h3>
      <p>{study.summary}</p>
      <div className="case-metrics">
        {study.metrics.slice(0, 3).map((metric) => (
          <span key={metric.label}>
            <strong>{metric.value}</strong>
            {metric.label}
          </span>
        ))}
      </div>
      <div className="tag-row">
        {study.tech.slice(0, 4).map((tech) => (
          <span className="tag" key={tech}>
            {tech}
          </span>
        ))}
      </div>
      <Link to="/work" className="link-arrow">
        Read the case study <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </article>
  )
}
