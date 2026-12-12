import PageHero from '../components/PageHero.jsx'
import About from '../components/About.jsx'
import Stats from '../components/Stats.jsx'
import Reveal from '../components/Reveal.jsx'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { positionStatement } from '../data.js'
import usePageMeta from '../usePageMeta.js'

export default function AboutPage() {
  usePageMeta({
    title: 'About Us',
    description: 'Learn about Exora Solutions — one partner delivering multiple business, technology and consulting solutions with measurable results.',
    path: '/about',
  })
  return (
    <div className="page">
      <PageHero
        crumb="About"
        eyebrow="Who We Are"
        title="One partner."
        accent="Multiple solutions."
        description={positionStatement}
        image="/images/3183150.jpg"
      />
      <About withHeading={false} />
      <Stats />
      <section className="cta-band cta-band--light">
        <div className="container cta-band__inner">
          <Reveal>
            <p className="eyebrow"><span className="eyebrow__line" /> Get in touch</p>
            <h2 className="h2">Tell us where you want to <span className="text-gradient">improve.</span></h2>
            <p>Every engagement is structured around clear deliverables and reportable results.</p>
          </Reveal>
          <Reveal delay={120}>
            <Link className="btn btn--purple" to="/contact">Talk to us <ArrowRight size={17} /></Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
