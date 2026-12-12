import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import Spotlight from '../components/Spotlight.jsx'
import Reveal from '../components/Reveal.jsx'
import { PillarModal } from '../components/Pillars.jsx'
import { pillars } from '../data.js'
import usePageMeta from '../usePageMeta.js'

export default function Education() {
  const [selected, setSelected] = useState(null)
  const education = pillars[4]
  usePageMeta({
    title: 'Education Technology & Learning Solutions',
    description: 'Exora Solutions supports schools, training institutions, colleges and universities with digital teaching skills, technology adoption, and interactive learning environments.',
    path: '/education',
  })

  return (
    <div className="page">
      <PageHero
        crumb="Education"
        eyebrow="Pillar 05 / Focus"
        title="Education technology"
        accent="& learning."
        description="A specialized division focused on schools, training institutions, colleges and universities."
        image="/images/4050318.jpg"
      />

      <Spotlight onOpen={setSelected} withHeading={false} />

      <section className="section edu-detail">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <p className="eyebrow"><span className="eyebrow__line" /> What It Delivers</p>
              <h2 className="h2">Built for modern <span className="text-gradient">learning environments.</span></h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="section-head__aside">
                Digital teaching skills, technology adoption and interactive classrooms — delivered as an integrated program.
              </p>
            </Reveal>
          </div>
          <div className="edu-detail__grid">
            {education.services.map((group, i) => (
              <Reveal className="edu-detail__card" key={group.group} delay={i * 80}>
                <h3>{group.group}</h3>
                <ul>
                  {group.items.map((item) => <li key={item}><Check size={15} /> {item}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band cta-band--light">
        <div className="container cta-band__inner">
          <Reveal>
            <p className="eyebrow"><span className="eyebrow__line" /> Next step</p>
            <h2 className="h2">Transform your <span className="text-gradient">classroom.</span></h2>
            <p>Start a conversation about your institution's needs.</p>
          </Reveal>
          <Reveal delay={120}>
            <Link className="btn btn--purple" to="/contact">Talk to us <ArrowRight size={17} /></Link>
          </Reveal>
        </div>
      </section>

      <PillarModal pillar={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
