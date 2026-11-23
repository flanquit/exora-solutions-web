import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { positionStatement } from '../data.js'

const highlights = [
  'Operational Efficiency',
  'Financial Management',
  'Workforce Productivity',
  'Digital Transformation',
  'Compliance',
  'Educational Innovation',
]

export default function About({ withHeading = true }) {
  return (
    <section className="section about">
      <div className="container about__grid">
        <Reveal className="about__visual">
          <div className="about__frame">
            <img src="/images/3183150.jpg" alt="Professionals collaborating around a table" loading="lazy" />
          </div>
          <div className="about__frame about__frame--small">
            <img src="/images/1521730.jpg" alt="Team members working together in an office" loading="lazy" />
          </div>
          <div className="about__badge">
            <span className="about__badge-number">07</span>
            <span>SOLUTION<br />PILLARS</span>
          </div>
          <div className="about__ring" aria-hidden="true" />
        </Reveal>

        <div className="about__copy">
          {withHeading && (
            <Reveal>
              <p className="eyebrow"><span className="eyebrow__line" /> Who We Are</p>
              <h2 className="h2">
                We are a <span className="text-gradient">business solutions,</span> technology and consulting company
              </h2>
            </Reveal>
          )}

          <Reveal delay={90}>
            <p className="section-label">COMPANY POSITION STATEMENT</p>
            <blockquote className="about__quote">{positionStatement}</blockquote>
          </Reveal>

          <Reveal delay={160}>
            <div className="about__highlights">
              {highlights.map((item) => (
                <span className="about__chip" key={item}><Check size={14} strokeWidth={2.6} /> {item}</span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={230}>
            <Link className="btn btn--purple" to="/solutions">
              Discover Our Solutions <ArrowRight size={17} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
