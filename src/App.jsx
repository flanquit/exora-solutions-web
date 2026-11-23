import { useCallback, useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import PageLoader from './components/PageLoader.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Stats from './components/Stats.jsx'
import Pillars, { PillarModal } from './components/Pillars.jsx'
import Spotlight from './components/Spotlight.jsx'
import WhyUs from './components/WhyUs.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [ready, setReady] = useState(false)
  const [pillar, setPillar] = useState(null)
  const [showTop, setShowTop] = useState(false)

  const finishLoading = useCallback(() => setReady(true), [])
  const closePillar = useCallback(() => setPillar(null), [])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {!ready && <PageLoader onDone={finishLoading} />}
      <Header ready={ready} />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Stats />
        <Pillars onOpen={setPillar} />
        <Spotlight onOpen={setPillar} />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
      <PillarModal pillar={pillar} onClose={closePillar} />

      <button
        className={`back-top ${showTop ? 'back-top--show' : ''}`}
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ArrowUp size={19} />
      </button>
    </>
  )
}
