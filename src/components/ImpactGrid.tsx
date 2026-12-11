import { impactMetrics } from '../data/site'

export default function ImpactGrid() {
  return (
    <div className="impact-grid">
      {impactMetrics.map((metric) => (
        <article className="impact-card" key={metric.kicker} data-reveal>
          <span className="impact-kicker">
            <metric.icon size={13} aria-hidden="true" /> {metric.kicker}
          </span>
          <strong>{metric.value}</strong>
          <p>{metric.text}</p>
          <div className="impact-bar" aria-hidden="true">
            <i style={{ width: `${metric.bar}%` }} />
          </div>
          <span className="impact-source">{metric.source}</span>
        </article>
      ))}
    </div>
  )
}
