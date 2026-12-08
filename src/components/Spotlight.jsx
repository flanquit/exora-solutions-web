import { ArrowUpRight, Play } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { pillars } from '../data.js'
import useMobileMedia from '../useMobileMedia.js'

export default function Spotlight({ onOpen, withHeading = true }) {
  const education = pillars[4]
  const isMobile = useMobileMedia()
  return (
    <section className="spotlight">
      <video
        className="spotlight__video"
        src={isMobile ? '/videos/students-mobile.mp4' : '/videos/students.mp4'}
        poster="/images/4050318.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      />
      <div className="spotlight__overlay" />
      <div className="container spotlight__inner">
        <Reveal className="spotlight__content">
          {withHeading && (
            <>
              <p className="eyebrow eyebrow--light"><span className="eyebrow__line" /> Pillar 05 / Focus</p>
              <h2 className="h2">Education Technology<br /><span className="text-gradient">&amp; Learning Solutions</span></h2>
            </>
          )}
          <p className="lead">A specialized division focused on schools, training institutions, colleges and universities.</p>
          <div className="spotlight__tags">
            <span>Digital Teaching Skills</span>
            <span>Technology Adoption</span>
            <span>Digital Learning Environments</span>
          </div>
          <button className="btn btn--orange" type="button" onClick={() => onOpen(education)}>
            Explore this pillar <ArrowUpRight size={17} />
          </button>
        </Reveal>
        <div className="spotlight__badge" aria-hidden="true">
          <span><Play size={15} fill="currentColor" /></span>
          LEARNING, REIMAGINED
        </div>
      </div>
    </section>
  )
}
