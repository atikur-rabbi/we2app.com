import { Link } from 'react-router-dom'
import { ArrowRight, Star } from 'lucide-react'
import { trustItems } from '../data/site'

export default function TrustBar() {
  return (
    <div className="trust-bar">
      {trustItems.map((item) => (
        <span key={item.text} className="trust-item">
          {item.star ? <Star size={13} className="trust-star" aria-hidden="true" /> : null}
          {item.text}
        </span>
      ))}
      <Link to="/contact" className="trust-cta">
        Free estimate in 24h <ArrowRight size={13} aria-hidden="true" />
      </Link>
    </div>
  )
}
