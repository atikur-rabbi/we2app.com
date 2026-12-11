import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import CtaSection from '../components/CtaSection'
import { blogCategories, blogPosts, formatDate } from '../data/blog'

export default function Blog() {
  const [category, setCategory] = useState('All')
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const posts = useMemo(
    () => (category === 'All' ? blogPosts : blogPosts.filter((post) => post.category === category)),
    [category],
  )

  return (
    <>
      <SEO
        title="Blog — App Development Insights, MVPs & Scaling | we2app"
        description="Practical insights from the we2app senior product team: MVP planning, mobile and web development, UI/UX, scaling and case studies."
        path="/blog"
      />
      <PageHero
        eyebrow="Insights — build smarter, ship faster"
        title={
          <>
            Notes from the <span className="highlight">build team</span>
          </>
        }
        lead="Practical insights from our senior product team: mobile, web and desktop development, MVP planning, design, scaling strategies and remote collaboration — written by the people doing the work."
        crumbs={[{ label: 'Blog' }]}
        checklist={['Senior-team insights', '120+ products of experience', 'Case studies inside']}
        meta={['No fluff', 'Monthly cadence', 'Written by builders']}
      />

      <section className="section">
        <div className="container">
          <div className="filter-row" data-reveal>
            <button
              type="button"
              className={`chip${category === 'All' ? ' is-active' : ''}`}
              onClick={() => setCategory('All')}
            >
              All posts
            </button>
            {blogCategories.map((item) => (
              <button
                type="button"
                key={item}
                className={`chip${category === item ? ' is-active' : ''}`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="blog-grid">
            {posts.map((post) => (
              <article className="blog-card" key={post.slug} data-reveal>
                <div className="blog-card-top">
                  <span className="blog-category">{post.category}</span>
                  <span className="blog-read">{post.readTime}</span>
                </div>
                <h2>
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.excerpt}</p>
                <div className="blog-card-foot">
                  <span>
                    <strong>{post.author}</strong>
                    <small>
                      {formatDate(post.date)} • {post.authorRole}
                    </small>
                  </span>
                  <Link to={`/blog/${post.slug}`} className="link-arrow">
                    Read article <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="newsletter" data-reveal>
            <div>
              <span className="eyebrow">Newsletter — get insights first</span>
              <h2>Join 2,500+ founders reading monthly</h2>
              <p>
                App development insights, MVP teardowns, UI/UX tips and scaling case studies. No
                spam, unsubscribe anytime.
              </p>
            </div>
            {subscribed ? (
              <div className="newsletter-success" role="status">
                <CheckCircle2 size={22} aria-hidden="true" />
                <span>
                  You are on the list at <strong>{email}</strong>. Watch your inbox for the next issue.
                </span>
              </div>
            ) : (
              <form
                className="newsletter-form"
                onSubmit={(event) => {
                  event.preventDefault()
                  setSubscribed(true)
                }}
              >
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  aria-label="Email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                <button type="submit" className="btn btn-primary">
                  Subscribe — free
                </button>
              </form>
            )}
          </div>
          <p className="footnote" data-reveal>
            Prefer email? Send “Subscribe” to{' '}
            <a href="mailto:team@we2app.com?subject=Subscribe">team@we2app.com</a>. By subscribing you
            agree to our <Link to="/privacy">privacy policy</Link>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Categories"
            title="Browse by topic"
            lead="Every post is written by a senior team member working on real client products."
          />
          <div className="category-grid" data-reveal>
            {blogCategories.map((item) => (
              <button
                type="button"
                key={item}
                className="category-card"
                onClick={() => {
                  setCategory(item)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                <strong>{item}</strong>
                <span>{blogPosts.filter((post) => post.category === item).length} article(s)</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <CtaSection title="Want this thinking applied to your product?" />
    </>
  )
}
