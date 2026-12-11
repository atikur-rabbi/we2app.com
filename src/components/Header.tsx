import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, ChevronDown, Mail, Menu, X } from 'lucide-react'
import { serviceNavItems } from '../data/services'
import { solutionNavItems } from '../data/solutions'
import { company } from '../data/site'

type MenuKey = 'services' | 'solutions' | null

const mainLinks = [
  { label: 'Work', to: '/work' },
  { label: 'Process', to: '/process' },
  { label: 'Pricing', to: '/pricing' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<MenuKey>(null)
  const [mobileGroup, setMobileGroup] = useState<MenuKey>(null)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
    setMobileGroup(null)
  }, [location.pathname])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', mobileOpen)
    return () => document.body.classList.remove('no-scroll')
  }, [mobileOpen])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const toggleMenu = (key: MenuKey) => {
    setOpenMenu((current) => (current === key ? null : key))
  }

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="we2app home" onClick={() => setOpenMenu(null)}>
          we2<span>app</span>
        </Link>

        <nav className="nav" aria-label="Primary">
          <div
            className="nav-item has-dropdown"
            onMouseEnter={() => setOpenMenu('services')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              className={`nav-link${openMenu === 'services' ? ' is-open' : ''}`}
              aria-expanded={openMenu === 'services'}
              aria-haspopup="true"
              onClick={() => toggleMenu('services')}
            >
              Services <ChevronDown size={12} aria-hidden="true" />
            </button>
            {openMenu === 'services' ? (
              <div className="dropdown" role="menu">
                <div className="dropdown-grid">
                  {serviceNavItems.map((item) => (
                    <Link key={item.href} to={item.href} className="dropdown-item" role="menuitem">
                      <span className="d-icon">
                        <item.icon size={18} aria-hidden="true" />
                      </span>
                      <span>
                        <h4>{item.label}</h4>
                        <p>{item.description}</p>
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="dropdown-foot">
                  <span>Senior team, no juniors. Fixed-price sprints.</span>
                  <Link to="/services">
                    View all services <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : null}
          </div>

          <div
            className="nav-item has-dropdown"
            onMouseEnter={() => setOpenMenu('solutions')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              className={`nav-link${openMenu === 'solutions' ? ' is-open' : ''}`}
              aria-expanded={openMenu === 'solutions'}
              aria-haspopup="true"
              onClick={() => toggleMenu('solutions')}
            >
              Solutions <ChevronDown size={12} aria-hidden="true" />
            </button>
            {openMenu === 'solutions' ? (
              <div className="dropdown" role="menu">
                <div className="dropdown-grid">
                  {solutionNavItems.map((item) => (
                    <Link key={item.href} to={item.href} className="dropdown-item" role="menuitem">
                      <span className="d-icon">
                        <item.icon size={18} aria-hidden="true" />
                      </span>
                      <span>
                        <h4>{item.label}</h4>
                        <p>{item.description}</p>
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="dropdown-foot">
                  <span>500k+ users shipped across four verticals.</span>
                  <Link to="/solutions">
                    Explore solutions <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : null}
          </div>

          {mainLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-right">
          <NavLink to="/blog" className={({ isActive }) => `nav-text${isActive ? ' is-active' : ''}`}>
            Blog
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-text${isActive ? ' is-active' : ''}`}>
            About
          </NavLink>
          <a href={`mailto:${company.email}`} className="nav-email">
            <Mail size={13} aria-hidden="true" />
            {company.email}
          </a>
          <Link to="/contact" className="btn btn-primary btn-sm">
            Book a free consultation
          </Link>
        </div>

        <button
          type="button"
          className="hamburger"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="mobile-menu">
          <div className="mobile-scroll">
            <button
              type="button"
              className="mobile-group-toggle"
              aria-expanded={mobileGroup === 'services'}
              onClick={() => setMobileGroup(mobileGroup === 'services' ? null : 'services')}
            >
              Services <ChevronDown size={16} className={mobileGroup === 'services' ? 'rotated' : ''} />
            </button>
            {mobileGroup === 'services' ? (
              <div className="mobile-group">
                {serviceNavItems.map((item) => (
                  <Link key={item.href} to={item.href}>
                    <item.icon size={16} aria-hidden="true" /> {item.label}
                  </Link>
                ))}
                <Link to="/services" className="mobile-all">
                  All services <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            ) : null}

            <button
              type="button"
              className="mobile-group-toggle"
              aria-expanded={mobileGroup === 'solutions'}
              onClick={() => setMobileGroup(mobileGroup === 'solutions' ? null : 'solutions')}
            >
              Solutions <ChevronDown size={16} className={mobileGroup === 'solutions' ? 'rotated' : ''} />
            </button>
            {mobileGroup === 'solutions' ? (
              <div className="mobile-group">
                {solutionNavItems.map((item) => (
                  <Link key={item.href} to={item.href}>
                    <item.icon size={16} aria-hidden="true" /> {item.label}
                  </Link>
                ))}
                <Link to="/solutions" className="mobile-all">
                  All solutions <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            ) : null}

            {mainLinks.map((link) => (
              <Link key={link.to} to={link.to} className="mobile-link">
                {link.label}
              </Link>
            ))}
            <Link to="/blog" className="mobile-link">
              Blog
            </Link>
            <Link to="/about" className="mobile-link">
              About
            </Link>

            <div className="mobile-cta">
              <Link to="/contact" className="btn btn-primary btn-block">
                Book a free consultation
              </Link>
              <a href={`mailto:${company.email}`} className="mobile-email">
                <Mail size={14} aria-hidden="true" /> {company.email}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
