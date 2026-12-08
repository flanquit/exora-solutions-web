import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { slides } from '../data.js'
import useMobileMedia from '../useMobileMedia.js'

const SLIDE_TIME = 7000

export default function Hero({ ready }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const videoRef = useRef(null)
  const isMobile = useMobileMedia()
  const heroVideo = isMobile ? '/videos/office-team-mobile.mp4' : '/videos/office-team.mp4'

  const go = useCallback((next) => {
    setActive((prev) => (next + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    if (paused || !ready) return undefined
    const timer = window.setTimeout(() => go(active + 1), SLIDE_TIME)
    return () => window.clearTimeout(timer)
  }, [active, paused, ready, go])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (active === 0 && ready) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [active, ready])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(active + 1)
      if (e.key === 'ArrowLeft') go(active - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, go])

  return (
    <section
      className={`hero ${ready ? 'hero--ready' : ''}`}
      id="top"
      aria-label="Exora Solutions introduction"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero__media">
        {slides.map((slide, i) => (
          <div key={slide.id} className={`hero__slide ${i === active ? 'hero__slide--active' : ''}`}>
            {slide.media.type === 'video' ? (
              <video
                ref={videoRef}
                className="hero__video"
                src={heroVideo}
                poster={slide.media.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
              />
            ) : (
              <img className="hero__image" src={slide.media.src} alt="" loading={i === 0 ? 'eager' : 'lazy'} />
            )}
          </div>
        ))}
        <div className="hero__overlay" />
        <div className="hero__grain" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          {slides.map((slide, i) =>
            i === active ? (
              <div className={`hero__copy hero__copy--${slide.theme}`} key={slide.id}>
                <img className="hero__icon" src="/favicon.png" alt="" aria-hidden="true" />
                <p className="hero__eyebrow"><span />{slide.eyebrow}</p>
                <h1>
                  {slide.title.map((line, idx) => (
                    <span key={line} style={{ '--line': idx }}>
                      {line}
                    </span>
                  ))}
                </h1>
                <p className="hero__description">{slide.description}</p>
                <div className="hero__actions">
                  <Link className="btn btn--orange" to="/solutions">
                    Explore Solutions <ArrowRight size={17} strokeWidth={2.3} />
                  </Link>
                  <Link className="btn btn--ghost" to="/contact">
                    Talk to Us <ArrowUpRight size={17} strokeWidth={2.3} />
                  </Link>
                </div>
              </div>
            ) : null,
          )}
        </div>

        <div className="hero__video-tag" aria-hidden="true">
          <span className="hero__eq"><i /><i /><i /><i /></span>
          INSIDE EXORA
        </div>

        <div className="hero__controls">
          <button type="button" className="hero__arrow" onClick={() => go(active - 1)} aria-label="Previous slide">
            <ArrowLeft size={19} />
          </button>
          <button type="button" className="hero__arrow" onClick={() => go(active + 1)} aria-label="Next slide">
            <ArrowRight size={19} />
          </button>
          <button
            type="button"
            className="hero__arrow hero__arrow--play"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
          >
            {paused ? <Play size={17} /> : <Pause size={17} />}
          </button>

          <div className="hero__progress" role="tablist" aria-label="Slides">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Slide ${i + 1}: ${slide.title.join(' ')}`}
                className={`hero__segment ${i === active ? 'hero__segment--active' : ''} ${paused ? 'is-paused' : ''}`}
                onClick={() => go(i)}
              >
                <span className="hero__segment-num">0{i + 1}</span>
                <span className="hero__segment-track">
                  <span className="hero__segment-fill" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <Link className="hero__scroll" to="/about" aria-label="Go to about page">
        <span>DISCOVER EXORA</span>
        <ArrowDown size={16} />
      </Link>
    </section>
  )
}
