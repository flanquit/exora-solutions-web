import { Link } from 'react-router-dom'
import { ArrowRight, BriefcaseBusiness, GraduationCap, ShieldCheck } from 'lucide-react'
import Hero from '../components/Hero.jsx'
import Marquee from '../components/Marquee.jsx'
import Stats from '../components/Stats.jsx'
import Reveal from '../components/Reveal.jsx'
import usePageMeta from '../usePageMeta.js'

const cards = [
  {
    icon: BriefcaseBusiness,
    label: 'Seven Solution Pillars',
    title: 'One partner for every part of your organization.',
    text: 'Operations, finance, HR, technology, education, compliance and communications — integrated under one promise.',
    to: '/solutions',
    image: '/images/3184418.jpg',
  },
  {
    icon: GraduationCap,
    label: 'Education Technology',
    title: 'Learning environments built for what comes next.',
    text: 'Specialist support for schools, training institutions, colleges and universities.',
    to: '/education',
    image: '/images/4050318.jpg',
  },
  {
    icon: ShieldCheck,
    label: 'Why Exora',
    title: 'Compliance-first. Scalable. Measurable.',
    text: 'Clear deliverables, reportable results and a single point of accountability.',
    to: '/why',
    image: '/images/1556763.jpg',
  },
]

export default function Home() {
  usePageMeta({
    title: 'Business Solutions, Technology & Consulting',
    description: 'Exora Solutions helps organizations improve operational efficiency, financial management, workforce productivity, digital transformation, compliance, and educational innovation through integrated professional services.',
    path: '/',
  })
  return (
    <>
      <Hero ready />
      <Marquee />

      <section className="section home-intro">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <p className="eyebrow"><span className="eyebrow__line" /> Welcome to Exora</p>
              <h2 className="h2">Business solutions,<br /><span className="text-gradient">technology &amp; consulting</span></h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="section-head__aside">
                We help organizations improve operational efficiency, financial management, workforce productivity,
                digital transformation, compliance, and educational innovation.
              </p>
            </Reveal>
          </div>

          <div className="home-cards">
            {cards.map((card, i) => {
              const Icon = card.icon
              return (
                <Reveal key={card.label} delay={i * 90}>
                  <Link className="home-card" to={card.to}>
                    <img src={card.image} alt="" loading="lazy" />
                    <span className="home-card__shade" />
                    <span className="home-card__icon"><Icon size={21} /></span>
                    <span className="home-card__label">{card.label}</span>
                    <span className="home-card__title">{card.title}</span>
                    <span className="home-card__text">{card.text}</span>
                    <span className="home-card__link">Explore <ArrowRight size={16} /></span>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <Stats />

      <section className="cta-band">
        <div className="container cta-band__inner">
          <Reveal>
            <p className="eyebrow eyebrow--light"><span className="eyebrow__line" /> One Promise</p>
            <h2 className="h2">LET'S BUILD YOUR <span className="text-gradient">INTEGRATED SOLUTION</span></h2>
            <p>Whichever pillar you start with, every engagement is delivered under one promise.</p>
          </Reveal>
          <Reveal delay={120}>
            <Link className="btn btn--orange" to="/contact">Start a conversation <ArrowRight size={17} /></Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
