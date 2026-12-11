import { BadgeCheck, Star } from 'lucide-react'
import { testimonials } from '../data/site'

export default function TestimonialGrid() {
  return (
    <div className="testimonial-grid">
      {testimonials.map((testimonial) => (
        <article className="testimonial-card" key={testimonial.name} data-reveal>
          <div className="testimonial-top">
            <span className="stars" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star key={star} size={13} fill="currentColor" aria-hidden="true" />
              ))}
            </span>
            <span className="verified-badge">
              <BadgeCheck size={13} aria-hidden="true" /> {testimonial.source}
            </span>
          </div>
          <blockquote>“{testimonial.quote}”</blockquote>
          <div className="testimonial-author">
            <span className="avatar" style={{ background: testimonial.accent }}>
              {testimonial.initials}
            </span>
            <span>
              <strong>{testimonial.name}</strong>
              <span className="role">{testimonial.role}</span>
              <span className="meta">{testimonial.meta}</span>
            </span>
          </div>
          <div className="testimonial-foot">
            {testimonial.date} • {testimonial.project}
          </div>
        </article>
      ))}
    </div>
  )
}
