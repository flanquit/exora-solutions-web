import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import Pillars, { PillarModal } from '../components/Pillars.jsx'
import Reveal from '../components/Reveal.jsx'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { pillars, brand } from '../data.js'
import usePageMeta from '../usePageMeta.js'

export default function Solutions() {
  const [selected, setSelected] = useState(null)
  usePageMeta({
    title: 'Business Solutions & Services',
    description: 'Explore Exora Solutions\' seven solution pillars: business operations, finance, HR, technology, education, compliance, and communications.',
    path: '/solutions',
  })

  return (
    <div className="page">
      <PageHero
        crumb="Solutions"
        eyebrow="What We Do"
        title="Seven solution"
        accent="pillars."
        description={brand.tagline}
        image="/images/3184291.jpg"
      />

      <Pillars onOpen={setSelected} withHeading={false} />

      <section className="section pillars-list">
        <div className="container">
          <Reveal>
            <p className="eyebrow"><span className="eyebrow__line" /> At a glance</p>
            <h2 className="h2">Choose where to start.</h2>
          </Reveal>
          <div className="pillars-list__grid">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.number} delay={(i % 2) * 70}>
                <button className="pillars-list__row" type="button" onClick={() => setSelected(pillar)}>
                  <span className="pillars-list__num">{pillar.number}</span>
                  <span className="pillars-list__text">
                    <strong>{pillar.title}</strong>
                    <small>{pillar.description}</small>
                  </span>
                  <ArrowRight size={18} />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band cta-band--light">
        <div className="container cta-band__inner">
          <Reveal>
            <p className="eyebrow"><span className="eyebrow__line" /> Integrated by design</p>
            <h2 className="h2">Services can be engaged individually or <span className="text-gradient">bundled.</span></h2>
            <p>Scaling as an organization's needs evolve.</p>
          </Reveal>
          <Reveal delay={120}>
            <Link className="btn btn--purple" to="/contact">Build your program <ArrowRight size={17} /></Link>
          </Reveal>
        </div>
      </section>

      <PillarModal pillar={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
