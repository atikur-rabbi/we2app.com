import { Link } from 'react-router-dom'
import { ArrowRight, Layers, MessageSquare } from 'lucide-react'
import { FigmaIcon, GithubIcon } from '../components/BrandIcons'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import ProcessSteps from '../components/ProcessSteps'
import GuaranteesGrid from '../components/GuaranteesGrid'
import CtaSection from '../components/CtaSection'

const tools = [
  { name: 'Slack', text: 'Direct channel, avg. 4h reply, overlap CET & PST', icon: MessageSquare },
  { name: 'Notion', text: 'Boards, docs, decisions and sprint logs', icon: Layers },
  { name: 'Figma', text: 'Prototypes, design system and handover', icon: FigmaIcon },
  { name: 'GitHub', text: 'Code, reviews and deployments in your repo', icon: GithubIcon },
]

export default function Process() {
  return (
    <>
      <SEO
        title="Our Process — 4 Steps from Idea to App Store | we2app"
        description="A transparent 4-step process: discover, design, develop and launch. Fixed-price sprints, bi-weekly demos, NDA protection and a 90-day warranty."
        path="/process"
      />
      <PageHero
        eyebrow="Our process • 4 steps • 6 weeks to MVP • Fixed price"
        title={
          <>
            How we build apps — <span className="highlight">transparent</span>, no surprises
          </>
        }
        lead="We have shipped 120+ apps since 2019, so we know what kills timelines: unclear scope, slow feedback and surprise costs. Our four-step process removes that risk. You see working software every two weeks, approve each milestone and keep full ownership."
        crumbs={[{ label: 'Process' }]}
        checklist={[
          'Fixed price per sprint',
          'Bi-weekly demos on a live staging link',
          '90-day warranty after launch',
        ]}
        meta={['Free 30-min discovery', 'NDA-protected', 'Cancel anytime']}
      />

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="The 4 steps in detail"
            title="From idea to App Store — what happens and when"
            lead="Each step has a clear duration, deliverables, your involvement and tools. No black boxes — you approve before we proceed."
          />
          <ProcessSteps />
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="Why it works"
            title="No surprises. Just shipped products."
            lead="These guarantees are baked into every step above."
            variant="plain"
          />
          <GuaranteesGrid />
          <div className="tools-grid" data-reveal>
            {tools.map((tool) => (
              <span className="tool-card" key={tool.name}>
                <tool.icon size={17} aria-hidden="true" />
                <span>
                  <strong>{tool.name}</strong>
                  <small>{tool.text}</small>
                </span>
              </span>
            ))}
          </div>
          <p className="footnote" data-reveal>
            Questions? See <Link to="/pricing">sprint pricing</Link>,{' '}
            <Link to="/services">services</Link> or <Link to="/work">case studies</Link> — or email{' '}
            <a href="mailto:team@we2app.com">team@we2app.com</a>. We reply in about four hours.
          </p>
          <div className="section-cta" data-reveal>
            <Link to="/pricing" className="btn btn-secondary">
              See fixed-price plans <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn-primary">
              Start free discovery <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
