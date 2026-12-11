import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { solutions } from '../data/solutions'

export default function SolutionGrid() {
  return (
    <div className="solution-grid">
      {solutions.map((solution) => (
        <article className="solution-card" key={solution.slug} data-reveal>
          <div className="solution-head">
            <span className="icon-tile">
              <solution.icon size={21} aria-hidden="true" />
            </span>
            <h3>{solution.name}</h3>
          </div>
          <p>{solution.description}</p>
          <ul className="mini-list">
            {solution.offerings.map((offering) => (
              <li key={offering.title}>{offering.title}</li>
            ))}
          </ul>
          <div className="tag-row">
            {solution.tech.slice(0, 4).map((tech) => (
              <span className="tag" key={tech}>
                {tech}
              </span>
            ))}
          </div>
          <Link to={`/solutions/${solution.slug}`} className="link-arrow">
            Explore {solution.name.toLowerCase()} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </article>
      ))}
    </div>
  )
}
