import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Clock3 } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import ProcessSteps from '../components/ProcessSteps'
import FaqList from '../components/FaqList'
import CtaSection from '../components/CtaSection'
import StatsBand from '../components/StatsBand'
import NotFound from './NotFound'
import { getService, services } from '../data/services'
import { whyUs } from '../data/site'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = slug ? getService(slug) : undefined

  if (!service) return <NotFound />

  const related = services.filter((item) => item.slug !== service.slug)

  return (
    <>
      <SEO
        title={`${service.name} — ${service.tagline} | we2app`}
        description={service.description}
        path={`/services/${service.slug}`}
      />
      <PageHero
        eyebrow={service.hero.eyebrow}
        title={service.hero.title}
        lead={service.hero.lead}
        crumbs={[{ label: 'Services', to: '/services' }, { label: service.shortName }]}
        checklist={service.bullets}
        meta={['NDA protected', '90-day warranty', 'Code you own 100%']}
      />

      <section className="section">
        <div className="container">
          <div className="tech-strip" data-reveal>
            <span className="tech-strip-label">Stack we use</span>
            {service.tech.map((tech) => (
              <span className="tag tag-strong" key={tech}>
                {tech}
              </span>
            ))}
          </div>
          <SectionHeader
            eyebrow="What we build"
            title={`${service.shortName} — end to end`}
            lead="Pick the path that fits your product. Every option includes senior engineers, fixed-price sprints and 100% code ownership."
          />
          <div className="offering-grid">
            {service.offerings.map((offering) => (
              <article className="offering-card" key={offering.title} data-reveal>
                <h3>{offering.title}</h3>
                <p>{offering.description}</p>
                <div className="tag-row">
                  {offering.tech.map((tech) => (
                    <span className="tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="offering-timeline">
                  <Clock3 size={13} aria-hidden="true" /> {offering.timeline}
                </span>
                <Link to="/contact" className="link-arrow">
                  Discuss this option <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <StatsBand />

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="Why teams choose us"
            title={`Why 120+ businesses trust we2app`}
            lead="Senior-only, accountable and transparent — on every platform we ship."
            variant="plain"
          />
          <div className="why-grid">
            {whyUs.map((item) => (
              <article className="why-card" key={item.title} data-reveal>
                <span className="why-icon">
                  <item.icon size={20} aria-hidden="true" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="How it works"
            title="Four steps, no surprises"
            lead="You approve every stage before we proceed. Demos every two weeks."
          />
          <ProcessSteps compact />
        </div>
      </section>

      <section className="section section-soft">
        <div className="container container-narrow">
          <SectionHeader eyebrow="FAQ" title={`${service.shortName} questions`} />
          <FaqList items={service.faqs} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Related services"
            title="Combine platforms, keep one team"
            lead="Many products need more than one surface. We design them to work together."
          />
          <div className="related-grid">
            {related.map((item) => (
              <Link key={item.slug} to={`/services/${item.slug}`} className="related-card" data-reveal>
                <item.icon size={19} aria-hidden="true" />
                <span>
                  <strong>{item.shortName}</strong>
                  <small>{item.tagline}</small>
                </span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection title={`Have a ${service.shortName.toLowerCase()} project in mind?`} />
    </>
  )
}
