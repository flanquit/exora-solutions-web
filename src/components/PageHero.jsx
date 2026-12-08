import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'

export default function PageHero({ eyebrow, title, accent, description, image, crumb }) {
  return (
    <section className="page-hero">
      {image && <img className="page-hero__image" src={image} alt="" />}
      <div className="page-hero__overlay" />
      <div className="page-hero__orb" aria-hidden="true" />
      <div className="container page-hero__inner">
        <Reveal>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span>/</span><span>{crumb || title}</span>
          </nav>
          <img className="page-hero__icon" src="/favicon.png" alt="" aria-hidden="true" />
          <p className="eyebrow eyebrow--light"><span className="eyebrow__line" /> {eyebrow}</p>
          <h1>{title} {accent && <span className="text-gradient">{accent}</span>}</h1>
          {description && <p className="page-hero__desc">{description}</p>}
        </Reveal>
      </div>
      <div className="page-hero__edge" aria-hidden="true" />
    </section>
  )
}
