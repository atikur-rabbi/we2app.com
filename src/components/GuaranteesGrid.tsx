import { guarantees } from '../data/site'

export default function GuaranteesGrid() {
  return (
    <div className="guarantee-grid">
      {guarantees.map((guarantee) => (
        <article className="guarantee-card" key={guarantee.title} data-reveal>
          <span className="guarantee-icon">
            <guarantee.icon size={18} aria-hidden="true" />
          </span>
          <div>
            <h3>{guarantee.title}</h3>
            <p>{guarantee.text}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
