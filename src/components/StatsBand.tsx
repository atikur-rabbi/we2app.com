import { stats } from '../data/site'

type Stat = { value: string; label: string; note: string }

export default function StatsBand({ items = stats }: { items?: Stat[] }) {
  return (
    <section className="stats-band">
      <div className="container stats-grid">
        {items.map((stat) => (
          <div className="stat" key={stat.label} data-reveal>
            <strong>{stat.value}</strong>
            <span className="stat-label">{stat.label}</span>
            <span className="stat-note">{stat.note}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
