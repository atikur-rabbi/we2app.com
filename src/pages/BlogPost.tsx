import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from 'lucide-react'
import SEO from '../components/SEO'
import CtaSection from '../components/CtaSection'
import NotFound from './NotFound'
import { blogPosts, formatDate, getPost } from '../data/blog'

export default function BlogPost() {
  const { slug } = useParams()
  const post = slug ? getPost(slug) : undefined

  if (!post) return <NotFound />

  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3)

  return (
    <>
      <SEO
        title={`${post.title} | we2app Blog`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
      />
      <section className="post-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container container-narrow">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>
              <Link to="/blog">Blog</Link>
            </span>
            <span aria-current="page">{post.category}</span>
          </nav>
          <span className="blog-category">{post.category}</span>
          <h1>{post.title}</h1>
          <p className="lead">{post.excerpt}</p>
          <div className="post-meta">
            <span>
              <User size={14} aria-hidden="true" /> {post.author} • {post.authorRole}
            </span>
            <span>
              <Calendar size={14} aria-hidden="true" /> {formatDate(post.date)}
            </span>
            <span>
              <Clock size={14} aria-hidden="true" /> {post.readTime}
            </span>
          </div>
        </div>
      </section>

      <section className="article-section">
        <div className="container container-narrow">
          <article className="article">
            {post.sections.map((section) => (
              <div key={section.heading} className="article-block">
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.list?.length ? (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}

            <aside className="takeaway">
              <span className="eyebrow">The takeaway</span>
              <p>{post.takeaway}</p>
            </aside>

            <div className="article-cta">
              <div>
                <h3>Have a project like this?</h3>
                <p>Get a senior review and a fixed-price estimate within 24 hours.</p>
              </div>
              <Link to="/contact" className="btn btn-primary">
                Get a free estimate <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <Link to="/blog" className="link-arrow article-back">
              <ArrowLeft size={14} aria-hidden="true" /> Back to all articles
            </Link>
          </article>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-header align-left" data-reveal>
            <span className="eyebrow">Related posts</span>
            <h2>Keep reading</h2>
          </div>
          <div className="blog-grid">
            {related.map((item) => (
              <article className="blog-card" key={item.slug} data-reveal>
                <div className="blog-card-top">
                  <span className="blog-category">{item.category}</span>
                  <span className="blog-read">{item.readTime}</span>
                </div>
                <h2>
                  <Link to={`/blog/${item.slug}`}>{item.title}</Link>
                </h2>
                <p>{item.excerpt}</p>
                <div className="blog-card-foot">
                  <span>
                    <strong>{item.author}</strong>
                    <small>{formatDate(item.date)}</small>
                  </span>
                  <Link to={`/blog/${item.slug}`} className="link-arrow">
                    Read article <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
