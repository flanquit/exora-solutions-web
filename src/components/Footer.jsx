import { Link } from 'react-router-dom'
import { ArrowUp, Mail, Phone } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import Logo from './Logo.jsx'
import { brand, pillars } from '../data.js'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Education', to: '/education' },
  { label: 'Why Exora', to: '/why' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p>{brand.tagline}</p>
          <p className="footer__small">We are a business solutions, technology and consulting company.</p>
        </div>

        <div className="footer__col">
          <h4>Explore</h4>
          {links.map((link) => <Link to={link.to} key={link.to}>{link.label}</Link>)}
        </div>

        <div className="footer__col footer__col--wide">
          <h4>Solution Pillars</h4>
          <div className="footer__pillars">
            {pillars.map((pillar) => <Link to="/solutions" key={pillar.number}>{pillar.short}</Link>)}
          </div>
        </div>

        <div className="footer__col">
          <h4>Get in touch</h4>
          <a className="footer__contact" href={`tel:${brand.phones[0].replace(/\s/g, '')}`}>
            <span className="footer__contact-icon"><Phone size={15} /></span>
            <span>{brand.phones[0]}</span>
          </a>
          <a className="footer__contact" href={`https://wa.me/263772228926?text=${encodeURIComponent('Hello Exora Solutions, I would like to enquire about your services.')}`} target="_blank" rel="noopener noreferrer">
            <span className="footer__contact-icon footer__contact-icon--wa"><WhatsAppIcon size={15} /></span>
            <span>{brand.phones[1]}</span>
          </a>
          <a className="footer__contact" href={`mailto:${brand.email}`}>
            <span className="footer__contact-icon"><Mail size={15} /></span>
            <span>{brand.email}</span>
          </a>
          <button className="footer__back" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Exora Solutions. All rights reserved.</span>
        <span>Designed by <a href="https://dialthegeeks.co.zw" target="_blank" rel="noopener noreferrer">Dial the Geeks</a></span>
      </div>
    </footer>
  )
}
