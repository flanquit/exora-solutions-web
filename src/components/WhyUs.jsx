import { ChartNoAxesCombined, Layers3, ShieldCheck, Target, TrendingUp } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { reasons } from '../data.js'

const icons = {
  target: Target,
  layers: Layers3,
  trending: TrendingUp,
  shield: ShieldCheck,
  chart: ChartNoAxesCombined,
}

export default function WhyUs({ withHeading = true }) {
  return (
    <section className="section why" id="why">
      <div className="container">
        {withHeading && <div className="section-head">
          <Reveal>
            <p className="eyebrow"><span className="eyebrow__line" /> Why Exora</p>
            <h2 className="h2">Why organizations<br /><span className="text-gradient">partner with us</span></h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="section-head__aside">
              Every engagement is structured around clear deliverables and reportable results,
              in line with our commitment.
            </p>
          </Reveal>
        </div>}

        <div className="why__grid">
          {reasons.map((reason, i) => {
            const Icon = icons[reason.icon]
            return (
              <Reveal key={reason.number} delay={i * 70} className={`why__item-wrap ${i === 0 ? 'why__item-wrap--feature' : ''}`}>
                <article className="why__card">
                  {i === 0 && <img src="/images/3184418.jpg" alt="" loading="lazy" />}
                  <span className="why__shade" />
                  <div className="why__card-top">
                    <span className="why__icon"><Icon size={21} strokeWidth={1.9} /></span>
                    <span className="why__num">{reason.number}</span>
                  </div>
                  <div className="why__card-content">
                    <h3>{reason.title}</h3>
                    <p>{reason.text}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
