import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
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
