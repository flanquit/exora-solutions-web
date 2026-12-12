import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import WhyUs from '../components/WhyUs.jsx'
import Reveal from '../components/Reveal.jsx'
import { brand } from '../data.js'
import usePageMeta from '../usePageMeta.js'

export default function Why() {
  usePageMeta({
    title: 'Why Choose Exora',
    description: 'Why organizations choose Exora Solutions: one partner, integrated services, compliance-first delivery, scalable support, and measurable results.',
    path: '/why',
  })
  return (
    <div className="page">
      <PageHero
        crumb="Why Exora"
        eyebrow="Why Exora"
        title="The difference is"
        accent="one partner."
        description={brand.tagline}
        image="/images/3184418.jpg"
      />
      <WhyUs withHeading={false} />
      <section className="cta-band cta-band--light">
        <div className="container cta-band__inner">
          <Reveal>
            <p className="eyebrow"><span className="eyebrow__line" /> Let's work together</p>
            <h2 className="h2">Ready for <span className="text-gradient">measurable results?</span></h2>
            <p>Every engagement is delivered under one promise.</p>
          </Reveal>
          <Reveal delay={120}>
            <Link className="btn btn--purple" to="/contact">Contact us <ArrowRight size={17} /></Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
