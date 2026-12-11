import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import StatsBand from '../components/StatsBand'
import TeamGrid from '../components/TeamGrid'
import CtaSection from '../components/CtaSection'
import { aboutStats, timeline, values } from '../data/site'

export default function About() {
  return (
    <>
      <SEO
        title="About we2app — Senior Remote Team Shipping Since 2019"
        description="we2app is a senior remote product team, not a traditional agency. 120+ products shipped since 2019, 4.9/5 on Clutch, no juniors and 100% code ownership."
        path="/about"
      />
      <PageHero
        eyebrow="About we2app • Remote • Since 2019"
        title={
          <>
            About we2app — <span className="highlight">senior team</span>, not an agency
          </>
        }
        lead="We are a senior remote team, not a traditional agency. Since 2019 we have shipped 120+ products for startups and scale-ups worldwide, earning a 4.9/5 rating by putting senior engineers on every project. No juniors, no hand-offs — just builders who stay from discovery to launch and beyond."
        crumbs={[{ label: 'About' }]}
        checklist={[
          'Senior-only team with 5–10 years average experience',
          'Remote-first, async-friendly and timezone-aware',
          '100% code and IP ownership from the first commit',
        ]}
        meta={['4.9/5 on Clutch', '120+ products', '500k+ users']}
      />

      <section className="section">
        <div className="container story-grid">
          <div data-reveal>
            <span className="eyebrow">Our story</span>
            <h2>Founded in 2019 to fix outsourced product development</h2>
            <p>
              we2app was founded by senior engineers who were tired of watching founders get burned
              by cheap, junior-heavy agencies: missed deadlines, messy code and zero ownership. We
              started remote-first from day one — async, documented and timezone-aware — so clients
              talk directly to the builders, not account managers.
            </p>
            <p>
              Since then we have shipped 120+ products across mobile, web and desktop for teams in
              the US, Singapore, Vietnam, the EU and Australia. Those products now serve 500k+
              monthly users and have helped clients enable over $4.7M in revenue and savings.
            </p>
            <p>
              We stayed small on purpose. Every project is run by senior engineers only. We work in
              fixed-price two-week sprints with bi-weekly demos, NDA protection before you share
              anything, and a 90-day bug-free warranty after launch. You own 100% of the code, Figma
              files and IP from the first commit.
            </p>
          </div>
          <div className="timeline" data-reveal>
            {timeline.map((item) => (
              <div className="timeline-item" key={item.year}>
                <span className="timeline-year">{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsBand items={aboutStats} />

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="What we believe"
            title="Values that shaped 120+ launches"
            lead="Four non-negotiables — how we hire, ship and stay accountable."
            variant="plain"
          />
          <div className="values-grid">
            {values.map((value) => (
              <article className="value-card" key={value.title} data-reveal>
                <span className="why-icon">
                  <value.icon size={20} aria-hidden="true" />
                </span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="The team behind the work"
            title="Senior humans, not a black box"
            lead="You will work directly with the people who ship. No account managers, no hand-offs."
          />
          <TeamGrid />
        </div>
      </section>

      <CtaSection />
    </>
  )
}
