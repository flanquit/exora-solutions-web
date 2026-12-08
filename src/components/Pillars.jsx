import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import {
  BriefcaseBusiness, ChartNoAxesCombined, Cpu, GraduationCap,
  PenLine, ShieldCheck, UsersRound, ArrowUpRight, X, Check,
} from 'lucide-react'
import Reveal from './Reveal.jsx'
import { pillars } from '../data.js'

const icons = {
  briefcase: BriefcaseBusiness,
  users: UsersRound,
  chart: ChartNoAxesCombined,
  cpu: Cpu,
  graduation: GraduationCap,
  shield: ShieldCheck,
  pen: PenLine,
}

export function PillarModal({ pillar, onClose }) {
  useEffect(() => {
    if (!pillar) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [pillar, onClose])

  if (!pillar) return null
  const Icon = icons[pillar.icon]

  return createPortal(
    <div className="modal" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal__panel" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal__close" type="button" onClick={onClose} aria-label="Close details"><X size={20} /></button>
        <div className="modal__hero">
          <img src={pillar.image} alt="" />
          <div className="modal__hero-overlay" />
          <div className="modal__hero-content">
            <span className="modal__number">{pillar.number}</span>
            <span className="modal__icon"><Icon size={22} /></span>
            <h2 id="modal-title">{pillar.title}</h2>
            <p>{pillar.description}</p>
          </div>
        </div>
        <div className="modal__body">
          <p className="eyebrow eyebrow--dark"><span className="eyebrow__line" /> What It Delivers</p>
          <div className="modal__groups">
            {pillar.services.map((group) => (
              <div className="modal__group" key={group.group}>
                <h3>{group.group}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}><Check size={15} strokeWidth={2.4} /> {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link className="btn btn--orange" to="/contact" onClick={onClose}>
            Discuss this solution <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function Pillars({ onOpen, withHeading = true }) {
  return (
    <section className="section pillars" id="solutions">
      <div className="container">
        {withHeading && <div className="section-head section-head--center">
          <Reveal>
            <p className="eyebrow eyebrow--light"><span className="eyebrow__line" /> What We Do</p>
            <h2 className="h2">Our <span className="text-gradient">Seven Solution Pillars</span></h2>
            <p className="lead">
              One Partner. Multiple Solutions. Measurable Results. Specialist teams work across all seven pillars,
              allowing solutions to be designed around how an organization operates.
            </p>
          </Reveal>
        </div>}

        <div className="pillars__grid">
          {pillars.map((pillar, i) => {
            const Icon = icons[pillar.icon]
            return (
              <Reveal key={pillar.number} delay={(i % 3) * 80}>
                <button className="pillar-card" type="button" onClick={() => onOpen(pillar)}>
                  <img className="pillar-card__bg" src={pillar.image} alt="" loading="lazy" />
                  <span className="pillar-card__shade" />
                  <span className="pillar-card__top">
                    <span className="pillar-card__num">{pillar.number}</span>
                    <span className="pillar-card__icon"><Icon size={22} strokeWidth={1.8} /></span>
                  </span>
                  <span className="pillar-card__body">
                    <span className="pillar-card__short">{pillar.short}</span>
                    <span className="pillar-card__title">{pillar.title}</span>
                    <span className="pillar-card__desc">{pillar.description}</span>
                    <span className="pillar-card__link">View services <ArrowUpRight size={16} /></span>
                  </span>
                </button>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="pillars__note">
          <span>ONE PARTNER</span><i /><span>MULTIPLE SOLUTIONS</span><i /><span>MEASURABLE RESULTS</span>
        </Reveal>
      </div>
    </section>
  )
}
