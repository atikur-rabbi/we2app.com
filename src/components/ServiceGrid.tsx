import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { services } from '../data/services'

type Props = {
  detailed?: boolean
}

export default function ServiceGrid({ detailed = false }: Props) {
  return (
    <div className={`service-grid${detailed ? ' detailed' : ''}`}>
      {services.map((service) => (
        <article className="service-card" key={service.slug} data-reveal>
          <span className="icon-tile">
            <service.icon size={21} aria-hidden="true" />
          </span>
          <h3>{service.name}</h3>
          <p>{service.description}</p>
          <div className="tag-row">
            {service.tech.map((tech) => (
              <span className="tag" key={tech}>
                {tech}
              </span>
            ))}
          </div>
          {detailed ? (
            <ul className="mini-list">
              {service.offerings.map((offering) => (
                <li key={offering.title}>{offering.title}</li>
              ))}
            </ul>
          ) : (
            <ul className="mini-list">
              {service.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          )}
          <Link to={`/services/${service.slug}`} className="link-arrow">
            Explore {service.shortName.toLowerCase()} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </article>
      ))}
    </div>
  )
}
