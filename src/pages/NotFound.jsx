import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page Not Found | Exora Solutions'
    let robots = document.head.querySelector('meta[name="robots"]')
    if (robots) robots.setAttribute('content', 'noindex, nofollow')
    return () => { if (robots) robots.setAttribute('content', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1') }
  }, [])
  return (
    <div className="page not-found">
      <div className="container">
        <img className="not-found__icon" src="/favicon.png" alt="" aria-hidden="true" />
        <span className="not-found__code">404</span>
        <h1 className="h2">This page went off-solution.</h1>
        <p>Let's get you back to one partner and multiple solutions.</p>
        <Link className="btn btn--purple" to="/"><ArrowLeft size={17} /> Back home</Link>
      </div>
    </div>
  )
}
