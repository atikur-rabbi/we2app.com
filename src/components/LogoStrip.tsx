import { clientLogos } from '../data/site'

export default function LogoStrip() {
  return (
    <section className="logo-strip">
      <div className="container">
        <p data-reveal>Trusted by teams at — and used daily by 500k+ end users</p>
        <div className="logo-row" data-reveal>
          {clientLogos.map((logo) => (
            <span className="logo-chip" key={logo.name}>
              {logo.name} <small>• {logo.vertical}</small>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
