import { Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import FaqList from '../components/FaqList'
import CtaSection from '../components/CtaSection'
import StatsBand from '../components/StatsBand'
import CaseCard from '../components/CaseCard'
import NotFound from './NotFound'
import { getSolution, solutions } from '../data/solutions'
import { caseStudies } from '../data/cases'

export default function SolutionDetail() {
  const { slug } = useParams()
  const solution = slug ? getSolution(slug) : undefined

  if (!solution) return <NotFound />

  const relatedCase =
    caseStudies.find((study) => study.solutionHref === `/solutions/${solution.slug}`) ?? caseStudies[0]
  const related = solutions.filter((item) => item.slug !== solution.slug)

  return (
    <>
      <SEO
        title={`${solution.name} App Development — ${solution.tagline} | we2app`}
        description={solution.description}
        path={`/solutions/${solution.slug}`}
      />
      <PageHero
        eyebrow={solution.hero.eyebrow}
        title={solution.hero.title}
        lead={solution.hero.lead}
        crumbs={[{ label: 'Solutions', to: '/solutions' }, { label: solution.name }]}
        checklist={[
          'Senior team reviews your idea free within 24 hours',
          'Fixed-price proposal with milestones — pay per sprint',
          'NDA before you share details • you own 100% of code & IP',
        ]}
        meta={['NDA protected', '90-day warranty', 'Code you own 100%']}
      />

      <section className="section">
        <div className="container">
          <div className="challenge-grid">
            <article className="challenge-card" data-reveal>
              <span className="eyebrow">The challenge</span>
              <h2>What {solution.name.toLowerCase()} teams struggle with</h2>
              <p>{solution.challenges}</p>
            </article>
            <article className="challenge-card accent" data-reveal>
              <span className="eyebrow">Our approach</span>
              <h2>How we de-risk the build</h2>
              <p>{solution.approach}</p>
            </article>
          </div>
          <div className="tech-strip" data-reveal>
            <span className="tech-strip-label">Stack we use</span>
            {solution.tech.map((tech) => (
              <span className="tag tag-strong" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="What we build"
            title={`${solution.name} capabilities`}
            lead="Purpose-built modules that fit together — start with one or ship the full platform."
            variant="plain"
          />
          <div className="offering-grid three">
            {solution.offerings.map((offering) => (
              <article className="offering-card" key={offering.title} data-reveal>
                <h3>{offering.title}</h3>
                <p>{offering.description}</p>
                <ul className="mini-list">
                  {offering.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <StatsBand />

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Proof"
            title="A relevant case study"
            lead="Real teams, real metrics — available for a deeper walkthrough on a discovery call."
          />
          <div className="case-grid single">
            <CaseCard study={relatedCase} />
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container container-narrow">
          <SectionHeader eyebrow="FAQ" title={`${solution.name} questions`} />
          <FaqList items={solution.faqs} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Other verticals"
            title="We have shipped across four industries"
            lead="Different domains, the same senior standard."
          />
          <div className="related-grid">
            {related.map((item) => (
              <Link key={item.slug} to={`/solutions/${item.slug}`} className="related-card" data-reveal>
                <item.icon size={19} aria-hidden="true" />
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.tagline}</small>
                </span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection title={`Building a ${solution.name.toLowerCase()} product?`} />
    </>
  )
}
