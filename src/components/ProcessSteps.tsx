import { processSteps } from '../data/site'

type Props = {
  compact?: boolean
}

export default function ProcessSteps({ compact = false }: Props) {
  if (compact) {
    return (
      <div className="process-grid">
        {processSteps.map((step) => (
          <article className="process-card" key={step.number} data-reveal>
            <span className="step-number">{step.number}</span>
            <span className="icon-tile small">
              <step.icon size={18} aria-hidden="true" />
            </span>
            <h3>{step.title}</h3>
            <p>{step.summary}</p>
            <span className="process-duration">{step.duration}</span>
          </article>
        ))}
      </div>
    )
  }

  return (
    <div className="process-timeline">
      {processSteps.map((step) => (
        <article className="process-detail" key={step.number} data-reveal>
          <div className="process-side">
            <span className="step-number">{step.number}</span>
            <span className="process-duration">{step.duration}</span>
          </div>
          <div className="process-body">
            <span className="icon-tile small">
              <step.icon size={18} aria-hidden="true" />
            </span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
            <div className="process-columns">
              <div>
                <h4>Deliverables</h4>
                <ul className="mini-list">
                  {step.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Your involvement</h4>
                <p className="small-copy">{step.involvement}</p>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
