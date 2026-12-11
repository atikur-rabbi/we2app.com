import { Link } from 'react-router-dom'
import { ArrowRight, Mail, ShieldCheck, Star } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { company } from '../data/site'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="logo" aria-label="we2app home">
            we2<span>app</span>
          </Link>
          <p>
            Full-service app development company. We design and build mobile, desktop and web
            applications that grow businesses. Remote-first — working with teams worldwide since 2019.
          </p>
          <div className="legal-badges">
            <span>NDA ready</span>
            <span>GDPR aware</span>
            <span>Remote team</span>
          </div>
          <div className="socials">
            <a href={company.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedinIcon size={16} />
            </a>
            <a href={company.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon size={16} />
            </a>
            <a href={company.clutch} target="_blank" rel="noopener noreferrer" aria-label="Clutch reviews">
              <Star size={16} />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h5>Explore</h5>
          <Link to="/services">Services</Link>
          <Link to="/work">Work & case studies</Link>
          <Link to="/process">Process</Link>
          <Link to="/about">About & team</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-col">
          <h5>Services</h5>
          <Link to="/services/mobile">Mobile app development</Link>
          <Link to="/services/web">Web development</Link>
          <Link to="/services/desktop">Desktop apps</Link>
          <Link to="/services/design">UI/UX design</Link>
          <Link to="/process">MVP in 4 weeks</Link>
          <Link to="/contact" className="accent-link">
            Get a free estimate <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <div className="footer-col footer-contact">
          <h5>Contact</h5>
          <a href={`mailto:${company.email}`} className="contact-line">
            <Mail size={14} aria-hidden="true" /> {company.email}
          </a>
          <Link to="/nda" className="contact-line">
            <ShieldCheck size={14} aria-hidden="true" /> NDA available on request
          </Link>
          <span className="contact-line plain">Avg. reply: 4 business hours</span>
          <span className="contact-line plain">Remote • Worldwide • Async</span>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} we2app. All rights reserved.</span>
        <span className="footer-legal">
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/nda">NDA template</Link>
          <Link to="/security">Security</Link>
          <a href="/sitemap.xml">Sitemap</a>
        </span>
      </div>
    </footer>
  )
}
