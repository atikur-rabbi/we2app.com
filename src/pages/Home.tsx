import { Link } from 'react-router-dom'
import { ArrowRight, Lock, Rocket, ShieldCheck, Star, TrendingUp, Users } from 'lucide-react'
import SEO from '../components/SEO'
import LogoStrip from '../components/LogoStrip'
import StatsBand from '../components/StatsBand'
import SectionHeader from '../components/SectionHeader'
import ServiceGrid from '../components/ServiceGrid'
import GuaranteesGrid from '../components/GuaranteesGrid'
import ProcessSteps from '../components/ProcessSteps'
import CaseCard from '../components/CaseCard'
import ImpactGrid from '../components/ImpactGrid'
import TestimonialGrid from '../components/TestimonialGrid'
import TeamGrid from '../components/TeamGrid'
import FaqList from '../components/FaqList'
import CtaSection from '../components/CtaSection'
import { whyUs, generalFaqs, impactFootnote } from '../data/site'
import { caseStudies } from '../data/cases'

const boardRows = [
  { task: 'Design system & flows', progress: 100, status: 'DONE', state: 'done' },
  { task: 'Auth & onboarding', progress: 100, status: 'DONE', state: 'done' },
  { task: 'Payments & billing', progress: 72, status: 'IN REVIEW', state: 'review' },
  { task: 'Offline sync engine', progress: 46, status: 'BUILDING', state: 'active' },
  { task: 'Store submission', progress: 12, status: 'QUEUED', state: 'queued' },
]

