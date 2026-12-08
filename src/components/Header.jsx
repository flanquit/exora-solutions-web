import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Education', to: '/education' },
  { label: 'Why Exora', to: '/why' },
  { label: 'Contact', to: '/contact' },
]

export default function Header({ ready }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header className={`header ${scrolled ? 'header--solid' : ''} ${ready ? 'header--ready' : ''}`}>
        <div className="container header__inner">
          <Logo onClick={close} />

          <nav className="nav" aria-label="Main navigation">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'}>{link.label}</NavLink>
            ))}
          </nav>

          <Link className="btn btn--small btn--orange header__cta" to="/contact">
            Let's Talk <ArrowUpRight size={16} strokeWidth={2.2} />
          </Link>

          <button
            className="menu-toggle"
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <div className={`mobile-nav ${open ? 'mobile-nav--open' : ''}`} aria-hidden={!open}>
        <button className="mobile-nav__backdrop" type="button" aria-label="Close menu" onClick={close} tabIndex={open ? 0 : -1} />
        <div className="mobile-nav__panel">
          <div className="mobile-nav__head">
            <Logo compact onClick={close} />
            <button className="mobile-nav__close" type="button" onClick={close} aria-label="Close menu">
              <X size={22} />
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            {links.map((link, i) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={close} style={{ '--i': i }}>
                <span className="mobile-nav__num">0{i + 1}</span>
                <span className="mobile-nav__label">{link.label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="mobile-nav__cta">
            <Link className="btn btn--orange" to="/contact" onClick={close}>
              Let's Talk <ArrowUpRight size={17} />
            </Link>
            <p className="mobile-nav__tagline">ONE PARTNER. MULTIPLE SOLUTIONS. MEASURABLE RESULTS.</p>
          </div>
        </div>
      </div>
    </>
  )
}
