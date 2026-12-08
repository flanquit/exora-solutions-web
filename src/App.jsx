import { useCallback, useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import PageLoader from './components/PageLoader.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Solutions from './pages/Solutions.jsx'
import Education from './pages/Education.jsx'
import Why from './pages/Why.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const location = useLocation()
  const [booting, setBooting] = useState(true)
  const [ready, setReady] = useState(false)
  const [rendered, setRendered] = useState(location)
  const [navigating, setNavigating] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const targetRef = useRef(location)

  useEffect(() => {
    targetRef.current = location
    if (location.key !== rendered.key) setNavigating(true)
  }, [location, rendered.key])

  const finishBootReveal = useCallback(() => setReady(true), [])
  const finishBootDone = useCallback(() => setBooting(false), [])

  const revealNavigation = useCallback(() => {
    setRendered(targetRef.current)
    window.scrollTo(0, 0)
  }, [])

  const finishNavigation = useCallback(() => {
    setNavigating(false)
  }, [])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {booting && <PageLoader key="boot" duration={2100} onReveal={finishBootReveal} onDone={finishBootDone} />}
      {navigating && (
        <PageLoader key={location.key} compact duration={900} onReveal={revealNavigation} onDone={finishNavigation} />
      )}

      <Header ready={ready} />

      <main className="page-enter" key={rendered.key}>
        <Routes location={rendered}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/education" element={<Education />} />
          <Route path="/why" element={<Why />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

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