export default function Home() {
  return (
    <>
      <SEO
        title="we2app — Mobile, Web & Desktop App Development | 120+ Shipped"
        description="Senior remote product team — 120+ mobile, web & desktop apps, 4.9/5 on Clutch, 500k+ users. Fixed-price sprints, 90-day warranty, NDA. Free estimate in 24h."
        path="/"
      />

      <section className="home-hero">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="container home-hero-inner">
          <div className="hero-copy">
            <span className="live-badge" data-reveal>
              <span className="live-dot" aria-hidden="true" /> Available for new projects — avg. reply in 4 hours
            </span>
            <h1 data-reveal>
              We design &amp; build <span className="highlight">apps that grow</span> your business
            </h1>
            <p className="hero-lead" data-reveal>
              we2app is a senior product team — remote and async-friendly. We craft mobile, desktop
              and web applications that users love and businesses profit from. No juniors. No
              surprises. Just shipped products.
            </p>
            <ul className="checklist" data-reveal>
              <li>
                <span className="check-dot" aria-hidden="true">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                Senior team reviews your idea free within 24 hours
              </li>
              <li>
                <span className="check-dot" aria-hidden="true">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                Fixed-price proposal with milestones — pay per sprint, cancel anytime
              </li>
              <li>
                <span className="check-dot" aria-hidden="true">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                NDA before you share details • you own 100% of code &amp; IP
              </li>
            </ul>
            <div className="hero-actions" data-reveal>
              <Link to="/contact" className="btn btn-primary btn-lg">
                Get a free project estimate <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/work" className="btn btn-secondary btn-lg">
                See our work
              </Link>
            </div>
            <div className="trust-pills" data-reveal>
              <span className="trust-pill">
                <Lock size={14} aria-hidden="true" /> NDA protected
              </span>
              <span className="trust-pill">
                <ShieldCheck size={14} aria-hidden="true" /> 90-day warranty
              </span>
              <span className="trust-pill">
                <Users size={14} aria-hidden="true" /> Code you own 100%
              </span>
            </div>
            <div className="hero-rating" data-reveal>
              <div className="avatars" aria-hidden="true">
                <span style={{ background: '#3b82f6' }}>SM</span>
                <span style={{ background: '#10b981' }}>DC</span>
                <span style={{ background: '#f59e0b' }}>ER</span>
              </div>
              <div className="rating-copy">
                <span>
                  <span className="stars">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} size={12} fill="currentColor" aria-hidden="true" />
                    ))}
                  </span>{' '}
                  <strong>4.9 / 5</strong>
                </span>
                <span>120+ verified clients</span>
              </div>
              <span className="clutch-chip">
                Clutch
                <br />
                <strong>★ 4.9</strong>
              </span>
            </div>
          </div>

          <div className="hero-visual" data-reveal>
            <div className="board">
              <div className="board-head">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
                <span className="board-title">we2app • Project board</span>
              </div>
              <div className="board-body">
                {boardRows.map((row) => (
                  <div className="board-row" key={row.task}>
                    <span className={`board-check ${row.state}`} aria-hidden="true">
                      {row.state === 'done' ? '✓' : '◍'}
                    </span>
                    <div className="board-task">
                      <span className="board-task-label">{row.task}</span>
                      <span className="board-bar">
                        <i className={row.state} style={{ width: `${row.progress}%` }} />
                      </span>
                    </div>
                    <span className={`board-status ${row.state}`}>{row.status}</span>
                  </div>
                ))}
              </div>
              <div className="board-foot">
                <span>
                  <span className="status-dot" aria-hidden="true" /> On track — next demo Friday
                </span>
                <strong>Sprint 4/6</strong>
              </div>
            </div>
            <div className="float-card float-top">
              <Star size={14} aria-hidden="true" />
              <span>
                <strong>4.9/5 on Clutch</strong>
                <small>38 verified reviews</small>
              </span>
            </div>
            <div className="float-card float-bottom">
              <TrendingUp size={14} aria-hidden="true" />
              <span>
                <strong>+40% efficiency</strong>
                <small>average workflow gain</small>
              </span>
            </div>
            <div className="float-card float-side">
              <Rocket size={14} aria-hidden="true" />
              <span>
                <strong>MVP in 4 weeks</strong>
                <small>fixed-price sprints</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <LogoStrip />
      <StatsBand />

      <section className="section" id="services">
        <div className="container">
          <SectionHeader
            eyebrow="What we do"
            title="From idea to launch — we handle everything"
            lead="Senior engineers and designers, no juniors on your project. Modern stack, clean code and designs that convert."
          />
          <ServiceGrid />
          <div className="section-cta" data-reveal>
            <Link to="/services" className="btn btn-secondary">
              Explore all services <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="Why teams stay"
            title="Why 120+ businesses choose we2app"
            lead="We are not the cheapest. We are the team founders call after a cheap build fails."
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
            eyebrow="Trust & transparency"
            title="Zero-risk collaboration"
            lead="We removed every reason teams hesitate to outsource. Here is how we protect you."
          />
          <GuaranteesGrid />
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="How it works"
            title="Simple and transparent — from idea to launch"
            lead="Four steps, no jargon. You approve every stage before we proceed."
            variant="plain"
          />
          <ProcessSteps compact />
          <div className="section-cta" data-reveal>
            <Link to="/process" className="btn btn-secondary">
              See the full process <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Selected work"
            title="Case studies that show how we ship"
            lead="Three recent launches across healthcare, e-commerce and SaaS — with challenge, tech, timeline and verified metrics."
          />
          <div className="case-grid">
            {caseStudies.map((study) => (
              <CaseCard key={study.slug} study={study} />
            ))}
          </div>
          <div className="section-cta" data-reveal>
            <Link to="/work" className="btn btn-secondary">
              Read the full case studies <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="Real outcomes — not just screens"
            title="Impact by the numbers"
            lead="Aggregated results from 120+ launches, verified via Clutch, App Store Connect and client analytics."
            variant="plain"
          />
          <ImpactGrid />
          <p className="footnote" data-reveal>
            {impactFootnote}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Verified reviews"
            title="Don’t take our word for it"
            lead="All reviews are from verified Clutch and direct clients. Full names, companies and dates included."
          />
          <TestimonialGrid />
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="The team behind the work"
            title="Senior humans, not a black box"
            lead="You will work directly with the people who ship. No account managers, no hand-offs."
            variant="plain"
          />
          <TeamGrid />
        </div>
      </section>

      <section className="section">
        <div className="container container-narrow">
          <SectionHeader
            eyebrow="Common questions"
            title="What founders ask before signing"
          />
          <FaqList items={generalFaqs} openFirst />
          <p className="footnote" data-reveal>
            Still deciding? <Link to="/contact">Talk to a senior</Link> — no sales script, just
            honest answers.
          </p>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
